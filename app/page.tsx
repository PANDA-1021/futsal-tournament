import { Countdown } from '@/components/home/countdown'
import { Hero } from '@/components/home/hero'
import {
  LatestMatches,
  TeamsStrip,
  TopScorers,
} from '@/components/home/home-sections'
import { LiveBanner } from '@/components/home/live-banner'
import { TOURNAMENT } from '@/lib/data'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SportsEvent',
  name: `${TOURNAMENT.name} — ${TOURNAMENT.edition}`,
  sport: 'Futsal',
  startDate: '2026-08-14',
  endDate: '2026-08-22',
  location: {
    '@type': 'Place',
    name: TOURNAMENT.venue,
    address: { '@type': 'PostalAddress', addressLocality: TOURNAMENT.city },
  },
  url: 'https://voltacup.vercel.app',
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LiveBanner />
      <Hero />
      <Countdown />
      <LatestMatches />
      <TopScorers />
      <TeamsStrip />
    </>
  )
}
