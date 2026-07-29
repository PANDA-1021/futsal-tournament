import { getTeam, players } from '@/lib/data'
import type { Player } from '@/lib/types'

function LeaderList({
  title,
  entries,
  valueOf,
  unit,
}: {
  title: string
  entries: Player[]
  valueOf: (p: Player) => number
  unit: string
}) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5">
      <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {title}
      </h3>
      <ol className="flex flex-col">
        {entries.map((player, i) => {
          const team = getTeam(player.teamId)
          return (
            <li
              key={player.id}
              className="flex items-center gap-3 border-b border-border py-3 last:border-b-0"
            >
              <span className="w-6 font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-sans font-extrabold tracking-tight">
                  {player.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {team.short} · #{player.number}
                </span>
              </div>
              <span className="font-mono text-lg font-bold tabular-nums text-accent">
                {valueOf(player)}
                <span className="ml-1 text-[10px] font-medium uppercase text-muted-foreground">
                  {unit}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function Leaderboards() {
  const scorers = [...players].sort((a, b) => b.goals - a.goals).slice(0, 5)
  const assisters = [...players].sort((a, b) => b.assists - a.assists).slice(0, 5)
  const keepers = [...players]
    .filter((p) => p.position === 'Goalkeeper')
    .sort((a, b) => b.saves - a.saves)
    .slice(0, 5)

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <LeaderList title="Goals" entries={scorers} valueOf={(p) => p.goals} unit="gls" />
      <LeaderList title="Assists" entries={assisters} valueOf={(p) => p.assists} unit="ast" />
      <LeaderList title="Saves" entries={keepers} valueOf={(p) => p.saves} unit="sv" />
    </div>
  )
}
