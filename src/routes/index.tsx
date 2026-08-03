import { createFileRoute, Link } from '@tanstack/react-router'
import { motion, MotionConfig } from 'motion/react'
import { posts, works } from '../lib/content'
import site from '../lib/site.json'
import { ORIGIN, homeUrl, ogUrl } from '../lib/urls'
import { useInk } from '../lib/use-ink'
import { useContributions } from '../components/github'

const GEAR_DATA = [
  { label: '愛用', items: ['TypeScript', 'Vue', 'React'] },
  { label: '修行中', items: ['Rust'] },
  { label: '相棒', items: ['Claude', 'Codex'] },
]

const TOC_ROW_CLASS =
  'grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 py-2.5 no-underline text-inherit'

function TocRowContent({
  post,
  episode,
  inverted = false,
}: {
  post: (typeof posts)[number]
  episode: number
  inverted?: boolean
}) {
  return (
    <>
      <span className="epTitle" style={inverted ? { color: 'var(--inverse-ink)' } : undefined}>
        <b lang="ja">第{episode}話</b>
        <span className="epName">{post.title}</span>
      </span>
      <span className="dt" style={inverted ? { color: 'var(--inverse-ink)' } : undefined}>
        {post.date}
      </span>
      {post.description ? (
        <span
          className="epDesc"
          style={
            inverted
              ? { color: 'color-mix(in oklch, var(--inverse-ink) 72%, transparent)' }
              : undefined
          }
        >
          {post.description}
        </span>
      ) : null}
    </>
  )
}

function TocRow({ post, episode }: { post: (typeof posts)[number]; episode: number }) {
  const ink = useInk<HTMLDivElement>()

  return (
    <div ref={ink.host}>
      <Link
        className={`${TOC_ROW_CLASS} u relative isolate focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink`}
        to="/writing/$slug"
        params={{ slug: post.slug }}
      >
        <TocRowContent post={post} episode={episode} />
        <motion.span
          className="pointer-events-none absolute inset-y-1 -inset-x-2 z-10 block"
          aria-hidden="true"
          initial={false}
          animate={{ clipPath: ink.clipPath }}
          transition={ink.transition}
          onAnimationComplete={ink.settle}
        >
          <span className="absolute inset-0 block bg-ink [clip-path:polygon(0_10%,99.2%_0,100%_87%,0.8%_100%)]" />
          <span className={`${TOC_ROW_CLASS} absolute inset-x-2 -inset-y-1 z-[1]`}>
            <TocRowContent post={post} episode={episode} inverted />
          </span>
        </motion.span>
      </Link>
    </div>
  )
}

const HOME_DESCRIPTION =
  'Konv Suu (kovsu), frontend engineer. Maintainer and contributor on Prettier, ant-design-vue, Refined GitHub, Cherry Studio and flint. A personal site drawn as a serialized manga.'

export const Route = createFileRoute('/')({
  component: Home,
  head: () => ({
    meta: [
      { title: `${site.name} — frontend engineer` },
      { name: 'description', content: HOME_DESCRIPTION },
      { property: 'og:title', content: `${site.name} — frontend engineer` },
      { property: 'og:description', content: HOME_DESCRIPTION },
      { property: 'og:url', content: homeUrl },
      { property: 'og:image', content: ogUrl(homeUrl) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:alt', content: `${site.name} — 序章『自己紹介』` },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${ORIGIN}/#website`,
              url: homeUrl,
              name: site.name,
              description: site.description,
              inLanguage: 'en',
              publisher: { '@id': `${ORIGIN}/#person` },
            },
            {
              '@type': 'Person',
              '@id': `${ORIGIN}/#person`,
              name: site.name,
              alternateName: 'kovsu',
              url: homeUrl,
              image: `${ORIGIN}/apple-touch-icon.png`,
              jobTitle: 'Frontend engineer',
              email: 'hi@kovsu.com',
              sameAs: [
                'https://github.com/kovsu',
                'https://x.com/stillalive401',
                'https://www.instagram.com/__y12ou/',
              ],
            },
          ],
        },
      },
    ],
    links: [{ rel: 'canonical', href: homeUrl }],
  }),
})

