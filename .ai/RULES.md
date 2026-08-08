# Project Rules & Guidelines — PrimeCore

## 1. Code Standards & Next.js Conventions
- **App Router First**: Always use Next.js App Router conventions (`src/app/`).
- **Server Components by Default**: Keep pages and components as Server Components unless client reactivity, hooks, or animation events require `'use client'`.
- **Zero Type Errors**: Code must compile strictly with TypeScript (`npm run build` must pass cleanly with 0 errors).
- **Explicit Imports**: Never infer types implicitly or guess method signatures.

## 2. Design System & Aesthetics
- **Theme Variables**: Use design system tokens (`--color-ink`, `--color-paper`, `--color-cream`, `--color-gold`, `--color-stone`, `--color-hair`) defined in `globals.css`.
- **Dark Mode Parity**: Every component MUST provide adaptive dark mode classes (`dark:bg-ink`, `dark:text-paper`, `dark:border-white/10`) to guarantee high-contrast legibility in both light and dark themes.
- **Micro-Animations**: All primary interactions (buttons, card hover states, menu toggles) must incorporate subtle micro-animations via Framer Motion or smooth CSS transitions.

## 3. SEO & Accessibility Standards
- **Single `<h1>` Per Page**: Every route must contain exactly one semantic `<h1>` tag.
- **Metadata API**: Every page route must export descriptive metadata (title, description, canonical alternates, Open Graph, Twitter cards).
- **Semantic HTML**: Use standard HTML5 elements (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`).
- **Accessibility Attributes**: Interactive elements must include unique `id`, `aria-label`, `aria-expanded`, and focus indicators (`focus-visible`).

## 4. Maintenance Rule
- **Continuous Documentation**: Whenever new features, pages, or architectural decisions are added to the codebase, update the files inside `.ai/` (`PROGRESS.md`, `TASKS.md`, `DECISIONS.md`, `ROADMAP.md`).
