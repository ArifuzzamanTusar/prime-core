import type { ComponentProps, ComponentType } from 'react'
import * as runtime from 'react/jsx-runtime'

type MDXComponents = Record<string, ComponentType<Record<string, unknown>>>

/**
 * Velite compiles Markdown and MDX to a function body. This runs that
 * function on the server. Pass extra components when a note uses them:
 *
 *   <MDXContent code={post.code} components={{ Callout }} />
 */
const sharedComponents = {
  h2: (props: ComponentProps<'h2'>) => (
    <h2 className="mt-12 scroll-mt-28 font-serif text-2xl font-semibold text-ink dark:text-paper" {...props} />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3
      className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-golddark dark:text-goldlight"
      {...props}
    />
  ),
  p: (props: ComponentProps<'p'>) => (
    <p className="mt-4 text-base leading-relaxed text-ink/80 dark:text-paper/80" {...props} />
  ),
  a: (props: ComponentProps<'a'>) => (
    <a className="text-golddark underline underline-offset-2 dark:text-goldlight" {...props} />
  ),
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/80 dark:text-paper/80" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/80 dark:text-paper/80" {...props} />
  ),
  li: (props: ComponentProps<'li'>) => <li className="leading-relaxed" {...props} />,
  table: (props: ComponentProps<'table'>) => (
    <div className="mt-4 overflow-hidden rounded-md border hairline bg-paper shadow-sm dark:bg-white/[0.03]">
      <table className="w-full text-left border-collapse text-sm" {...props} />
    </div>
  ),
  thead: (props: ComponentProps<'thead'>) => (
    <thead className="border-b border-gold/40 bg-ink font-mono text-xs uppercase tracking-wider text-white dark:border-white/15 dark:bg-white/10 dark:text-goldlight [&_th]:text-white dark:[&_th]:text-goldlight" {...props} />
  ),
  tbody: (props: ComponentProps<'tbody'>) => (
    <tbody className="[&>tr:nth-child(even)]:bg-cream dark:[&>tr:nth-child(even)]:bg-white/[0.04]" {...props} />
  ),
  tr: (props: ComponentProps<'tr'>) => <tr className="border-t hairline" {...props} />,
  th: (props: ComponentProps<'th'>) => (
    <th className="p-4 align-top font-semibold text-ink dark:text-paper" {...props} />
  ),
  td: (props: ComponentProps<'td'>) => (
    <td className="p-4 align-top text-ink/80 dark:text-paper/80" {...props} />
  ),
}

function compileMdx(code: string) {
  // Velite's compiled body expects the JSX runtime as its first argument.
  const run = new Function(code) as (jsxRuntime: typeof runtime) => {
    default: ComponentType<{ components?: MDXComponents }>
  }
  return run(runtime).default
}

export function MDXContent({
  code,
  components,
}: {
  code: string
  components?: MDXComponents
}) {
  const Component = compileMdx(code)
  return <Component components={{ ...sharedComponents, ...components }} />
}
