import { HeroTitle } from '@/components/HeroScene'
import { CarbonIcon } from '@/components/icons'
import { socials } from '@/lib/socials'

export function HomeClient() {
  return (
    <section className="flex w-full flex-1 items-center justify-center py-6 text-center md:py-8">
      <div className="w-full max-w-[64rem] pb-4">
        <h1 className="sr-only">
          I&apos;m Konv Suu. I focus on frontend tooling, developer experience,
          and open-source maintenance.
        </h1>

        <HeroTitle />

        <div className="shader-copy-in delay-300 mx-auto mt-6 max-w-xl text-copy-16 text-foreground/70 md:text-copy-18">
          <p>I work on the rough edges between developers and their tools.</p>
        </div>

        <nav
          aria-label="Social links"
          className="shader-copy-in delay-300 mt-8 flex flex-wrap justify-center gap-2 text-control-13 font-medium text-muted-foreground"
        >
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-foreground/5 px-3 transition-[background-color,color] duration-150 [@media(hover:hover)]:hover:bg-foreground/10 [@media(hover:hover)]:hover:text-foreground"
            >
              <CarbonIcon name={social.icon} className="size-3.5 shrink-0" />
              {social.name}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
