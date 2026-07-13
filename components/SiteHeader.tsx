'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CarbonIcon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'

const nav: {
  label: string
  href: string
  icon: IconName
  match: (path: string) => boolean
}[] = [
  {
    label: 'Writing',
    href: '/writing',
    icon: 'pen',
    match: (path) => path.startsWith('/writing'),
  },
  {
    label: 'Projects',
    href: '/projects',
    icon: 'cube',
    match: (path) => path.startsWith('/projects'),
  },
]

const morphTransition = {
  type: 'spring',
  stiffness: 430,
  damping: 38,
  mass: 0.75,
} as const

const labelTransition = { duration: 0.16, ease: [0.16, 1, 0.3, 1] } as const

export function SiteHeader({ className }: { className?: string }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const reducedMotion = useReducedMotion()
  const capsuleTransition = reducedMotion ? { duration: 0 } : morphTransition
  const contentTransition = reducedMotion ? { duration: 0 } : labelTransition

  return (
    <div className={cn('relative h-14 w-full max-w-4xl', className)}>
      <motion.header
        data-variant={isHome ? 'expanded' : 'compact'}
        initial={false}
        animate={{ width: isHome ? '100%' : 150 }}
        transition={capsuleTransition}
        style={{ contain: 'layout paint' }}
        className={cn(
          'hero-fade glass-chip pointer-events-auto absolute inset-y-0 right-0',
          'flex items-center justify-between overflow-hidden rounded-full px-3',
        )}
      >
        <Link
          href="/"
          aria-label="KonvSuu home"
          className={cn(
            'group inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full',
            'text-foreground transition-[background-color,color] duration-150',
          )}
        >
          <img
            src="https://github.com/kovsu.png"
            alt=""
            width={32}
            height={32}
            className={cn(
              'size-8 shrink-0 rounded-full object-cover ring-1 ring-foreground/15',
              'transition-[filter,transform] duration-150',
              '[@media(hover:hover)]:group-hover:brightness-110',
            )}
          />
        </Link>

        <nav
          className="flex shrink-0 items-center gap-1"
          aria-label="Primary navigation"
        >
          {nav.map((item) => {
            const active = item.match(pathname)

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                aria-label={item.label}
                className={cn(
                  'inline-flex min-h-10 items-center rounded-full px-3 text-control-13 font-medium',
                  'transition-[background-color,color] duration-150',
                  active
                    ? 'bg-foreground/10 text-foreground shadow-inner'
                    : 'text-muted-foreground [@media(hover:hover)]:hover:bg-foreground/5 [@media(hover:hover)]:hover:text-foreground',
                )}
              >
                <CarbonIcon name={item.icon} className="size-3.5 shrink-0" />
                <AnimatePresence mode="popLayout" initial={false}>
                  {isHome ? (
                    <motion.span
                      key={`${item.href}-label`}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -4 }}
                      transition={contentTransition}
                      className="block whitespace-nowrap pl-1.5"
                    >
                      {item.label}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </Link>
            )
          })}
        </nav>
      </motion.header>
    </div>
  )
}
