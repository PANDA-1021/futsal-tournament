import type { Match, Player, Team } from './types'

export const TOURNAMENT = {
  name: 'Volta Cup',
  edition: 'Winter Invitational 2026',
  tagline: 'Eight clubs. One court. Forty minutes to legend.',
  venue: 'Halle Nord Arena',
  city: 'Rotterdam',
  finalKickoff: '2026-08-22T19:00:00Z',
} as const

export const teams: Team[] = [
  {
    id: 'nova',
    name: 'Nova Sporting',
    short: 'NOV',
    city: 'Rotterdam',
    group: 'A',
    colorVar: 'chart-1',
    founded: 2019,
    coach: 'M. van der Berg',
    motto: 'Speed is a decision.',
  },
  {
    id: 'ferro',
    name: 'Ferro United',
    short: 'FER',
    city: 'Antwerp',
    group: 'A',
    colorVar: 'chart-2',
    founded: 2016,
    coach: 'L. Peeters',
    motto: 'Forged, not found.',
  },
  {
    id: 'meridian',
    name: 'Meridian FC',
    short: 'MER',
    city: 'Utrecht',
    group: 'A',
    colorVar: 'chart-3',
    founded: 2021,
    coach: 'S. Jansen',
    motto: 'Every line crosses here.',
  },
  {
    id: 'kolibri',
    name: 'Kolibri Five',
    short: 'KOL',
    city: 'Eindhoven',
    group: 'A',
    colorVar: 'chart-4',
    founded: 2018,
    coach: 'A. Duarte',
    motto: 'Small wings, big storms.',
  },
  {
    id: 'atlas',
    name: 'Atlas CF',
    short: 'ATL',
    city: 'Ghent',
    group: 'B',
    colorVar: 'chart-1',
    founded: 2015,
    coach: 'R. De Smet',
    motto: 'Carry the weight.',
  },
  {
    id: 'polar',
    name: 'Polar Nine',
    short: 'POL',
    city: 'Groningen',
    group: 'B',
    colorVar: 'chart-2',
    founded: 2020,
    coach: 'E. Visser',
    motto: 'Cold blood, warm feet.',
  },
  {
    id: 'sable',
    name: 'Sable Athletic',
    short: 'SAB',
    city: 'Brussels',
    group: 'B',
    colorVar: 'chart-3',
    founded: 2017,
    coach: 'N. Laurent',
    motto: 'Dark horse by design.',
  },
  {
    id: 'rioja',
    name: 'Rioja Futsal',
    short: 'RIO',
    city: 'The Hague',
    group: 'B',
    colorVar: 'chart-4',
    founded: 2014,
    coach: 'C. Herrera',
    motto: 'Age like we play.',
  },
]

export const players: Player[] = [
  { id: 'p1', name: 'Timo Reyes', teamId: 'nova', number: 10, position: 'Pivot', goals: 9, assists: 4, saves: 0, appearances: 4 },
  { id: 'p2', name: 'Jules Okafor', teamId: 'nova', number: 7, position: 'Winger', goals: 5, assists: 7, saves: 0, appearances: 4 },
  { id: 'p3', name: 'Bram Kuiper', teamId: 'nova', number: 1, position: 'Goalkeeper', goals: 0, assists: 1, saves: 31, appearances: 4 },
  { id: 'p4', name: 'Iker Salas', teamId: 'ferro', number: 9, position: 'Pivot', goals: 7, assists: 2, saves: 0, appearances: 4 },
  { id: 'p5', name: 'Dries Maes', teamId: 'ferro', number: 4, position: 'Defender', goals: 2, assists: 5, saves: 0, appearances: 4 },
  { id: 'p6', name: 'Youssef Amrani', teamId: 'ferro', number: 11, position: 'Winger', goals: 4, assists: 3, saves: 0, appearances: 4 },
  { id: 'p7', name: 'Sven Bakker', teamId: 'meridian', number: 8, position: 'Winger', goals: 6, assists: 3, saves: 0, appearances: 4 },
  { id: 'p8', name: 'Milan Novak', teamId: 'meridian', number: 12, position: 'Goalkeeper', goals: 0, assists: 0, saves: 27, appearances: 4 },
  { id: 'p9', name: 'Rafa Lemos', teamId: 'kolibri', number: 10, position: 'Pivot', goals: 5, assists: 4, saves: 0, appearances: 4 },
  { id: 'p10', name: 'Kofi Mensah', teamId: 'kolibri', number: 6, position: 'Defender', goals: 1, assists: 2, saves: 0, appearances: 4 },
  { id: 'p11', name: 'Arno Claes', teamId: 'atlas', number: 9, position: 'Pivot', goals: 8, assists: 1, saves: 0, appearances: 4 },
  { id: 'p12', name: 'Pieter Vos', teamId: 'atlas', number: 5, position: 'Defender', goals: 2, assists: 4, saves: 0, appearances: 4 },
  { id: 'p13', name: 'Nils Ekström', teamId: 'polar', number: 7, position: 'Winger', goals: 6, assists: 5, saves: 0, appearances: 4 },
  { id: 'p14', name: 'Jesse Wolters', teamId: 'polar', number: 1, position: 'Goalkeeper', goals: 0, assists: 2, saves: 34, appearances: 4 },
  { id: 'p15', name: 'Théo Girard', teamId: 'sable', number: 10, position: 'Winger', goals: 4, assists: 6, saves: 0, appearances: 4 },
  { id: 'p16', name: 'Omar Belkacem', teamId: 'sable', number: 3, position: 'Defender', goals: 3, assists: 1, saves: 0, appearances: 4 },
  { id: 'p17', name: 'Diego Marín', teamId: 'rioja', number: 9, position: 'Pivot', goals: 7, assists: 3, saves: 0, appearances: 4 },
  { id: 'p18', name: 'Luca Ferretti', teamId: 'rioja', number: 8, position: 'Winger', goals: 3, assists: 4, saves: 0, appearances: 4 },
]

