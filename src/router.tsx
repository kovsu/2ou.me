import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultNotFoundComponent: () => (
      <main className="page">
        <div className="col notFound">
          <p className="aMeta">404</p>
          <p>This page isn't written yet. The emptiness is accurate.</p>
          <a className="aBack" href="/">
            ← Home
          </a>
        </div>
      </main>
    ),
  })
}
