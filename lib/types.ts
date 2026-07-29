export type Group = 'A' | 'B'

export type MatchStage = 'group' | 'semifinal' | 'third-place' | 'final'

export type MatchStatus = 'finished' | 'live' | 'upcoming'

export interface Team {
  id: string
  name: string
  short: string
  city: string
  group: Group
  colorVar: string
  founded: number
  coach: string
  motto: string
}

export interface Player {
  id: string
  name: string
  teamId: string
  number: number
  position: 'Goalkeeper' | 'Defender' | 'Winger' | 'Pivot'
  goals: number
  assists: number
  saves: number
  appearances: number
}

export interface Match {
  id: string
  stage: MatchStage
  round: number
  homeId: string
  awayId: string
  homeScore: number | null
  awayScore: number | null
  status: MatchStatus
  kickoff: string
  venue: string
  minute?: number
}

export interface StandingRow {
  teamId: string
  played: number
  wins: number
  draws: number
  losses: number
  goalsFor: number
  goalsAgainst: number
  goalDiff: number
  points: number
  form: Array<'W' | 'D' | 'L'>
}
