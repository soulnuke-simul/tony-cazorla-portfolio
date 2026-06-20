# Repository instructions for Codex

## Source of truth

- Read `DESIGN.md` before planning or changing UI.
- Use `docs/references/home-reference.png` and `docs/references/all-pages-reference.png` as visual references.
- Recreate the interface; never use the screenshots themselves as production backgrounds.
- When code and design documentation disagree, pause and report the conflict before making a broad change.

## Working style

- For any task larger than a small fix, first inspect the repository and state a short plan.
- Implement in small, reviewable phases.
- Do not rewrite unrelated files.
- Do not replace working custom design with a generic template or component-library default.
- Keep an `IMPLEMENTATION_PLAN.md` updated while the initial site is being built.
- After each phase, summarize changed files, commands run, and remaining work.

## Stack

- Use the latest stable production releases compatible with one another.
- Never choose alpha, beta, RC, canary, or experimental dependencies unless the user explicitly approves them.
- Preferred: Next.js App Router, React, strict TypeScript, Tailwind CSS, Motion for React, React Three Fiber/Three.js, MDX, Lucide, Zod, Playwright, pnpm.
- Use Node.js active LTS.
- Use React Server Components by default; client components only for browser interaction, Motion, or WebGL.

## Engineering rules

- TypeScript must remain strict. Do not use `any` to bypass design problems.
- Prefer small typed components and data-driven content.
- Keep editable site content in `src/content` or `content` rather than hardcoded across JSX.
- Use semantic HTML before ARIA.
- Honor `prefers-reduced-motion`.
- The particle hero must have a fallback and must not block page rendering.
- Dynamically import WebGL code with SSR disabled.
- Avoid unnecessary state management, databases, and large UI frameworks.
- Never commit secrets or generated environment values.
- Never publish confidential employer names, internal identifiers, screenshots, counts, or architecture details unless explicitly approved.

## Visual rules

- Primary aesthetic: near-black background, cool gray text, violet/cyan accent, thin borders, restrained glow.
- Match hierarchy and spacing from the references before adding new decoration.
- Avoid excessive gradients, glass effects, large shadows, or pill-shaped components.
- Preserve readable contrast over the particle field.
- Use responsive behavior designed for each breakpoint, not simple shrinking.

## Verification

Before calling a task complete, run the commands available in the repository for:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

If a command does not exist, add a reasonable script during project setup or explain why it is unnecessary.

For visual work:

- run the development server
- inspect at approximately 390px, 768px, 1440px, and 1920px widths
- capture screenshots when possible
- compare them against the reference images
- fix obvious spacing, overflow, contrast, and alignment problems

## Definition of done

A task is done only when it is implemented, responsive, accessible, verified, and documented sufficiently for the next session.
