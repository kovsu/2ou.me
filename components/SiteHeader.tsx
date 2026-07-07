'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@iconify/react'
import { cn } from '@/lib/utils'

const nav = [
  { label: 'Writing', href: '/writing', icon: 'carbon:pen', match: (path: string) => path.startsWith('/writing') },
  { label: 'Projects', href: '/projects', icon: 'carbon:cube', match: (path: string) => path.startsWith('/projects') },
]

export function SiteHeader({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <header
      className={cn(
        'hero-fade flex w-full max-w-4xl self-center items-center justify-between gap-3 rounded-full px-3 py-2',
        'glass-chip',
        className,
      )}
    >
      <Link
        href="/"
        aria-label="KonvSuu home"
        className={cn(
          'group inline-flex min-h-10 items-center rounded-full',
          'text-foreground transition-[background-color,color] duration-150',
        )}
      >
        <img
          src="https://github.com/kovsu.png"
          alt=""
          width={32}
          height={32}
          className={cn(
            'size-8 rounded-full object-cover ring-1 ring-foreground/15',
            'transition-[filter,transform] duration-150',
            '[@media(hover:hover)]:group-hover:brightness-110',
          )}
        />
      </Link>

      <nav className="flex items-center gap-1" aria-label="Primary navigation">
        {nav.map((item) => {
          const active = item.match(pathname)

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-copy-13 font-medium',
                'transition-[background-color,color] duration-150',
                active
                  ? 'bg-foreground/10 text-foreground shadow-inner'
                  : 'text-muted-foreground [@media(hover:hover)]:hover:bg-foreground/5 [@media(hover:hover)]:hover:text-foreground',
                )}
            >
              <Icon icon={item.icon} className="size-3.5 shrink-0" aria-hidden />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
