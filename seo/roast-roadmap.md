# SEO Roast Roadmap: primecoremb.com (2026-11-30)

Verdict: The repo no longer hides page copy or menu links behind opacity 0. The live site is still the older build.

| # | Tier | Issue | Revenue impact | Fix | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | FATAL | Homepage H1 and scroll sections shipped with inline opacity 0 | A non-JS fetch had a blank headline | First HTML renders those blocks at full opacity | agent | shipped |
| 2 | REVENUE | Live homepage still says 95%+ and publishes a 4.9 rating from 48 reviews | Answer engines can quote numbers this repo no longer uses | Deploy this tree. Local HTML has 96.8% and no rating | founder | waiting on deploy |
| 3 | REVENUE | `metrics.cleanClaimRate` was the string 95%+ | A later page could republish the wrong rate | The field now reads the book composite | agent | shipped |
| 4 | REVENUE | Closed menus used inline opacity 0 | The same links were harder to treat as real navigation | Closed panels use `hidden`. The anchors stay in the HTML | agent | shipped |
| 5 | COMPOUNDING | Clean editorial links are not measured against competitors | Money terms stay hard to move without a known link gap | Needs an Ahrefs export or API key before a link plan is real | founder | blocked |

## Fluff (checked, not rewritten)

- Legal titles are already in range: Privacy Policy 42, Terms of Service 44, HIPAA Compliance Notice 51, including the site name.
- There are no content images in the page components. The homepage social image already has alt text.
