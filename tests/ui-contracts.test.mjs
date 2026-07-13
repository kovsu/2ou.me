import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => readFileSync(join(root, file), 'utf8')

test('homepage keeps one semantic heading and the Troika title layer', () => {
  const home = read('components/HomeClient.tsx')

  assert.equal(home.match(/<h1\b/g)?.length, 1)
  assert.match(home, /<HeroTitle\b/)
  assert.doesNotMatch(home, /<HeroBackdrop\b/)
})

test('site shell owns the route-aware full-page visual layers', () => {
  const shell = read('components/SiteShell.tsx')

  assert.match(shell, /import\s*\{\s*HeroBackdrop\s*\}/)
  assert.match(shell, /<HeroBackdrop\s*\/>/)
  assert.match(shell, /<PageGlow\s*\/>/)
  assert.ok(shell.indexOf('<PageGlow') < shell.indexOf('<HeroBackdrop'))
  assert.ok(shell.indexOf('<HeroBackdrop') < shell.indexOf('max-w-shell'))
})

test('hero title keeps the original sweep and settles demand rendering', () => {
  const hero = read('components/HeroScene.tsx')
  const title = hero.match(/export function HeroTitle\b[\s\S]*?(?=\nexport function\b|$)/)?.[0] ?? ''
  const reveal = hero.match(/function RevealLine\b[\s\S]*?(?=\nfunction\b|\nexport function\b|$)/)?.[0] ?? ''
  const titleText = hero.match(/function TitleText\b[\s\S]*?(?=\nfunction\b|\nexport function\b|$)/)?.[0] ?? ''

  assert.match(hero, /import\s*\{[^}]*\bText\b[^}]*\}\s*from\s*['"]@react-three\/drei['"]/)
  assert.match(title, /^export function HeroTitle\b/)
  assert.match(reveal, /const\s+readyTimeRef\s*=\s*useRef<number\s*\|\s*null>\(null\)/)
  assert.match(reveal, /const\s+finishedRef\s*=\s*useRef\(false\)/)
  assert.match(reveal, /useFrame\(\(\{\s*clock\s*\}\)\s*=>/)
  assert.match(reveal, /color=['"]#67c7ff['"]/)
  assert.match(reveal, /fillOpacity=\{0\.42\}/)
  assert.match(reveal, /base\.fillOpacity\s*=\s*opacity\s*\*\s*THREE\.MathUtils\.smoothstep/)
  assert.doesNotMatch(hero, /useMaterialTextMaterial|material-resolve-grain/)
  assert.match(reveal, /<Text\b/)
  assert.match(titleText, /<RevealLine\b/)
  assert.match(titleText, /const\s+fitHeadlineHeightPx\s*=\s*size\.height\s*\/\s*3\.55/)
  assert.match(titleText, /Math\.min\(desiredHeadlinePx,\s*fitHeadlinePx,\s*fitHeadlineHeightPx\)/)
  assert.match(title, /<TitleText\b/)
  assert.match(title, /aria-hidden/)
  assert.match(title, /frameloop=['"]demand['"]/)
  assert.doesNotMatch(title, /className=['"]sr-only['"]/)
})

test('homepage shader keeps one WebGL context and pauses off-route', () => {
  const hero = read('components/HeroScene.tsx')
  const plane = hero.match(/function BackdropPlane\b[\s\S]*?(?=\nfunction\b|\nexport function\b|$)/)?.[0] ?? ''
  const backdrop = hero.match(/export function HeroBackdrop\b[\s\S]*?(?=\nexport function\b|$)/)?.[0] ?? ''

  assert.match(hero, /import\s*\{\s*usePathname\s*\}\s*from\s*['"]next\/navigation['"]/)
  assert.match(backdrop, /const\s+isHome\s*=\s*usePathname\(\)\s*===\s*['"]\/['"]/)
  assert.doesNotMatch(backdrop, /return\s+null/)
  assert.match(backdrop, /const\s+reducedMotion\s*=\s*usePrefersReducedMotion\(\)/)
  assert.match(backdrop, /frameloop=\{isHome\s*&&\s*!reducedMotion\s*\?\s*['"]always['"]\s*:\s*['"]demand['"]\}/)
  assert.match(backdrop, /<BackdropPlane\s+active=\{isHome\}\s+reducedMotion=\{reducedMotion\}/)
  assert.equal(plane.match(/gl\.getDrawingBufferSize\(resolution\)/g)?.length, 1)
  assert.match(
    plane,
    /useEffect\(\(\)\s*=>\s*\{\s*gl\.getDrawingBufferSize\(resolution\)\s*invalidate\(\)\s*\},\s*\[[\s\S]*?size\.height[\s\S]*?size\.width[\s\S]*?viewport\.dpr[\s\S]*?\]\)/,
  )
  assert.match(plane, /useFrame\(\(\{\s*clock\s*\}\)\s*=>/)
})

test('homepage keeps its centered social capsule controls', () => {
  const home = read('components/HomeClient.tsx')

  assert.match(home, /<nav\b[^>]*aria-label=['"]Social links['"][\s\S]*\{socials\.map\(/)
  assert.match(home, /justify-center/)
  assert.match(home, /rounded-full\s+bg-foreground\/5/)
  assert.match(home, /<CarbonIcon\b[^>]*name=\{social\.icon\}/)
})

test('primary navigation morphs monotonically without FLIP inversion', () => {
  const globals = read('app/globals.css')
  const header = read('components/SiteHeader.tsx')

  assert.match(header, /const\s+isHome\s*=\s*pathname\s*===\s*['"]\/['"]/)
  assert.match(header, /data-variant=\{isHome\s*\?\s*['"]expanded['"]\s*:\s*['"]compact['"]\}/)
  assert.match(header, /glass-chip/)
  assert.match(header, /rounded-full/)
  assert.match(header, /<img\b/)
  assert.match(header, /\{isHome\s*\?[\s\S]*item\.label/)
  assert.match(header, /useReducedMotion\(\)/)
  assert.match(
    header,
    /<motion\.header[\s\S]*?initial=\{false\}[\s\S]*?animate=\{\{\s*width:\s*isHome\s*\?\s*['"]100%['"]\s*:\s*150\s*\}\}/,
  )
  assert.equal(header.match(/\bwidth\s*:/g)?.length, 1)
  assert.doesNotMatch(header, /\bwidth\s*:\s*['"]auto['"]/)
  assert.doesNotMatch(header, /\blayout(?:Dependency)?=/)
  assert.match(header, /<AnimatePresence\s+mode=['"]popLayout['"]\s+initial=\{false\}>/)
  assert.doesNotMatch(header, /key=\{isHome\s*\?/)
  assert.doesNotMatch(
    header,
    /transition-(?:all|\[[^\]]*(?:width|inline-size|flex-basis)[^\]]*\])/,
  )
  assert.match(globals, /\.glass-chip\s*\{[\s\S]*backdrop-filter:\s*blur\(8px\)/)
})

test('Writing scrubber uses adaptive capped height and caps decorative ticks', () => {
  const scrubber = read('components/WritingScrubber.tsx')
  const page = read('app/(site)/writing/page.tsx')

  assert.match(scrubber, /<input\b[^>]*\btype=['"]range['"]/)
  assert.match(
    scrubber,
    /selectVisibleTicks\(\s*items,\s*MAX_VISIBLE_TICKS,?\s*\)/,
  )
  assert.match(scrubber, /\{visibleTicks\.map\(/)
  assert.match(scrubber, /<(?:motion\.)?(?:div|span)\b[^>]*\bstyle=\{\{[^}]*\btop:\s*`\$\{position\}%`[^}]*\}\}/)
  assert.match(scrubber, /getScrubberHeight\(items\.length\)/)
  assert.match(scrubber, /style=\{\{\s*height:\s*scrubberHeight\s*\}\}/)
  assert.match(scrubber, /<div\b[^>]*\bclassName=['"](?=[^'"]*\bsticky\b)(?=[^'"]*top-\[clamp\(14rem,20vh,19rem\)\])(?=[^'"]*max-h-\[calc\(100dvh-16rem\)\])[^'"]*['"]/)
  assert.doesNotMatch(scrubber, /\bh-96\b/)
  assert.doesNotMatch(scrubber, /top-1\/2[^'"]*-translate-y-1\/2/)
  assert.doesNotMatch(scrubber, /min-h-10/)
  assert.doesNotMatch(scrubber, /min-h-48/)
  assert.doesNotMatch(scrubber, /\[direction:rtl\]/)
  assert.match(scrubber, /onPointerMove=/)
  assert.doesNotMatch(scrubber, /document\.addEventListener\(['"]pointer/)
  assert.doesNotMatch(scrubber, /hoveredSlug|resonating|\bboost\b/)
  assert.match(
    scrubber,
    /base=\{\s*item\.newYear\s*\?\s*SCRUBBER_YEAR_TICK_WIDTH\s*:\s*SCRUBBER_POST_TICK_WIDTH\s*\}/,
  )
  assert.match(scrubber, /window\.location\.replace\(/)
  assert.doesNotMatch(scrubber, /<output\b|padStart\(/)
  // Owner decision 2026-07-12: ticks carry no active/selected state at all.
  // Year ticks use wayfinding accent; that is structural color, not state.
  assert.doesNotMatch(scrubber, /activeSlug|activeIndex|activeItem|hashchange/)
  assert.match(scrubber, /item\.newYear \? 'bg-accent\/60' : 'bg-foreground\/15'/)
  assert.match(page, /posts\.length\s*>=\s*MIN_SCRUBBER_ITEMS/)
  assert.match(page, /showScrubber\s*\?\s*<WritingScrubber/)
})

test('site shell exposes correct language and landmarks', () => {
  const globals = read('app/globals.css')
  const layout = read('app/layout.tsx')
  const shell = read('components/SiteShell.tsx')

  assert.match(layout, /lang="en"/)
  assert.match(layout, /data-scroll-behavior="smooth"/)
  assert.match(shell, /href="#main-content"/)
  assert.match(shell, /<main\b[^>]*\bid=['"]main-content['"]/)
  assert.match(globals, /color-scheme: dark/)
})

test('article mounts one TOC without numeric progress', () => {
  const article = read('app/(site)/writing/[slug]/page.tsx')
  const toc = read('components/TableOfContents.tsx')

  assert.equal(article.match(/<TableOfContents\b/g)?.length, 1)
  // Owner decision 2026-07-13: the rail is a proportional progress map of
  // the article (x.ai pattern), so scroll tracking is required. Numeric
  // progress display stays banned.
  assert.match(toc, /addEventListener\(['"]scroll['"]/)
  assert.match(toc, /\{ passive: true \}/)
  assert.match(toc, /requestAnimationFrame/)
  assert.doesNotMatch(toc, /Math\.round\(progress\)|%<\/span>|toFixed\(/)
  // Anchor navigation stays native so Lenis owns the scroll animation.
  assert.doesNotMatch(toc, /preventDefault|scrollIntoView/)
  assert.match(article, /href=['"]\/writing['"]/)
})

test('article first section does not repeat the header boundary spacing', () => {
  const article = read('app/(site)/writing/[slug]/page.tsx')

  assert.match(article, /\[&>h2:first-child\]:mt-0/)
})

test('code block clips scrolling text inside the material boundary', () => {
  const globals = read('app/globals.css')
  const figure = globals.match(/figure\[data-rehype-pretty-code-figure\] \{[\s\S]*?\n\}/)?.[0] ?? ''
  const pre = globals.match(/figure\[data-rehype-pretty-code-figure\] pre \{[\s\S]*?\n\}/)?.[0] ?? ''
  const scrollbarThumb = globals.match(/::-webkit-scrollbar-thumb \{[\s\S]*?\n\}/)?.[0] ?? ''

  assert.match(figure, /background:/)
  assert.match(figure, /border:\s*1px solid/)
  assert.match(figure, /border-radius:\s*0\.375rem/)
  assert.match(figure, /overflow:\s*hidden/)
  assert.doesNotMatch(figure, /outline/)
  assert.match(pre, /background:\s*transparent/)
  assert.match(pre, /overflow-x:\s*auto/)
  assert.match(scrollbarThumb, /border-radius:\s*9999px/)
  assert.match(globals, /pre:focus-visible \{\s*outline:\s*none;/)
  assert.match(globals, /:has\(pre:focus-visible\) \{\s*border-color:/)
})

test('task checkboxes center against the first prose line', () => {
  const globals = read('app/globals.css')

  assert.match(
    globals,
    /\.prose \.task-list-item input\[type="checkbox"\]\s*\{[\s\S]*?margin-top:\s*0\.375rem;/,
  )
})

test('blockquotes use a quiet slab for semantic quote boundaries', () => {
  const globals = read('app/globals.css')
  const design = read('DESIGN.md')
  const blockquote = globals.match(/\.prose blockquote\s*\{[\s\S]*?\n\}/)?.[0] ?? ''

  assert.match(blockquote, /font-size:\s*16px/)
  assert.match(blockquote, /line-height:\s*28px/)
  assert.match(blockquote, /border-inline-start:\s*2px solid/)
  assert.match(blockquote, /padding:\s*1rem 1\.25rem/)
  assert.match(blockquote, /margin:\s*1\.5rem 0/)
  assert.match(blockquote, /background:\s*color-mix\(in oklab, var\(--foreground\) 3%, transparent\)/)
  assert.doesNotMatch(blockquote, /border-radius|box-shadow/)
  assert.match(design, /reserved\s+for semantic quote\s+boundaries/)
})

test('projects are contribution records without repository telemetry', () => {
  const projects = read('app/(site)/projects/page.tsx')
  const record = read('components/ProjectRecord.tsx')

  assert.match(projects, /<ProjectRecord\b/)
  assert.match(projects, /title:\s*['"]Personal['"]/)
  assert.match(projects, /title:\s*['"]Maintained['"]/)
  assert.doesNotMatch(projects, /fetchGitHubData|api\.github\.com|stargazers_count|languageColor/)
  assert.doesNotMatch(record, /stars|languageColor|grid-cols-2|bg-surface/)
})

test('article repository links do not fetch decorative telemetry', () => {
  const githubCard = read('components/mdx/GitHubCard.tsx')

  assert.doesNotMatch(githubCard, /useEffect|fetch\(|stargazers_count|forks_count|languageColors/)
  assert.match(githubCard, /https:\/\/github\.com\/\$\{repo\}/)
})
