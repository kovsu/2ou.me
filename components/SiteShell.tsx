import type { ReactNode } from 'react'
import { HeroBackdrop } from '@/components/HeroScene'
import { SiteHeader } from '@/components/SiteHeader'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-clip px-6 py-6 md:px-12 md:py-8">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-48px)] w-full max-w-5xl flex-col md:min-h-[calc(100dvh-64px)]">
        <SiteHeader className="absolute left-1/2 top-0 z-20 -translate-x-1/2" />
        <div className="flex flex-1">
          {children}
        </div>
      </div>
    </main>
  )
}
