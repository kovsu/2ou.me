import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { projects } from '../lib/content'
import site from '../lib/site.json'
import { useInk } from '../lib/use-ink'
import { ogUrl, openSourceUrl } from '../lib/urls'
import {
  GITHUB_PROFILE_URL,
  Heatmap,
  HeatmapSkeleton,
  PR_SEARCH_URL,
  type PrItem,
  StateBadge,
  useContributions,
  usePullRequests,
} from '../components/github'

const GROUPS = [
  { type: 'member', ja: '所属', en: 'MEMBER' },
  { type: 'outside-collaborator', ja: '出稽古', en: 'OUTSIDE COLLABORATOR' },
] as const

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink'

const description =
  'OPEN SOURCE 編『武者修行』. A year of training across Prettier, Cherry Studio, flint, Ant Design Vue and Refined GitHub — 修行録, training grounds and the latest pull requests. 連載中。'

export const Route = createFileRoute('/open-source')({
  component: OpenSource,
  head: () => {
    const url = openSourceUrl
    return {
      links: [{ rel: 'canonical', href: url }],
      meta: [
        { title: `OPEN SOURCE 編『武者修行』 · ${site.name}` },
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:title', content: 'OPEN SOURCE 編『武者修行』' },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:image', content: ogUrl(url) },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:type', content: 'image/png' },
        {
          property: 'og:image:alt',
          content: 'OPEN SOURCE 編『武者修行』 — 巻末修行録',
        },
        { property: 'og:locale', content: 'en_US' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    }
  },
})

function SceneLabel({ ja, en }: { ja: string; en: string }) {
  return (
    <p className="osLabel">
      <b lang="ja">{ja}</b>
      <span>{en}</span>
    </p>
  )
}

function GitHubMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  )
}

