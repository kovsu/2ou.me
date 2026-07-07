import { Icon } from '@iconify/react'
import { HeroTitle } from '@/components/HeroScene'

const socials = [
  { name: 'GitHub', href: 'https://github.com/kovsu', icon: 'carbon:logo-github' },
  { name: 'X', href: 'https://x.com/stillalive401', icon: 'carbon:logo-x' },
  { name: 'Instagram', href: 'https://instagram.com/_y1kun2ou', icon: 'carbon:logo-instagram' },
  { name: 'Email', href: 'mailto:hi@kovsu.com', icon: 'carbon:email' },
]

export function HomeClient() {
  return (
    <section className="flex w-full flex-1 items-center justify-center py-6 text-center md:py-8">
      <div className="w-full max-w-[64rem] pb-4">
        <h1 className="sr-only">KonvSuu</h1>

        <HeroTitle />

        <div className="shader-copy-in delay-300 mx-auto mt-6 max-w-xl space-y-4 text-copy-18 text-foreground/70">
          <p>
            I spend most of my time around TypeScript and Vue systems,
            formatters, linters, and editor workflows, with public work
            across Prettier, Flint, Cherry Studio, and related JavaScript
            tools.
          </p>
        </div>

        <div className="shader-copy-in delay-400 mt-8 flex flex-wrap justify-center gap-2 text-copy-13 font-medium text-muted-foreground">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-foreground/5 px-3 transition-[background-color,color] duration-150 [@media(hover:hover)]:hover:bg-foreground/10 [@media(hover:hover)]:hover:text-foreground"
            >
              <Icon icon={social.icon} className="size-3.5 shrink-0" aria-hidden />
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
