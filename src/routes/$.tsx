import { createFileRoute, notFound } from '@tanstack/react-router'
import { NotFound, notFoundMeta } from '../components/not-found'

/**
 * Owns every path no other route claims — `/nope`, `/open-source/extra`,
 * `/writing/<slug>/extra`. Matching here (rather than falling through to fuzzy
 * not-found handling) is what lets the Not Found title, description and
 * `noindex` be emitted during SSR instead of patched in on the client.
 * The loader still throws so the response keeps its 404 status.
 */
export const Route = createFileRoute('/$')({
  head: ({ params }) => ({ meta: notFoundMeta(params._splat) }),
  loader: () => {
    throw notFound()
  },
  component: NotFound,
  notFoundComponent: NotFound,
})
