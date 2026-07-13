import { blog } from '@/.velite'

/* Drafts stay previewable in development and disappear from production:
   list, static params, and OG routes all read from this filtered view. */
export const posts = blog.filter(
  (post) => process.env.NODE_ENV !== 'production' || !post.draft,
)
