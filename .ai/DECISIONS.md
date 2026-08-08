# Architectural & Design Decisions (ADR) — PrimeCore

## Decision 1: Next.js App Router Over Pages Router
- **Date**: August 2026
- **Status**: Accepted
- **Context**: The project required optimal SEO, server-rendered components, dynamic sitemaps/robots/manifest metadata generators, and fast initial page loads.
- **Decision**: Adopt Next.js App Router (`src/app/`).
- **Consequences**: Better layout composition, zero-bundle-size server components, and simplified static site generation (SSG).

## Decision 2: Tailwind CSS v4 With Custom Variant Theme Switching
- **Date**: August 2026
- **Status**: Accepted
- **Context**: Tailwind v4 introduces `@theme` and `@custom-variant`.
- **Decision**: Use `@theme` for base brand tokens (`ink`, `paper`, `cream`, `gold`, `stone`, `hair`) and `@custom-variant dark (&:where(.dark, .dark *));` in `globals.css` combined with `next-themes`.
- **Consequences**: Provides 100% reliable dark mode utility classes (`dark:bg-ink`, `dark:text-paper`) across all components without flash of unstyled content.

## Decision 3: Framer Motion for Transitions & On-Scroll Blur Reveals
- **Date**: August 2026
- **Status**: Accepted
- **Context**: The user requested smooth page transitions, text animations, and blur reveal effects on scroll.
- **Decision**: Installed `framer-motion` and encapsulated logic into modular helper components (`PageTransition.tsx`, `ScrollReveal.tsx`, `TextAnimate.tsx`).
- **Consequences**: Clean separation of animation logic, reusable across all presentational sections.

## Decision 4: Adaptive Light & Dark Contact Form
- **Date**: August 2026
- **Status**: Accepted
- **Context**: The contact form is rendered on both dark background cards (homepage `#contact`) and light section pages (`/contact`).
- **Decision**: Refactored `ContactForm.tsx` to use adaptive utility classes (`text-ink dark:text-white`, `border-stone/30 dark:border-white/25`, `bg-paper dark:bg-ink`).
- **Consequences**: Eliminates invisible white-on-white text bugs across all page layouts.
