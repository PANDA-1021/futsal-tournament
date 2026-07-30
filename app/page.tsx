import { Hero } from '@/components/home/hero'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SportsEvent',
  name: 'RYSE FUTSAL CHALLENGE — Chapter II',
  sport: 'Futsal',
  url: 'https://ryse-futsal.vercel.app',
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
    </>
  )
}
