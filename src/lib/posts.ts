import { posts, type Post } from '#velite'
import { siteConfig } from '@/config'

export type { Post }

export function absolutePostImage(src: string) {
  if (/^(https?:)?\/\//i.test(src) || /^[a-z][a-z\d+.-]*:/i.test(src)) return src
  return `${siteConfig.url}${src.startsWith('/') ? src : `/${src}`}`
}

/** Calendar date from a Velite ISO timestamp, without shifting the day. */
export function formatPostDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

/**
 * Notes from `content/blog`, newest first.
 * Drafts stay available during `next dev` and drop out in production.
 * `/resources` reads only this collection.
 */
export function getPosts(): Post[] {
  return posts
    .filter((post) => process.env.NODE_ENV !== 'production' || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

/** Draft status, then the category from frontmatter. Empty when neither is set. */
export function postKicker(post: Post) {
  return [post.draft ? 'Draft' : undefined, post.category].filter(Boolean).join(' · ')
}

/** One published note by slug. Drafts are hidden in production. */
export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug)
}
