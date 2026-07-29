import { matches, teams } from './data'
import type { Group, StandingRow } from './types'

export function computeStandings(group: Group): StandingRow[] {
  const groupTeams = teams.filter((t) => t.group === group)
  const rows = new Map<string, StandingRow>(
    groupTeams.map((t) => [
      t.id,
      {
        teamId: t.id,
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        goalsFor: 0,
        goalsAgainst: 0,
        goalDiff: 0,
        points: 0,
        form: [],
      },
    ]),
  )

  const finished = matches.filter(
    (m) => m.stage === 'group' && m.status === 'finished',
  )

  for (const m of finished) {
    const home = rows.get(m.homeId)
    const away = rows.get(m.awayId)
    if (!home || !away || m.homeScore === null || m.awayScore === null) continue

    home.played += 1
    away.played += 1
    home.goalsFor += m.homeScore
    home.goalsAgainst += m.awayScore
    away.goalsFor += m.awayScore
    away.goalsAgainst += m.homeScore

    if (m.homeScore > m.awayScore) {
      home.wins += 1
      home.points += 3
      away.losses += 1
      home.form.push('W')
      away.form.push('L')
    } else if (m.homeScore < m.awayScore) {
      away.wins += 1
      away.points += 3
      home.losses += 1
      away.form.push('W')
      home.form.push('L')
    } else {
      home.draws += 1
      away.draws += 1
      home.points += 1
      away.points += 1
      home.form.push('D')
      away.form.push('D')
    }
  }

  return Array.from(rows.values())
    .map((r) => ({ ...r, goalDiff: r.goalsFor - r.goalsAgainst }))
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.goalDiff - a.goalDiff ||
        b.goalsFor - a.goalsFor,
    )
}
