import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MatchCard } from '@/components/match-card'
import { Reveal } from '@/components/reveal'
import { getTeam, matches, players, teams } from '@/lib/data'

function SectionHeader({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow: string
  title: string
  href: string
  linkLabel: string
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          {eyebrow}
        </p>
        <h2 className="text-balance font-sans text-3xl font-black uppercase tracking-tight md:text-5xl">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="group flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
      >
        {linkLabel}
        <ArrowRight
          className="size-3.5 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

export function LatestMatches() {
  const recent = matches
    .filter((m) => m.status !== 'upcoming')
    .slice(-3)
    .reverse()

  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6 md:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Matchday"
            title="Latest Results"
            href="/schedule"
            linkLabel="Full schedule"
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {recent.map((match, i) => (
            <Reveal key={match.id} delay={i * 0.08}>
              <MatchCard match={match} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TopScorers() {
  const top = [...players].sort((a, b) => b.goals - a.goals).slice(0, 5)
  const maxGoals = top[0]?.goals ?? 1

  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6 md:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Golden Boot Race"
            title="Top Scorers"
            href="/stats"
            linkLabel="All stats"
          />
        </Reveal>
        <div className="flex flex-col">
          {top.map((player, i) => {
            const team = getTeam(player.teamId)
            return (
              <Reveal key={player.id} delay={i * 0.06}>
                <div className="flex items-center gap-4 border-b border-border py-4 last:border-b-0 md:gap-6">
                  <span className="w-8 font-mono text-sm text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate font-sans text-lg font-extrabold tracking-tight md:text-xl">
                      {player.name}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      {team.short} · {player.position}
                    </span>
                  </div>
                  <div
                    className="hidden h-2 flex-1 overflow-hidden rounded-full bg-secondary md:block"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${(player.goals / maxGoals) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-2xl font-bold tabular-nums text-accent">
                    {player.goals}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function TeamsStrip() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:px-6 md:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="The Field"
            title="Eight Clubs"
            href="/teams"
            linkLabel="Meet the teams"
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {teams.map((team, i) => (
            <Reveal key={team.id} delay={i * 0.05}>
              <Link
                href={`/teams#${team.id}`}
                className="group flex flex-col gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent"
              >
                <span className="font-mono text-3xl font-bold text-muted-foreground transition-colors group-hover:text-accent">
                  {team.short}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-sm font-extrabold tracking-tight">
                    {team.name}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    Group {team.group} · {team.city}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
