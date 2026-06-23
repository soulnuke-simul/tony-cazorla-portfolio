# Data engineering portfolio

A responsive portfolio for a data engineer and analytics professional. It uses the Next.js App Router, Server Components by default, local MDX articles, typed content, accessible form validation, a deterministic system font stack, and a lightweight animated particle-wave prototype.

## Requirements

- Node.js 24 LTS
- pnpm 11.8.0

## Commands

```bash
pnpm install
pnpm dev
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

## Personalization

Replace the clearly marked sample content before publishing:

- `src/data/profile.ts`: email, social URLs, availability, metrics, and resume path
- `src/data/experience.ts`: employers, dates, and verified responsibilities
- `src/data/projects.ts`: verified project outcomes and optional links
- `public/resume-placeholder.txt`: replace with an approved PDF resume
- About-page portrait placeholder: replace with an approved optimized portrait

The contact delivery abstraction is in `src/lib/contact/delivery.ts`. It intentionally reports that delivery is unavailable until a provider is connected; it never claims to send production messages without an integration.

## Deployment

The project is ready for Vercel's zero-configuration Next.js deployment. Vercel supplies the production URL used for metadata, sitemap, and robots. A custom `NEXT_PUBLIC_SITE_URL` remains optional.
