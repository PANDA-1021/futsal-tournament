import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { GoalsChart, type TeamGoalsDatum } from '@/components/stats/goals-chart'
import { Leaderboards } from '@/components/stats/leaderboards'
import { getTeam, matches, players } from '@/lib/data'
import { computeStandings } from '@/lib/standings'

export const metadata: Metadata = {
  title: 'Golden Boot',
  description:
    'RYSE Futsal Challenge — Chapter II golden boot race and tournament statistics — goals, assists, saves and team performance charts.',
}

export default function BootPage() {
  const finished = matches.filter((m) => m.status === 'finished')
  const totalGoals = finished.reduce(
    (sum, m) => sum + (m.homeScore ?? 0) + (m.awayScore ?? 0),
    0,
  )
  const avgGoals = finished.length > 0 ? totalGoals / finished.length : 0
  const topScorer = [...players].sort((a, b) => b.goals - a.goals)[0]
  const topKeeper = [...players].sort((a, b) => b.saves - a.saves)[0]

  const chartData: TeamGoalsDatum[] = [
    ...computeStandings('A'),
    ...computeStandings('B'),
  ].map((row) => ({
    team: getTeam(row.teamId).short,
    goalsFor: row.goalsFor,
    goalsAgainst: row.goalsAgainst,
  }))

  const highlights = [
    { label: 'Goals Scored', value: String(totalGoals) },
    { label: 'Goals / Match', value: avgGoals.toFixed(1) },
    { label: 'Top Scorer', value: topScorer.name, sub: `${topScorer.goals} goals` },
    { label: 'Wall of the Cup', value: topKeeper.name, sub: `${topKeeper.saves} saves` },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Golden Boot Race"
        title="The Boot"
        description="The race for the golden boot, plus every goal, assist and save from the group stage — visualized."
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-12 md:px-6 md:py-16">
        <section aria-label="Tournament highlights" className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {highlights.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </span>
              <span className="text-balance font-sans text-xl font-black tracking-tight md:text-2xl">
                {stat.value}
              </span>
              {stat.sub && (
                <span className="font-mono text-xs text-accent">{stat.sub}</span>
              )}
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4" aria-label="Goals by team">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Goals by Team — Scored vs Conceded
          </h2>
          <div className="rounded-lg border border-border bg-card p-4 md:p-6">
            <GoalsChart data={chartData} />
          </div>
        </section>

        <section className="flex flex-col gap-4" aria-label="Player leaderboards">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Player Leaderboards
          </h2>
          <Leaderboards />
        </section>
      </div>
    </>
  )
}
