# CTekk Solutions — Corporate Website

Marketing and corporate site for **C.Tekk Solutions Inc (CSOL)** — a Dallas-based technology consulting firm (AI talent, cloud consulting, staffing, offshore teams, and AI education platforms). Live at [ctekksolutions.net](https://www.ctekksolutions.net).

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Inter

## Getting Started

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:3000
npm run build     # production build
npm start         # serve the production build
npm run lint      # run ESLint
```

## Project Structure

```
src/
├── app/                      # App Router pages (each route has page.tsx + layout.tsx for SEO)
│   ├── layout.tsx            # Root layout: metadata, OpenGraph, schema.org JSON-LD
│   ├── globals.css           # Global styles + design tokens
│   ├── page.tsx              # Home
│   ├── services/             # Services
│   ├── platforms/            # Platform ecosystem
│   ├── education/            # AI education
│   ├── jobs/  ·  apply/      # Careers + application form
│   ├── insights/             # Blog index + 6 articles
│   ├── about/  ·  contact/   # About + contact form
│   ├── investors/            # Investors
│   ├── privacy/ terms/ cookies/ accessibility/   # Legal
│   └── not-found.tsx         # 404
├── components/               # Header, Footer, SectionHeading, ServiceCard,
│                             # PlatformCard, TestimonialCard, CTASection, AnimatedCounter
public/                       # logo.svg, favicon.svg, og-image.png, article-*.svg,
                              # map-dallas.svg, robots.txt, Google verification
blog-content/                # Marketing drafts (blog + Medium versions)
```

## Brand

- Primary green: `#10A37F` (gradient to `#34D399` / `#059669`)
- Text: `#111111` on light, `#ECECEC` on dark
- Dark background: `#0A0F1C`

## Deployment

See [DEPLOY.md](./DEPLOY.md) for GitHub + Vercel steps, custom domain, and environment variables.

## Contact

C.Tekk Solutions Inc — 14800 Quorum Drive, Suite 285, Dallas, TX 75254 · info@ctekksolutions.net

© 2010–2026 C.Tekk Solutions Inc. All rights reserved.
