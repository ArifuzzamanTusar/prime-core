# PrimeCore SEO & Production Readiness Checklist

> **How to use this checklist**: Fill out or update any of the information fields below. Once ready, issue a prompt to the AI agent:
> `"Update the website using .ai/SEO_CHECKLIST.md"`

---

## 1. Domain & Analytics Integration
- [ ] **Production Domain URL**: `https://www.primecorebilling.com` (Update if different)
- [ ] **Google Search Console Verification Tag**: `google-site-verification=YOUR_VERIFICATION_CODE_HERE`
- [ ] **Bing Webmaster Verification Tag**: `YOUR_BING_VERIFICATION_CODE_HERE`
- [ ] **Google Analytics 4 (GA4) ID**: `G-XXXXXXXXXX`
- [ ] **Google Tag Manager (GTM) ID**: `GTM-XXXXXXX`

---

## 2. Business Information (Schema.org & Local SEO)
- [ ] **Legal Business Name**: PrimeCore Medical Billing LLC
- [ ] **Street Address**: 100 Park Avenue, 16th Floor
- [ ] **City, State, ZIP**: New York, NY 10017
- [ ] **Country**: United States
- [ ] **Official Telephone**: `(212) 555-0199` (Replace placeholder)
- [ ] **Official Contact Email**: `hello@primecorebilling.com`
- [ ] **Office Operating Hours**: Monday – Friday: 8:00 AM – 6:00 PM EST
- [ ] **Geo Coordinates**: Latitude `40.7506`, Longitude `-73.9786`
- [ ] **Areas Served**: New York State, Nationwide USA

---

## 3. Social Media & Open Graph (OG) Assets
- [ ] **OG Preview Image**: Create and place a `1200x630px` graphic at `public/og-image.png`
- [ ] **Favicon & Apple Touch Icon**: Icons in `public/favicon.ico` and `public/apple-touch-icon.png`
- [ ] **Twitter / X Handle**: `@PrimeCoreBilling` (Update if applicable)
- [ ] **LinkedIn Company URL**: `https://www.linkedin.com/company/primecore-medical-billing`

---

## 4. On-Page Metadata & Target Keywords

### Primary Keywords
- `Medical Billing New York`
- `Revenue Cycle Management NY`
- `AAPC Certified Medical Coding`
- `Denial Management Services`
- `Physician Practice Billing Partner`
- `Clean Claim Rate 95+`

### Homepage (`/`)
- [x] **Title**: `PrimeCore Medical Billing — Revenue Cycle Management Partner`
- [x] **Description**: `PrimeCore Medical Billing is a New York-based revenue cycle management partner delivering 95%+ clean claim rates, 28 average days in A/R, and transparent, measurable collections growth.`

### Services Page (`/services`)
- [x] **Title**: `Full-Service Revenue Cycle Management Services | PrimeCore`
- [x] **Description**: `Explore PrimeCore Medical Billing services including AAPC certified coding, claims scrubbing, denial management, ERA payment posting, patient billing, and financial analytics.`

### Results & Performance Page (`/results`)
- [x] **Title**: `Performance Results & Trailing 90-Day Ledger | PrimeCore`
- [x] **Description**: `Review PrimeCore Medical Billing proven track record: 96.8% clean claim rate, 28 average days in A/R, and 98.2% net collection rate across New York medical practices.`

### About Page (`/about`)
- [x] **Title**: `About Us & Medical Billing Approach | PrimeCore`
- [x] **Description**: `Learn about PrimeCore Medical Billing, our New York headquarters, team of AAPC certified coders, strict HIPAA compliance posture, and commitment to practice cash flow.`

### Contact Page (`/contact`)
- [x] **Title**: `Contact Us & Free Revenue Analysis | PrimeCore`
- [x] **Description**: `Request a free 90-day claims analysis from senior PrimeCore medical billing auditors. Discover uncollected practice revenue with zero obligation.`

---

## 5. Technical SEO & Accessibility Checklist
- [x] **Dynamic Sitemap**: Configured at `src/app/sitemap.ts` (`/sitemap.xml`)
- [x] **Robots Directives**: Configured at `src/app/robots.ts` (`/robots.txt`)
- [x] **Web App Manifest**: Configured at `src/app/manifest.ts` (`/manifest.webmanifest`)
- [x] **Schema.org Microdata**: Injected via `src/components/JsonLd.tsx`
- [x] **Skip to Main Content Link**: Accessible keyboard navigation link added to root layout
- [x] **Single `<h1>` Tag per Page**: Verified across all 8 route pages
- [x] **Image & Icon Accessibility**: `alt` text and `aria-label` attributes on interactive icons
- [x] **Mobile Responsiveness**: Verified across mobile, tablet, and desktop viewports
- [x] **Dark / Light Mode Contrast**: WCAG 2.1 AA contrast ratio compliant in both themes
