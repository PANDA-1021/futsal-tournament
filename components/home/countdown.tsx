'use client'

import { useEffect, useState } from 'react'
import { TOURNAMENT } from '@/lib/data'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now())
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  }
}

export function Countdown() {
  const target = new Date(TOURNAMENT.finalKickoff).getTime()
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTimeLeft(getTimeLeft(target))
    const id = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { label: 'Days', value: timeLeft?.days },
    { label: 'Hours', value: timeLeft?.hours },
    { label: 'Min', value: timeLeft?.minutes },
    { label: 'Sec', value: timeLeft?.seconds },
  ]

  return (
    <section
      aria-label="Countdown to the final"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-sans text-2xl font-black uppercase tracking-tight md:text-3xl">
            The Final
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {TOURNAMENT.venue} · Aug 22 · 19:00 UTC
          </p>
        </div>

        <div className="grid grid-cols-4 gap-3 md:gap-4" role="timer">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex min-w-16 flex-col items-center gap-1 rounded-md border border-border bg-background px-3 py-4 md:min-w-20"
            >
              <span className="font-mono text-2xl font-bold tabular-nums text-accent md:text-4xl">
                {unit.value === undefined
                  ? '--'
                  : String(unit.value).padStart(2, '0')}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