function Home() {
  const { total, error } = useContributions()

  return (
    <main className="page">
      <div className="col">
        <div className="mgGrid">
          <div className="panel prologue">
            <span className="chapTag" lang="ja">
              序章『自己紹介』
            </span>
            <img
              className="proArt"
              src="/shorin.jpg"
              alt=""
              width={1333}
              height={582}
              draggable={false}
            />
            <p className="narrV" lang="ja">
              神は、細部に宿る。
              <br />
              その細部を整える、
              <br />
              男がいる。
            </p>
            <p className="proCredit" lang="ja">
              長谷川等伯『松林図屏風』16世紀・東京国立博物館蔵
            </p>
          </div>

          <div className="panel mgHero">
            <span className="sfx" data-text="ドン!!" aria-hidden="true" lang="ja">
              ドン!!
            </span>
            <div className="mgHeroTop">
              <img
                src="/stickers/avatar.png?v=4"
                alt=""
                width={540}
                height={537}
                draggable={false}
              />
              <div>
                <p className="heroName">Konv Suu</p>
                <p className="heroRole" lang="ja">
                  主人公
                </p>
                <p className="heroLinks">
                  <a href="https://github.com/kovsu" target="_blank" rel="me noopener noreferrer">
                    GitHub
                  </a>
                  <a
                    href="https://x.com/stillalive401"
                    target="_blank"
                    rel="me noopener noreferrer"
                  >
                    X
                  </a>
                  <a
                    href="https://www.instagram.com/__y12ou/"
                    target="_blank"
                    rel="me noopener noreferrer"
                  >
                    Instagram
                  </a>
                  <a href="mailto:hi@kovsu.com" rel="me">
                    hi@kovsu.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mgRow mgRow-32">
            <div className="gearPanel">
              <p className="panelCap" lang="ja">
                装備一式
              </p>
              <dl className="gearData">
                {GEAR_DATA.map((row) => (
                  <div className="gdRow" key={row.label}>
                    <dt lang="ja">{row.label}</dt>
                    <dd>
                      {row.items.map((name) => (
                        <span className="gdIt" key={name}>
                          {name}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <Link className="mgBattle" to="/open-source">
              <span className="scouter" lang="ja">
                戦闘力 · CONTRIBUTIONS
              </span>
              <span className="power">{total ?? (error ? '???' : '計測中…')}</span>
              {total !== null && total > 900 ? (
                <span className="overBadge">
                  <svg viewBox="0 0 220 68" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M110.0,2.0 L122.2,13.2 L140.4,3.3 L145.7,14.9 L168.4,7.1 L166.3,18.1 L191.6,13.0 L182.3,22.6 L208.2,20.7 L192.5,28.1 L216.9,29.4 L196.0,34.0 L216.9,38.6 L192.5,39.9 L208.2,47.3 L182.3,45.4 L191.6,55.0 L166.3,49.9 L168.4,60.9 L145.7,53.1 L140.4,64.7 L122.2,54.8 L110.0,66.0 L97.8,54.8 L79.6,64.7 L74.3,53.1 L51.6,60.9 L53.7,49.9 L28.4,55.0 L37.7,45.4 L11.8,47.3 L27.5,39.9 L3.1,38.6 L24.0,34.0 L3.1,29.4 L27.5,28.1 L11.8,20.7 L37.7,22.6 L28.4,13.0 L53.7,18.1 L51.6,7.1 L74.3,14.9 L79.6,3.3 L97.8,13.2 Z" />
                  </svg>
                  IT'S OVER 900!!
                </span>
              ) : null}
              <span className="battleGo" lang="ja">
                OPEN SOURCE 編『武者修行』
              </span>
            </Link>
          </div>
        </div>

        <div className="homeScenes">
          <section className="mgToc">
            <div className="tocHead mb-1 flex items-baseline gap-2.5">
              <b lang="ja">目次</b>
              <span>CONTENTS</span>
            </div>
            <div className={TOC_ROW_CLASS}>
              <span className="epTitle epNext" lang="ja">
                <b>第{posts.length + 1}話</b>（連載中…）
              </span>
              <span className="dt">???</span>
            </div>
            <MotionConfig reducedMotion="user">
              {posts.map((post, i) => (
                <TocRow key={post.slug} post={post} episode={posts.length - i} />
              ))}
            </MotionConfig>
          </section>

          {works.length > 0 ? (
            <section className="mgWorks">
              <div className="tocHead mb-1 flex items-baseline gap-2.5">
                <b lang="ja">既刊</b>
                <span>WORKS</span>
              </div>
              <div className="worksList">
                {works.map((work) => (
                  <a
                    key={work.slug}
                    className="workRow"
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <b>{work.title}</b>
                    {work.description ? <span>{work.description}</span> : null}
                  </a>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mgDaily">
            <div className="omakeHead">
              <b lang="ja">おまけ</b>
              <span>BONUS</span>
            </div>
            My favorite anime is Dragon Ball —{' '}
            <a
              className="squ"
              href="https://en.wikipedia.org/wiki/Vegeta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vegeta
            </a>
            , to be exact. K-pop fan since{' '}
            <a
              className="squ"
              href="https://en.wikipedia.org/wiki/BigBang_(South_Korean_band)"
              target="_blank"
              rel="noopener noreferrer"
            >
              BigBang
            </a>
            , rooting for{' '}
            <a
              className="squ"
              href="https://kpop.fandom.com/wiki/Rora_(BABYMONSTER)"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rora
            </a>
            . Always up for a K-drama with{' '}
            <a
              className="squ"
              href="https://en.wikipedia.org/wiki/Han_So-hee"
              target="_blank"
              rel="noopener noreferrer"
            >
              Han So-hee
            </a>
            .
            <p className="tsuzukuLine" lang="ja">
              つづく →
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
