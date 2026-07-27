import { createFileRoute, Link } from '@tanstack/react-router'
import { posts, projects } from '../lib/content'
import { ChalkArrow, ChalkCircle, ChalkUnderline } from '../components/chalk'
import { InlineSticker } from '../components/stickers/inline'
import { VegetaSticker } from '../components/stickers/vegeta'
import { BigbangSticker } from '../components/stickers/bigbang'
import { HansoheeSticker } from '../components/stickers/hansohee'
import { RoraSticker } from '../components/stickers/rora'

const ORG_STICKER: Record<string, string> = {
  flint: 'flint',
  'ant-design-vue': 'antdv',
  'refined-github': 'rg',
  'cherry-studio': 'cherry',
  prettier: 'prettier',
}

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main className="page">
      <div className="col">
        <div className="bioWrap">
          <div className="bio">
            <p className="name">Konv Suu</p>
            <p>
              Contributing to the formatters, linters and component libraries that developers live
              in. <ChalkCircle color="g">Slowing down</ChalkCircle>, on purpose.
            </p>
            <p>
              <span className="dim">Stack:</span>{' '}
              <span className="nb">
                TypeScript
                <InlineSticker name="ts" tilt={-6} />
              </span>{' '}
              /{' '}
              <span className="nb">
                Vue
                <InlineSticker name="vue" tilt={5} />
              </span>{' '}
              /{' '}
              <span className="nb">
                React
                <InlineSticker name="react" tilt={-5} />
              </span>{' '}
              /{' '}
              <span className="nb rustSlot">
                Rust
                <InlineSticker name="rust" tilt={4} />
                <ChalkArrow color="g" label="learning" />
              </span>
            </p>
            <p className="tight">
              <span className="dim">Pairing with:</span>{' '}
              <span className="nb">
                Claude
                <InlineSticker name="claude" tilt={-5} />
              </span>{' '}
              /{' '}
              <span className="nb">
                Codex
                <InlineSticker name="codex" tilt={6} />
              </span>
            </p>
            <p className="tight">
              <span className="dim">Member of:</span>{' '}
              {projects
                .filter((project) => project.type === 'member')
                .map((project, i, arr) => (
                  <span key={project.slug}>
                    <span className="nb">
                      <ChalkUnderline color={(['b', 'g', 'p'] as const)[i % 3]} show="inview">
                        <a
                          className="u"
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.title}
                        </a>
                      </ChalkUnderline>
                      <InlineSticker
                        name={ORG_STICKER[project.slug] ?? project.slug}
                        tilt={i % 2 ? 5 : -5}
                      />
                    </span>
                    {i < arr.length - 1 ? ' / ' : ''}
                  </span>
                ))}
            </p>
            <p className="tight">
              <span className="dim">Outside collaborator:</span>{' '}
              {projects
                .filter((project) => project.type === 'outside-collaborator')
                .map((project, i, arr) => (
                  <span key={project.slug}>
                    <span className="nb">
                      <ChalkUnderline color={(['g', 'w'] as const)[i % 2]} show="inview">
                        <a
                          className="u"
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.title}
                        </a>
                      </ChalkUnderline>
                      <InlineSticker
                        name={ORG_STICKER[project.slug] ?? project.slug}
                        tilt={i % 2 ? -6 : 4}
                      />
                    </span>
                    {i < arr.length - 1 ? ' / ' : ''}
                  </span>
                ))}
            </p>
          </div>
        </div>

        <p className="label">Writing</p>
        <div className="list">
          {posts.map((post, i) => (
            <div key={post.slug} className="row">
              <span className="t">
                <ChalkUnderline color={(['g', 'b', 'p', 'w'] as const)[i % 4]} show="hover">
                  <Link className="u" to="/writing/$slug" params={{ slug: post.slug }}>
                    {post.title}
                  </Link>
                </ChalkUnderline>
              </span>
              <span className="dt">{post.date.slice(5)}</span>
            </div>
          ))}
        </div>

        <p className="label">Projects</p>
        <div className="plist">
          {projects.filter((project) => project.type === 'personal').length === 0 ? (
            <p className="empty">none yet</p>
          ) : (
            projects
              .filter((project) => project.type === 'personal')
              .map((project, i) => (
                <div key={project.slug} className="row prow">
                  <span className="t">
                    <ChalkUnderline color={(['g', 'b', 'p', 'w'] as const)[i % 4]} show="hover">
                      <a
                        className="u"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                      </a>
                    </ChalkUnderline>
                  </span>
                  {project.description ? (
                    <span className="pdesc">{project.description}</span>
                  ) : null}
                </div>
              ))
          )}
        </div>

        <section className="bio beyond">
          <p className="label">Beyond code</p>
          <p>
            My favorite anime is Dragon Ball —{' '}
            <ChalkUnderline color="g" show="inview">
              <a
                className="u"
                href="https://en.wikipedia.org/wiki/Vegeta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vegeta
              </a>
            </ChalkUnderline>
            , to be exact. K-pop fan since{' '}
            <ChalkUnderline color="b" show="inview">
              <a
                className="u"
                href="https://en.wikipedia.org/wiki/BigBang_(South_Korean_band)"
                target="_blank"
                rel="noopener noreferrer"
              >
                BigBang
              </a>
            </ChalkUnderline>
            , currently rooting for{' '}
            <ChalkUnderline color="p" show="inview">
              <a
                className="u"
                href="https://kpop.fandom.com/wiki/Rora_(BABYMONSTER)"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rora
              </a>
            </ChalkUnderline>{' '}
            of BABYMONSTER. And always up for a K-drama, especially anything with{' '}
            <ChalkUnderline color="w" show="inview">
              <a
                className="u"
                href="https://en.wikipedia.org/wiki/Han_So-hee"
                target="_blank"
                rel="noopener noreferrer"
              >
                Han So-hee
              </a>
            </ChalkUnderline>
            .
          </p>
          <div className="stickerline" aria-hidden="true">
            <VegetaSticker i={0} />
            <BigbangSticker i={1} />
            <HansoheeSticker i={2} />
            <RoraSticker i={3} />
          </div>
        </section>

        <footer className="foot">
          <div className="links">
            <a href="https://github.com/kovsu" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://x.com/stillalive401" target="_blank" rel="noopener noreferrer">
              X
            </a>
            <a href="https://www.instagram.com/__y12ou/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="mailto:hi@kovsu.com">hi@kovsu.com</a>
          </div>
        </footer>
      </div>
    </main>
  )
}
