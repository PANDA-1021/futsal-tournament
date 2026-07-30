'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const HeroScene = dynamic(
  () => import('./hero-scene').then((m) => m.HeroScene),
  { ssr: false },
)

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Full-width 3D background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <HeroScene />
      </div>

      {/* Cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(0,0,0,0.78) 100%)',
        }}
      />
      {/* Left-side legibility gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-background/85 via-background/30 to-transparent"
      />

      {/* Text overlay */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 md:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex max-w-3xl flex-col items-start"
        >
          <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ryse-pulse rounded-full bg-primary" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Live Now
              </span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              Est. 2024 — Chapter II
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-heading text-display text-6xl text-foreground sm:text-7xl md:text-8xl lg:text-9xl"
          >
            RYSE FUTSAL
            <br />
            <span className="text-primary">CHALLENGE</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 font-heading text-3xl tracking-wide text-muted-foreground sm:text-4xl"
          >
            Chapter <span className="text-accent">II</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
          >
            Where esports intensity meets football culture. Eight teams, one
            court, zero mercy. Follow every match, every goal, every moment of
            the challenge.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/matches"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              View Matches
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/table"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-foreground/50"
            >
              The Table
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom brand bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-4 pb-6 md:px-8 md:pb-10"
      >
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-lg tracking-wide text-foreground">
            RFC
          </span>
          <span className="font-heading text-lg tracking-wide text-primary">
            · II
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="h-10 w-px animate-ryse-pulse bg-gradient-to-b from-muted-foreground to-transparent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Scroll
          </span>
        </div>
      </motion.div>
    </section>
  )
}