export const matches: Match[] = [
  // Group A — round 1
  { id: 'm1', stage: 'group', round: 1, homeId: 'nova', awayId: 'ferro', homeScore: 4, awayScore: 2, status: 'finished', kickoff: '2026-08-14T17:00:00Z', venue: 'Court 1' },
  { id: 'm2', stage: 'group', round: 1, homeId: 'meridian', awayId: 'kolibri', homeScore: 2, awayScore: 2, status: 'finished', kickoff: '2026-08-14T18:30:00Z', venue: 'Court 1' },
  // Group B — round 1
  { id: 'm3', stage: 'group', round: 1, homeId: 'atlas', awayId: 'polar', homeScore: 3, awayScore: 3, status: 'finished', kickoff: '2026-08-14T20:00:00Z', venue: 'Court 1' },
  { id: 'm4', stage: 'group', round: 1, homeId: 'sable', awayId: 'rioja', homeScore: 1, awayScore: 2, status: 'finished', kickoff: '2026-08-14T21:30:00Z', venue: 'Court 1' },
  // Group A — round 2
  { id: 'm5', stage: 'group', round: 2, homeId: 'nova', awayId: 'meridian', homeScore: 3, awayScore: 1, status: 'finished', kickoff: '2026-08-15T17:00:00Z', venue: 'Court 1' },
  { id: 'm6', stage: 'group', round: 2, homeId: 'ferro', awayId: 'kolibri', homeScore: 4, awayScore: 1, status: 'finished', kickoff: '2026-08-15T18:30:00Z', venue: 'Court 1' },
  // Group B — round 2
  { id: 'm7', stage: 'group', round: 2, homeId: 'atlas', awayId: 'sable', homeScore: 2, awayScore: 1, status: 'finished', kickoff: '2026-08-15T20:00:00Z', venue: 'Court 1' },
  { id: 'm8', stage: 'group', round: 2, homeId: 'polar', awayId: 'rioja', homeScore: 2, awayScore: 2, status: 'finished', kickoff: '2026-08-15T21:30:00Z', venue: 'Court 1' },
  // Group A — round 3
  { id: 'm9', stage: 'group', round: 3, homeId: 'nova', awayId: 'kolibri', homeScore: 5, awayScore: 2, status: 'finished', kickoff: '2026-08-16T17:00:00Z', venue: 'Court 1' },
  { id: 'm10', stage: 'group', round: 3, homeId: 'ferro', awayId: 'meridian', homeScore: 2, awayScore: 3, status: 'finished', kickoff: '2026-08-16T18:30:00Z', venue: 'Court 1' },
  // Group B — round 3
  { id: 'm11', stage: 'group', round: 3, homeId: 'atlas', awayId: 'rioja', homeScore: 4, awayScore: 2, status: 'finished', kickoff: '2026-08-16T20:00:00Z', venue: 'Court 1' },
  { id: 'm12', stage: 'group', round: 3, homeId: 'polar', awayId: 'sable', homeScore: 3, awayScore: 1, status: 'live', kickoff: '2026-08-16T21:30:00Z', venue: 'Court 1', minute: 28 },
  // Semifinals
  { id: 'm13', stage: 'semifinal', round: 4, homeId: 'nova', awayId: 'polar', homeScore: null, awayScore: null, status: 'upcoming', kickoff: '2026-08-21T18:00:00Z', venue: 'Court 1' },
  { id: 'm14', stage: 'semifinal', round: 4, homeId: 'atlas', awayId: 'ferro', homeScore: null, awayScore: null, status: 'upcoming', kickoff: '2026-08-21T20:00:00Z', venue: 'Court 1' },
  // Third place + final
  { id: 'm15', stage: 'third-place', round: 5, homeId: 'meridian', awayId: 'rioja', homeScore: null, awayScore: null, status: 'upcoming', kickoff: '2026-08-22T17:00:00Z', venue: 'Court 1' },
  { id: 'm16', stage: 'final', round: 5, homeId: 'nova', awayId: 'atlas', homeScore: null, awayScore: null, status: 'upcoming', kickoff: '2026-08-22T19:00:00Z', venue: 'Court 1' },
]

export function getTeam(id: string): Team {
  const team = teams.find((t) => t.id === id)
  if (!team) throw new Error(`Unknown team: ${id}`)
  return team
}

export function getTeamPlayers(teamId: string): Player[] {
  return players.filter((p) => p.teamId === teamId)
}

export function getTeamMatches(teamId: string): Match[] {
  return matches.filter((m) => m.homeId === teamId || m.awayId === teamId)
}