function GlobeMark() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function ProjectRow({ project }: { project: (typeof projects)[number] }) {
  const hasSite = Boolean(project.link) && project.link !== project.github

  return (
    <div className="projRow relative py-3 pr-16">
      <span className="projName">{project.title}</span>
      <span className="projDesc">{project.description}</span>
      <span className="projIcons">
        {project.github ? (
          <a
            className={FOCUS_RING}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
          >
            <GitHubMark />
          </a>
        ) : null}
        {hasSite ? (
          <a
            className={FOCUS_RING}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} website`}
          >
            <GlobeMark />
          </a>
        ) : null}
      </span>
    </div>
  )
}

const PR_ROW_CLASS =
  'grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-3 max-[620px]:gap-y-1.5'

function PullRequestRowContent({ item }: { item: PrItem }) {
  return (
    <>
      <span className="prTitle max-[620px]:col-span-2">{item.title}</span>
      <span className="self-center max-[620px]:col-start-2 max-[620px]:row-start-2 max-[620px]:justify-self-end">
        <StateBadge state={item.state} />
      </span>
      <span className="prMeta col-start-1 row-start-2 self-center">
        {item.repo.split('/')[1] ?? item.repo} #{item.number} · {item.date}
      </span>
    </>
  )
}

function PullRequestRow({ item }: { item: PrItem }) {
  const ink = useInk<HTMLDivElement>()

  return (
    <div className="prLine" ref={ink.host}>
      <a
        className={`prRowLink ${PR_ROW_CLASS} relative isolate text-inherit no-underline ${FOCUS_RING}`}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <PullRequestRowContent item={item} />
        <motion.span
          className="pointer-events-none absolute inset-y-0 -inset-x-2 z-10 block"
          aria-hidden="true"
          initial={false}
          animate={{ clipPath: ink.clipPath }}
          transition={ink.transition}
          onAnimationComplete={ink.settle}
        >
          <span className="absolute inset-0 block bg-ink" />
          <span className={`${PR_ROW_CLASS} prRowInv absolute inset-y-0 inset-x-2 z-[1]`}>
            <PullRequestRowContent item={item} />
          </span>
        </motion.span>
      </a>
    </div>
  )
}

function FeaturedPullRequest({ item }: { item: PrItem }) {
  return (
    <a
      className={`panel osPeak ${FOCUS_RING}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <p className="osLabel osLabelInv">
        <b lang="ja">最新の一手</b>
        <span>LATEST PR</span>
      </p>
      <p className="peakTitle">{item.title}</p>
      <p className="peakMeta">
        <span>
          {item.repo} #{item.number} · {item.date}
        </span>
        <StateBadge state={item.state} />
      </p>
    </a>
  )
}

function TrainingRecord() {
  const { days, total, error, retry } = useContributions()

  return (
    <section className="panel osHero">
      <span className="chapTag" lang="ja">
        OPEN SOURCE 編
      </span>
      <h1 className="sr-only" lang="ja">
        武者修行
      </h1>
      <SceneLabel ja="修行録" en="TRAINING RECORD" />
      {days ? (
        days.length > 0 ? (
          <>
            <Heatmap days={days} />
            <p className="osRange">Last year · {total} contributions</p>
          </>
        ) : (
          <p className="ghFail">
            記録なし。No contribution data for this year —{' '}
            <a className="squ" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              GitHub →
            </a>
          </p>
        )
      ) : error ? (
        <>
          <p className="ghFail">記録が取れません。GitHub is unreachable right now.</p>
          <p className="osRetry">
            <button type="button" className={`squ osRetryBtn ${FOCUS_RING}`} onClick={retry}>
              <span lang="ja">再計測</span> RETRY
            </button>
            <a className="squ" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              GitHub →
            </a>
          </p>
        </>
      ) : (
        <>
          <HeatmapSkeleton />
          <p className="osRange">計測中…</p>
        </>
      )}
    </section>
  )
}

function TrainingGrounds() {
  return (
    <section className="osScene">
      <SceneLabel ja="修行場" en="TRAINING GROUNDS" />
      <div className="panel osGrounds">
        <div className="osGroundsGrid">
          {GROUPS.map((group) => {
            const rows = projects.filter((project) => project.type === group.type)
            return (
              <div className="osGroup" key={group.type}>
                <SceneLabel ja={group.ja} en={group.en} />
                <div>
                  {rows.map((project) => (
                    <ProjectRow key={project.slug} project={project} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function BattleRecord() {
  const { items, loading, error } = usePullRequests()
  const featured = items?.[0] ?? null
  const rest = items?.slice(1, 6) ?? []

  return (
    <>
      {featured ? (
        <FeaturedPullRequest item={featured} />
      ) : loading ? (
        <div className="panel osPeakLoading" aria-hidden="true">
          <span className="skel h-2.5 w-24" />
          <span className="skel mt-3.5 h-[22px] w-3/5" />
          <span className="skel mt-3.5 h-[11px] w-52" />
        </div>
      ) : null}

      <section className="osScene">
        <SceneLabel ja="戦歴" en="RECENT PULL REQUESTS" />
        {error ? (
          <p className="ghFail">戦歴が取れません。GitHub is unreachable right now.</p>
        ) : loading ? (
          <div aria-hidden="true">
            {[0, 1, 2, 3, 4].map((row) => (
              <div
                className="prLine grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 py-3"
                key={row}
              >
                <span className="skel h-[14px] w-[min(420px,72%)]" />
                <span className="skel h-[18px] w-[118px]" />
                <span className="skel col-start-1 h-[11px] w-44" />
              </div>
            ))}
          </div>
        ) : items && items.length === 0 ? (
          <p className="ghFail">Quiet on GitHub lately.</p>
        ) : (
          <div>
            {rest.map((item) => (
              <PullRequestRow key={item.id} item={item} />
            ))}
          </div>
        )}
        <p className="osClose">
          <span lang="ja">つづく</span>
          <a
            className={`squ ${FOCUS_RING}`}
            href={PR_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            lang="ja"
          >
            全記録を見る →
          </a>
        </p>
      </section>
    </>
  )
}

function OpenSource() {
  return (
    <main className="page">
      <div className="col">
        <div className="osScenes">
          <TrainingRecord />
          <TrainingGrounds />
          <BattleRecord />
        </div>
        <footer className="mgPageFoot">
          <Link to="/" lang="ja">
            ← 目次
          </Link>
        </footer>
      </div>
    </main>
  )
}
