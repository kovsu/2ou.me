import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { NotFound } from './components/not-found'

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    // 'fuzzy' renders the closest matching parent, so /open-source/extra would
    // serve the whole Open Source page (and its <head>) under a 404 status.
    notFoundMode: 'root',
    defaultNotFoundComponent: NotFound,
  })
}
