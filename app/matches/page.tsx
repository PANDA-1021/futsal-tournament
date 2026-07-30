import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ScheduleList } from '@/components/schedule/schedule-list'

export const metadata: Metadata = {
  title: 'Matches',
  description:
    'Every RYSE Futsal Challenge — Chapter II fixture and result — group stage, semifinals, third place and the final.',
}

export default function MatchesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Matchday Central"
        title="Matches"
        description="Every fixture and every result, from the first group-stage whistle to the final buzzer."
      />
      <ScheduleList />
    </>
  )
}
