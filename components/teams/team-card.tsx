import { getTeamMatches, getTeamPlayers } from '@/lib/data'
import type { Team } from '@/lib/types'

export function TeamCard({ team }: { team: Team }) {
  const roster = getTeamPlayers(team.id)
  const played = getTeamMatches(team.id).filter((m) => m.status === 'finished')
  const wins = played.filter((m) => {
    if (m.homeScore === null || m.awayScore === null) return false
    return m.homeId === team.id
      ? m.homeScore > m.awayScore
      : m.awayScore > m.homeScore
  }).length

  return (
    <article
      id={team.id}
      className="flex scroll-mt-24 flex-col gap-6 rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/50 md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Group {team.group} · Est. {team.founded}
          </span>
          <h2 className="font-sans text-3xl font-black uppercase tracking-tight">
            {team.name}
          </h2>
          <p className="text-pretty text-sm italic leading-relaxed text-muted-foreground">
            &ldquo;{team.motto}&rdquo;
          </p>
        </div>
        <span className="font-mono text-4xl font-bold text-secondary-foreground/20" aria-hidden="true">
          {team.short}
        </span>
      </div>

      <dl className="grid grid-cols-3 gap-3">
        <div className="flex flex-col gap-0.5 rounded-md border border-border bg-background px-3 py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            City
          </dt>
          <dd className="font-sans text-sm font-extrabold">{team.city}</dd>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md border border-border bg-background px-3 py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Coach
          </dt>
          <dd className="font-sans text-sm font-extrabold">{team.coach}</dd>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md border border-border bg-background px-3 py-2.5">
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Record
          </dt>
          <dd className="font-sans text-sm font-extrabold">
            {wins}W — {played.length - wins} Other
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-2">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Key Players
        </h3>
        {roster.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Roster to be announced.
          </p>
        ) : (
          <ul className="flex flex-col">
            {roster.map((player) => (
              <li
                key={player.id}
                className="flex items-center gap-3 border-b border-border py-2.5 last:border-b-0"
              >
                <span className="w-8 font-mono text-xs text-accent">
                  #{player.number}
                </span>
                <span className="min-w-0 flex-1 truncate font-sans text-sm font-extrabold tracking-tight">
                  {player.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {player.position}
                </span>
                <span className="w-20 text-right font-mono text-xs tabular-nums text-muted-foreground">
                  {player.position === 'Goalkeeper'
                    ? `${player.saves} sv`
                    : `${player.goals}g ${player.assists}a`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
