# Project Roadmap — PrimeCore

## Phase 1: Core Web Application & Design System (Completed)
- [x] Initial conversion from static HTML to Next.js App Router with TypeScript.
- [x] Integration of Tailwind CSS v4 design tokens (`ink`, `paper`, `cream`, `gold`, `stone`, `hair`).
- [x] Build out all core pages (`/`, `/services`, `/results`, `/about`, `/contact`, `/privacy`, `/hipaa`, `/terms`).
- [x] Implementation of dynamic SEO metadata, `sitemap.ts`, `robots.ts`, and `manifest.ts`.

## Phase 2: Animations, Dark Mode, & Responsiveness (Completed)
- [x] Framer Motion integration for smooth page transitions (`PageTransition.tsx`).
- [x] On-scroll blur reveal effect (`ScrollReveal.tsx`) and word-stagger text animations (`TextAnimate.tsx`).
- [x] Dark/Light mode theme switcher (`ThemeToggle.tsx` + `next-themes` + Tailwind `@custom-variant dark`).
- [x] Staggered fall animation for mobile navigation drawer.
- [x] High-contrast legibility audit across light and dark themes on all screen breakpoints.

## Phase 3: Interactive Tools & Backend Integrations (Planned)
- [ ] Connect `ContactForm` to real CRM / email notification API route (`/api/contact`).
- [ ] Direct calendar scheduling widget integration (Calendly / SavvyCal embed).
- [ ] Dynamic practice ledger PDF export tool for custom audit reports.
- [ ] Client portal login access link integration.
