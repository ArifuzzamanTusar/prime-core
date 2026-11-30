import { join } from 'node:path'
import { defineCollection, defineConfig, s } from 'velite'

const publicRoot = join(process.cwd(), 'public')
const localImage = s.image({ absoluteRoot: publicRoot })

/**
 * `image` accepts any of:
 * - a URL, such as https://cdn.example.com/cover.jpg
 * - a public path, such as /images/cover.jpg (file lives in public/)
 * - a path next to the markdown, such as ./cover.jpg
 */
const featuredImage = s
  .string()
  .optional()
  .transform(async (value, ctx) => {
    const trimmed = value?.trim()
    if (!trimmed) return undefined
    if (/^(https?:)?\/\//i.test(trimmed) || /^[a-z][a-z\d+.-]*:/i.test(trimmed)) {
      return { src: trimmed }
    }

    const meta = (ctx as { meta?: unknown }).meta
    const parsed = await localImage.safeParseAsync(trimmed, { meta } as never)
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? `Invalid image: ${trimmed}`
      ctx.addIssue({ code: 'custom', message })
      return undefined
    }

    return {
      src: parsed.data.src,
      width: parsed.data.width,
      height: parsed.data.height,
    }
  })

/**
 * Notes live in `content/blog` as Markdown or MDX.
 * `s.mdx()` compiles both. A Markdown file does not need MDX syntax.
 * The filename is the URL slug unless frontmatter sets `slug`.
 *
 * To add a collection, call `defineCollection` and register it on
 * `collections` below. A services collection would use a `services` folder
 * under `content` and the same kind of schema. Velite then exports that
 * name from `#velite`.
 */
const posts = defineCollection({
  name: 'Post',
  pattern: 'blog/**/*.{md,mdx}',
  schema: s
    .object({
      title: s.string().max(120),
      description: s.string().min(1).max(300),
      date: s.isodate(),
      draft: s.boolean().default(false),
      // Label on the resources card and the note page. Set it in frontmatter.
      category: s.string().min(1).max(40),
      // Document title segment. The layout appends " | PrimeCore Medical Billing".
      metaTitle: s.string().min(22).max(32).optional(),
      image: featuredImage,
      faqs: s
        .array(
          s.object({
            question: s.string().min(1),
            answer: s.string().min(1),
          }),
        )
        .optional(),
      slug: s.slug('post').optional(),
      path: s.path(),
      // Compiled MDX function body. Render it with `<MDXContent code={post.code} />`.
      code: s.mdx(),
    })
    .transform((data) => {
      const fromFile = data.path.split('/').pop() || data.path
      const slug = data.slug ?? fromFile
      return { ...data, slug, permalink: `/resources/${slug}` }
    }),
})

export default defineConfig({
  root: 'content',
  // A schema failure fails the build instead of publishing a partial collection.
  strict: true,
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    clean: true,
  },
  collections: { posts },
})
