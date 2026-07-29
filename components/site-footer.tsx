import Link from 'next/link'
import { Zap } from 'lucide-react'
import { TOURNAMENT } from '@/lib/data'

const footerLinks = [
  { href: '/schedule', label: 'Schedule' },
  { href: '/standings', label: 'Standings' },
  { href: '/teams', label: 'Teams' },
  { href: '/stats', label: 'Stats' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 font-sans text-lg font-black tracking-tight">
              <span className="flex size-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Zap className="size-4" aria-hidden="true" />
              </span>
              VOLTA<span className="text-accent">CUP</span>
            </div>
            <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              {TOURNAMENT.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>{TOURNAMENT.venue}</span>
            <span>{TOURNAMENT.city}</span>
            <span>{TOURNAMENT.edition}</span>
          </div>
        </div>

        <p className="mt-10 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          © 2026 Volta Cup. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
