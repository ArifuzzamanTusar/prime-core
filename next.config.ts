import type { NextConfig } from 'next'

const nextConfig: NextConfig = {}

// Velite has no Turbopack plugin. Next calls this function and waits for it,
// including during `next dev`, so the content build finishes before pages
// compile and the watcher stays in the dev process.
// https://velite.js.org/guide/with-nextjs
//
// `npm run build` generates content first and sets VELITE_STARTED so this
// does not build twice. A direct `next build` still builds content here.
export default async function config(phase: string): Promise<NextConfig> {
  const isDev = phase === 'phase-development-server'
  const isBuild = phase === 'phase-production-build'
  if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
    process.env.VELITE_STARTED = '1'
    const { build } = await import('velite')
    await build({ watch: isDev, clean: !isDev })
  }
  return nextConfig
}
