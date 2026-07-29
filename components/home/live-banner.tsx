'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { getTeam, matches } from '@/lib/data'

export function LiveBanner() {
  const reduceMotion = useReducedMotion()
  const live = matches.find((m) => m.status === 'live')
  if (!live) return null

  const home = getTeam(live.homeId)
  const away = getTeam(live.awayId)

  return (
    <Link
      href="/schedule"
      className="block border-b border-border bg-accent text-accent-foreground transition-opacity hover:opacity-90"
      aria-label={`Live match: ${home.name} ${live.homeScore} to ${away.name} ${live.awayScore}, minute ${live.minute}. View schedule.`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest md:px-6 md:text-sm">
        <span className="flex items-center gap-2">
          <motion.span
            className="size-2 rounded-full bg-accent-foreground"
            animate={reduceMotion ? {} : { opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY }}
            aria-hidden="true"
          />
          Live
        </span>
        <span>
          {home.short} {live.homeScore} — {live.awayScore} {away.short}
        </span>
        <span>{live.minute}&apos;</span>
      </div>
    </Link>
  )
}
