import type { ReactNode } from 'react'
import { HeroBackdrop } from '@/components/HeroScene'
import { PageGlow } from '@/components/PageGlow'
import { SiteHeader } from '@/components/SiteHeader'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip px-6 py-6 md:px-12 md:py-8">
      <PageGlow />
      <HeroBackdrop />

      <a
        href="#main-content"
        className="fixed left-4 top-4 z-50 -translate-y-20 rounded-md bg-foreground px-3 py-2 text-control-13 font-medium text-background transition-transform duration-150 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-48px)] w-full max-w-shell flex-col md:min-h-[calc(100dvh-64px)]">
        <SiteHeader className="absolute left-1/2 top-0 z-20 -translate-x-1/2" />
        <main id="main-content" tabIndex={-1} className="flex flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
