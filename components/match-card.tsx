import { getTeam } from '@/lib/data'
import type { Match } from '@/lib/types'
import { cn } from '@/lib/utils'

const stageLabels: Record<Match['stage'], string> = {
  group: 'Group Stage',
  semifinal: 'Semifinal',
  'third-place': 'Third Place',
  final: 'Final',
}

function formatKickoff(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

export function MatchCard({ match }: { match: Match }) {
  const home = getTeam(match.homeId)
  const away = getTeam(match.awayId)
  const finished = match.status === 'finished'
  const live = match.status === 'live'
  const homeWon =
    finished &&
    match.homeScore !== null &&
    match.awayScore !== null &&
    match.homeScore > match.awayScore
  const awayWon =
    finished &&
    match.homeScore !== null &&
    match.awayScore !== null &&
    match.awayScore > match.homeScore

  return (
    <article
      className={cn(
        'flex flex-col gap-4 rounded-lg border bg-card p-5 transition-colors',
        live ? 'border-accent' : 'border-border hover:border-accent/50',
      )}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span>{stageLabels[match.stage]}</span>
        {live ? (
          <span className="flex items-center gap-1.5 font-bold text-accent">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            Live {match.minute}&apos;
          </span>
        ) : (
          <span>{finished ? 'Full Time' : formatKickoff(match.kickoff)}</span>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span
            className={cn(
              'truncate font-sans text-lg font-extrabold tracking-tight',
              finished && !homeWon && 'text-muted-foreground',
            )}
          >
            {home.name}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {home.city}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-2xl font-bold tabular-nums">
          {finished || live ? (
            <>
              <span className={cn(homeWon && 'text-accent')}>
                {match.homeScore}
              </span>
              <span className="text-muted-foreground">:</span>
              <span className={cn(awayWon && 'text-accent')}>
                {match.awayScore}
              </span>
            </>
          ) : (
            <span className="text-sm uppercase tracking-widest text-muted-foreground">
              vs
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-end gap-0.5 text-right">
          <span
            className={cn(
              'truncate font-sans text-lg font-extrabold tracking-tight',
              finished && !awayWon && 'text-muted-foreground',
            )}
          >
            {away.name}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {away.city}
          </span>
        </div>
      </div>
    </article>
  )
}
