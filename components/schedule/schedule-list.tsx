'use client'

import { useMemo, useState } from 'react'
import { CalendarX2 } from 'lucide-react'
import { MatchCard } from '@/components/match-card'
import { Reveal } from '@/components/reveal'
import { matches } from '@/lib/data'
import type { MatchStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

type Filter = 'all' | MatchStatus

const filters: Array<{ value: Filter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'finished', label: 'Results' },
  { value: 'live', label: 'Live' },
  { value: 'upcoming', label: 'Fixtures' },
]

const stageOrder = ['group', 'semifinal', 'third-place', 'final'] as const

const stageLabels: Record<(typeof stageOrder)[number], string> = {
  group: 'Group Stage',
  semifinal: 'Semifinals',
  'third-place': 'Third Place',
  final: 'The Final',
}

export function ScheduleList() {
  const [filter, setFilter] = useState<Filter>('all')

  const grouped = useMemo(() => {
    const visible =
      filter === 'all' ? matches : matches.filter((m) => m.status === filter)
    return stageOrder
      .map((stage) => ({
        stage,
        items: visible.filter((m) => m.stage === stage),
      }))
      .filter((g) => g.items.length > 0)
  }, [filter])

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:px-6 md:py-16">
      <div
        role="tablist"
        aria-label="Filter matches"
        className="flex flex-wrap gap-2"
      >
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-md border px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest transition-colors',
              filter === f.value
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border text-muted-foreground hover:border-accent/50 hover:text-foreground',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border py-20 text-center">
          <CalendarX2 className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="font-sans text-lg font-extrabold tracking-tight">
            No matches here yet
          </p>
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
            Nothing matches this filter right now. Check back on matchday.
          </p>
        </div>
      ) : (
        grouped.map((group) => (
          <section key={group.stage} className="flex flex-col gap-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              {stageLabels[group.stage]}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {group.items.map((match, i) => (
                <Reveal key={match.id} delay={Math.min(i * 0.05, 0.3)} y={16}>
                  <MatchCard match={match} />
                </Reveal>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
