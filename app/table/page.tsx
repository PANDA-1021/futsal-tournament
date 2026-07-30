import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { StandingsTable } from '@/components/standings/standings-table'
import { computeStandings } from '@/lib/standings'

export const metadata: Metadata = {
  title: 'Table',
  description:
    'Live RYSE Futsal Challenge — Chapter II group table — points, goal difference and form for all eight teams.',
}

export default function TablePage() {
  const groupA = computeStandings('A')
  const groupB = computeStandings('B')

  return (
    <>
      <PageHeader
        eyebrow="The Table Never Lies"
        title="Table"
        description="Points, goal difference and form across both groups. Top two from each group advance to the semifinals."
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-12 md:px-6 md:py-16">
        <StandingsTable group="A" rows={groupA} />
        <StandingsTable group="B" rows={groupB} />
      </div>
    </>
  )
}
