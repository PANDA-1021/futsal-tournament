'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Asterisk, Circle, Plus } from 'lucide-react'
import { TOURNAMENT } from '@/lib/data'

export function Hero() {
  const reduceMotion = useReducedMotion()

  const stagger = (i: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay: 0.1 + i * 0.12,
            ease: [0.21, 0.47, 0.32, 0.98] as const,
          },
        }

  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Decorative geometric marks */}
      <Circle
        className="absolute left-6 top-10 size-5 text-accent"
        aria-hidden="true"
      />
      <Plus
        className="absolute right-8 top-16 size-6 text-accent"
        aria-hidden="true"
      />
      <Asterisk
        className="absolute bottom-12 left-10 hidden size-8 text-accent md:block"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6 md:py-32">
        <motion.p
          {...stagger(0)}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent"
        >
          {TOURNAMENT.edition} · {TOURNAMENT.city}
        </motion.p>

        <motion.h1
          {...stagger(1)}
          className="text-display max-w-4xl text-balance font-sans text-6xl font-black uppercase md:text-8xl lg:text-9xl"
        >
          Forty minutes to legend<span className="text-accent">.</span>
        </motion.h1>

        <motion.p
          {...stagger(2)}
          className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Eight clubs collide at {TOURNAMENT.venue}. Group stage fire,
          knockout ice, and one trophy that remembers nothing but the winner.
        </motion.p>

        <motion.div {...stagger(3)} className="flex flex-wrap items-center gap-3">
          <Link
            href="/schedule"
            className="group flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            View Schedule
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/standings"
            className="rounded-md border border-border px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Standings
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
