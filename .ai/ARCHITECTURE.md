# Technical Architecture — PrimeCore Medical Billing

## Technology Stack
- **Framework**: Next.js 16 (App Router) with React 19 and TypeScript.
- **Styling**: Tailwind CSS v4 with custom theme tokens (`@theme`) and custom variants (`@custom-variant dark`).
- **Animation & Transitions**: Framer Motion 12 (`framer-motion`) for page transitions, on-scroll blur reveals (`ScrollReveal`), word-by-word text reveals (`TextAnimate`), and animated mobile drawer navigation.
- **Theme Management**: `next-themes` with `ThemeProvider` for seamless dark/light mode toggle.
- **Icons**: `lucide-react` for crisp SVG iconography.
- **Fonts**: `next/font/google` (`Fraunces` serif, `Inter` sans-serif, `IBM Plex Mono` monospace).

## Directory Structure
```
prime-core/
├── .ai/                       # AI context, specs, & project architecture state
├── public/                    # Static assets & web manifest graphics
├── src/
│   ├── app/                   # Next.js App Router routes & SEO files
│   │   ├── layout.tsx         # Root layout with fonts, metadata, & providers
│   │   ├── page.tsx           # Home page
│   │   ├── services/          # Services detail page
│   │   ├── results/           # Performance results & ledger page
│   │   ├── about/             # About & approach page
│   │   ├── contact/           # Contact & free revenue analysis page
│   │   ├── privacy/           # Privacy policy
│   │   ├── hipaa/             # HIPAA compliance notice
│   │   ├── terms/             # Terms of service
│   │   ├── sitemap.ts         # Dynamic XML sitemap generator
│   │   ├── robots.ts          # Dynamic robots.txt generator
│   │   └── manifest.ts        # Web App Manifest generator
│   ├── components/            # UI components
│   │   ├── Header.tsx         # Sticky header, responsive nav, mobile menu
│   │   ├── Footer.tsx         # Global footer with location & links
│   │   ├── ThemeProvider.tsx  # Next-themes provider wrapper
│   │   ├── ThemeToggle.tsx    # Sun/Moon animated theme toggle
│   │   ├── PageTransition.tsx # Framer Motion route exit/entrance animations
│   │   ├── ScrollReveal.tsx   # On-scroll blur reveal wrapper
│   │   ├── TextAnimate.tsx    # Staggered word animation component
│   │   ├── LiveLedger.tsx     # Animated composite performance ledger widget
│   │   ├── RevenueCalculator.tsx # Interactive practice recovery calculator
│   │   ├── ContactForm.tsx    # Adaptive audit request form
│   │   ├── Testimonials.tsx   # Physician & practice quotes with social proof
│   │   └── JsonLd.tsx         # Schema.org ProfessionalService structured data
│   └── app/globals.css        # Tailwind CSS v4 tokens, base layers, & utility classes
└── package.json
```

## Data & State Flow
1. **Theme State**: Handled via `next-themes` Provider persisting theme state to `localStorage` and attaching `.dark` class to `<html>`.
2. **Component Architecture**: Server Components by default for optimal SSR/SEO, with interactive components isolated via `'use client'` (`Header`, `ThemeToggle`, `LiveLedger`, `RevenueCalculator`, `ContactForm`, `PageTransition`, `ScrollReveal`, `TextAnimate`).
3. **SEO & Microdata**: Metadata API exported from layout and page files; Schema.org JSON-LD structured microdata injected into head for Google rich snippet search results.
