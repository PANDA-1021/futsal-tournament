import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Inter, Geist_Mono } from 'next/font/google'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ryse-futsal.vercel.app'),
  title: {
    default: 'RYSE FUTSAL CHALLENGE — Chapter II',
    template: '%s — RFC · II',
  },
  description:
    'RYSE FUTSAL CHALLENGE — Chapter II. Where esports intensity meets football culture. Live matches, the table, teams, the golden boot race and more.',
  openGraph: {
    title: 'RYSE FUTSAL CHALLENGE — Chapter II',
    description:
      'Where esports intensity meets football culture. Live matches, the table, teams and the golden boot race.',
    type: 'website',
    siteName: 'RYSE FUTSAL CHALLENGE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RYSE FUTSAL CHALLENGE — Chapter II',
    description:
      'Where esports intensity meets football culture. Live matches, the table, teams and the golden boot race.',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${inter.variable} ${bebas.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <div className="flex min-h-svh flex-col">
          <SiteNav />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
