import { getTeam } from '@/lib/data'
import type { Group, StandingRow } from '@/lib/types'
import { cn } from '@/lib/utils'

function FormBadge({ result }: { result: 'W' | 'D' | 'L' }) {
  return (
    <span
      className={cn(
        'flex size-5 items-center justify-center rounded-sm font-mono text-[10px] font-bold',
        result === 'W' && 'bg-accent text-accent-foreground',
        result === 'D' && 'bg-secondary text-secondary-foreground',
        result === 'L' && 'bg-destructive/15 text-destructive',
      )}
      aria-label={result === 'W' ? 'Win' : result === 'D' ? 'Draw' : 'Loss'}
    >
      {result}
    </span>
  )
}

export function StandingsTable({
  group,
  rows,
}: {
  group: Group
  rows: StandingRow[]
}) {
  return (
    <section className="flex flex-col gap-4" aria-label={`Group ${group} standings`}>
      <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        Group {group}
      </h2>
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full min-w-lg border-collapse text-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <th scope="col" className="px-4 py-3 text-left font-medium">#</th>
              <th scope="col" className="px-4 py-3 text-left font-medium">Club</th>
              <th scope="col" className="px-3 py-3 text-center font-medium">P</th>
              <th scope="col" className="px-3 py-3 text-center font-medium">W</th>
              <th scope="col" className="px-3 py-3 text-center font-medium">D</th>
              <th scope="col" className="px-3 py-3 text-center font-medium">L</th>
              <th scope="col" className="hidden px-3 py-3 text-center font-medium sm:table-cell">GF</th>
              <th scope="col" className="hidden px-3 py-3 text-center font-medium sm:table-cell">GA</th>
              <th scope="col" className="px-3 py-3 text-center font-medium">GD</th>
              <th scope="col" className="px-3 py-3 text-center font-medium">Pts</th>
              <th scope="col" className="hidden px-4 py-3 text-right font-medium md:table-cell">Form</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const team = getTeam(row.teamId)
              const qualifies = i < 2
              return (
                <tr
                  key={row.teamId}
                  className={cn(
                    'border-b border-border transition-colors last:border-b-0 hover:bg-secondary/50',
                    qualifies && 'border-l-2 border-l-accent',
                  )}
                >
                  <td className="px-4 py-3.5 font-mono tabular-nums text-muted-foreground">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans font-extrabold tracking-tight">
                        {team.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {team.city}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-center font-mono tabular-nums">{row.played}</td>
                  <td className="px-3 py-3.5 text-center font-mono tabular-nums">{row.wins}</td>
                  <td className="px-3 py-3.5 text-center font-mono tabular-nums">{row.draws}</td>
                  <td className="px-3 py-3.5 text-center font-mono tabular-nums">{row.losses}</td>
                  <td className="hidden px-3 py-3.5 text-center font-mono tabular-nums sm:table-cell">
                    {row.goalsFor}
                  </td>
                  <td className="hidden px-3 py-3.5 text-center font-mono tabular-nums sm:table-cell">
                    {row.goalsAgainst}
                  </td>
                  <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                    {row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}
                  </td>
                  <td className="px-3 py-3.5 text-center font-mono font-bold tabular-nums text-accent">
                    {row.points}
                  </td>
                  <td className="hidden px-4 py-3.5 md:table-cell">
                    <div className="flex justify-end gap-1">
                      {row.form.map((result, j) => (
                        <FormBadge key={`${row.teamId}-${j}`} result={result} />
                      ))}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        Top two qualify for the semifinals
      </p>
    </section>
  )
}
