import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { TeamCard } from '@/components/teams/team-card'
import { teams } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Teams',
  description:
    'Meet the eight clubs of the Volta Cup — rosters, coaches, records and club identities.',
}

export default function TeamsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Field"
        title="Teams"
        description="Eight clubs, two groups, one court. Meet the squads chasing the winter title."
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-2 md:px-6 md:py-16">
        {teams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </>
  )
}
