# Codex prompt sequence

Run these prompts in order. Stay in the same Codex session when possible so the agent preserves context.

## Prompt 1 — Analyze and plan only

```text
Read AGENTS.md and DESIGN.md completely. Analyze the two attached reference images and inspect the current repository.

Do not write implementation code yet.

Create or update IMPLEMENTATION_PLAN.md with:
- the proposed architecture and directory structure
- exact latest stable, mutually compatible package versions you intend to use
- which components are server components versus client components
- the page and content model
- the particle-system architecture
- responsive behavior
- accessibility and reduced-motion behavior
- testing and verification commands
- risks, assumptions, and any decisions you need from me

Use current official package documentation when checking versions. Do not select prerelease, canary, beta, RC, or experimental dependencies. End with a concise summary and wait for approval.
```

## Prompt 2 — Initialize the repository

```text
Implement phase 1 of IMPLEMENTATION_PLAN.md only.

Initialize or normalize this repository as a production-quality portfolio using the latest stable compatible releases defined in the plan. Use pnpm, Next.js App Router, React, strict TypeScript, Tailwind CSS, ESLint, and the src directory with the @/* alias.

Add:
- package scripts for dev, build, start, lint, typecheck, and test
- core folder structure
- global metadata skeleton
- CSS design tokens from DESIGN.md
- basic test configuration
- .env.example if needed
- a clear README with local commands

Do not build the full pages yet. Run installation, lint, typecheck, tests, and build. Fix failures. Update IMPLEMENTATION_PLAN.md and summarize the result.
```

## Prompt 3 — Build the shared shell

```text
Implement the shared visual shell from DESIGN.md and the references.

Build:
- desktop fixed sidebar
- responsive mobile top navigation and drawer
- logo mark
- active-route indicator
- social links
- reusable page header, section header, buttons, links, cards, and technology badges
- global typography, spacing, surfaces, borders, focus states, and responsive breakpoints

Use the reference screenshots as the visual source of truth. Do not use a generic dashboard template. Do not add the particle field or complete page content yet.

Verify at 390px, 768px, 1440px, and 1920px widths. Run lint, typecheck, tests, and build. Update IMPLEMENTATION_PLAN.md.
```

## Prompt 4 — Build the animated particle landscape

```text
Implement the hero particle landscape described in DESIGN.md.

Use React Three Fiber and Three.js Points with BufferGeometry and a custom ShaderMaterial. The result should resemble the reference: a flowing data landscape made of luminous points, vertical peaks, ridges, and a violet-to-cyan transition.

Requirements:
- animate with a uTime shader uniform
- combine layered waves with coherent noise
- add subtle pointer-driven ripple and camera parallax
- smoothly interpolate pointer input
- feather opacity near geometry edges
- dynamically import the canvas with SSR disabled
- keep canvas transparent and behind/right of the hero text
- adaptive point density and capped DPR
- pause or reduce work when hidden or offscreen
- honor prefers-reduced-motion
- provide a static fallback for reduced motion or WebGL failure
- avoid per-frame object allocation
- keep text readable and interactions smooth

Start with a measured point grid, then tune amplitude, frequency, colors, camera, and composition against docs/references/home-reference.png.

Add focused tests for fallback/reduced-motion behavior where practical. Run lint, typecheck, tests, and build. Report performance considerations and changed files.
```

## Prompt 5 — Complete the Home page

```text
Build the Home page to closely match docs/references/home-reference.png.

Include:
- eyebrow
- two-line hero headline with gradient only on “decisions.”
- supporting copy
- View Projects and Download Resume actions
- integrated animated particle landscape
- Featured Projects section with three reusable cards
- technology strip
- correct desktop and mobile composition
- restrained Motion for React entrance and hover effects

Use typed content from src/content. Do not invent confidential company-specific details or fake numerical outcomes. Use sanitized, credible placeholder copy that is easy for me to replace.

Compare the rendered page to the reference at 1440px and 1920px, then correct hierarchy, spacing, card density, and particle placement. Run all verification commands.
```

## Prompt 6 — Build the remaining pages

```text
Build About, Projects, Skills, Blog, and Contact according to DESIGN.md and docs/references/all-pages-reference.png.

Requirements:
- every page uses the shared shell and active navigation
- About includes narrative, editable stats, capabilities, and experience timeline
- Projects includes accessible category filters and project cards
- Skills groups technologies by capability without percentage/progress bars
- Blog reads local typed MDX frontmatter and supports article detail routes
- Contact includes accessible form states, Zod validation, honeypot protection, and an honest provider abstraction that does not pretend to send without configuration
- add project detail routes using the documented case-study structure
- centralize editable content
- add metadata for each route

Match the references' density and visual hierarchy. Avoid generic card grids where the reference uses rows. Run all verification commands and update the plan.
```

## Prompt 7 — Content and portfolio credibility pass

```text
Review all visible content as a professional data-engineering and analytics portfolio.

Improve clarity and specificity while keeping every claim honest and editable. Generalize any employer-sensitive information. Make project descriptions emphasize problem, approach, architecture, reliability, and business impact without revealing proprietary names or unsupported numbers.

Create a CONTENT_TODO.md listing every item I must replace or confirm, including:
- biography
- portrait
- resume file
- email
- location
- LinkedIn
- GitHub
- exact project claims
- dates and experience
- blog articles
- domain name

Do not fabricate missing information. Run typecheck and build after content changes.
```

## Prompt 8 — Responsive, accessibility, and performance pass

```text
Perform a focused production-readiness pass.

Inspect the entire website at 390px, 768px, 1440px, and 1920px. Fix:
- overflow
- cramped or excessive spacing
- unreadable particle overlap
- keyboard focus and navigation
- heading hierarchy
- form labels and errors
- contrast
- reduced-motion behavior
- WebGL fallback behavior
- excessive client JavaScript
- image and font loading
- layout shift

Use Playwright for critical navigation and responsive checks. Run lint, typecheck, test, and production build. Report any remaining limitations instead of hiding them.
```

## Prompt 9 — Visual comparison pass

```text
Run the site locally and make a final visual comparison against both reference images.

Capture screenshots of all six pages at the same approximate widescreen proportions as the references. Compare composition, typography, whitespace, borders, card sizing, accent use, and particle placement.

Fix the largest visible differences while preserving accessibility and responsiveness. Do not chase tiny pixel differences that harm maintainability. Provide a final file-by-file summary and list any intentional deviations with reasons.
```

## Prompt 10 — Deployment preparation

```text
Prepare the portfolio for deployment to Vercel.

Verify:
- production build
- environment-variable documentation
- metadata, sitemap, robots, Open Graph images, favicon
- resume and contact behavior
- no secrets
- no reference screenshots accidentally shipped as visible production assets
- no broken links
- sensible caching and dynamic/static route behavior

Update README.md with exact deployment steps and a pre-launch checklist. Do not deploy or connect accounts without my explicit approval.
```

## Useful correction prompt

```text
Stop adding features. Compare the current implementation directly with DESIGN.md and the attached references. Identify the five largest visual mismatches, fix only those mismatches, and verify the result at 1440px and 390px. Preserve working functionality.
```

## Useful session-resume prompt

```text
Read AGENTS.md, DESIGN.md, and IMPLEMENTATION_PLAN.md. Inspect git status and the latest changes. Tell me the current phase, what is complete, what is unverified, and the next smallest implementation step. Do not edit anything until you summarize the state.
```
