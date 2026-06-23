# Portfolio implementation plan

Status: **Implemented and verified — 2026-06-20**

This document is the only repository file added during the planning phase. No packages have been installed and no implementation files have been changed. The existing uncommitted `pnpm-workspace.yaml` change is user-owned and will be preserved.

## 1. Repository baseline

- The project is a `create-next-app` scaffold using the App Router, `src/`, strict TypeScript, ESLint, and Tailwind CSS 4.
- The current UI is the untouched starter page. The target UI and behavior are defined by `DESIGN.md` and both images in `docs/references/`.
- The repository already has a pnpm lockfile and pnpm workspace configuration. pnpm will remain the only package manager.
- Node.js 24 is the active LTS line. The recommended local version is **24.17.0**; the current environment is 24.15.0 and satisfies every selected package's engine range.
- The selected pnpm version is **11.8.0**.

## 2. Exact proposed versions

All versions below are the stable npm `latest` versions verified on 2026-06-20 unless a compatibility-specific line is stated. Installs will use exact versions with no caret or tilde ranges.

### Application dependencies

| Package               |   Version | Purpose                                                                                   |
| --------------------- | --------: | ----------------------------------------------------------------------------------------- |
| `next`                |  `16.2.9` | App Router, Server Components, metadata, image/font optimization, and Vercel runtime      |
| `react`               |  `19.2.7` | React runtime                                                                             |
| `react-dom`           |  `19.2.7` | DOM renderer; exact match to React                                                        |
| `motion`              | `12.40.0` | Client-side UI and navigation animation through `motion/react`                            |
| `three`               | `0.184.0` | WebGL renderer, buffer geometry, points, and shader material                              |
| `@react-three/fiber`  |   `9.6.1` | React 19 renderer for Three.js                                                            |
| `@next/mdx`           |  `16.2.9` | Official Next.js MDX integration; exact match to Next.js                                  |
| `@mdx-js/loader`      |   `3.1.1` | MDX compilation required by `@next/mdx`                                                   |
| `@mdx-js/react`       |   `3.1.1` | Typed MDX component mapping                                                               |
| `rehype-pretty-code`  |  `0.14.3` | Build-time code-block transformation required by the blog syntax-highlighting requirement |
| `shiki`               |   `4.2.0` | Server/build-time syntax highlighter used by `rehype-pretty-code`                         |
| `zod`                 |   `4.4.3` | Shared contact-form and content validation schemas                                        |
| `react-hook-form`     |  `7.80.0` | Accessible client-side contact form state                                                 |
| `@hookform/resolvers` |   `5.4.0` | Zod integration for React Hook Form                                                       |
| `lucide-react`        |  `1.21.0` | Tree-shakeable interface icons                                                            |

### Development dependencies

| Package                       |   Version | Purpose                                                                                                                      |
| ----------------------------- | --------: | ---------------------------------------------------------------------------------------------------------------------------- |
| `typescript`                  |   `6.0.3` | Strict static typing                                                                                                         |
| `@types/node`                 | `24.13.2` | Types matched to the Node.js 24 LTS major rather than the incompatible/current Node 26 major                                 |
| `@types/react`                | `19.2.17` | React types                                                                                                                  |
| `@types/react-dom`            |  `19.2.3` | React DOM types                                                                                                              |
| `@types/three`                | `0.184.1` | Three.js types matched to Three.js r184                                                                                      |
| `@types/mdx`                  |  `2.0.14` | MDX module and component types                                                                                               |
| `tailwindcss`                 |   `4.3.1` | Utility-first design system                                                                                                  |
| `@tailwindcss/postcss`        |   `4.3.1` | Tailwind 4 PostCSS integration; it pins `postcss@8.5.15` transitively, so no redundant direct PostCSS dependency is proposed |
| `eslint`                      |  `9.39.4` | Latest stable release compatible with every plugin bundled by `eslint-config-next`                                           |
| `eslint-config-next`          |  `16.2.9` | Next.js, React, hooks, TypeScript, and accessibility-aware lint rules; exact match to Next.js                                |
| `prettier`                    |   `3.8.4` | Deterministic formatting                                                                                                     |
| `vitest`                      |   `4.1.9` | Unit/component test runner                                                                                                   |
| `vite`                        |  `8.0.16` | Explicit compatible peer for Vitest and the React test plugin                                                                |
| `@vitejs/plugin-react`        |   `6.0.2` | Official React transform for Vitest component tests                                                                          |
| `jsdom`                       |  `29.1.1` | Browser-like unit-test environment                                                                                           |
| `@testing-library/react`      |  `16.3.2` | React component testing                                                                                                      |
| `@testing-library/dom`        |  `10.4.1` | Required peer for React Testing Library                                                                                      |
| `@testing-library/jest-dom`   |   `6.9.1` | Accessible DOM assertions                                                                                                    |
| `@testing-library/user-event` |  `14.6.1` | Realistic keyboard and pointer interaction tests                                                                             |
| `@playwright/test`            |  `1.61.0` | End-to-end, responsive, navigation, and async Server Component testing                                                       |

## 3. Compatibility assessment

- **Runtime:** Next.js 16.2.9 requires Node.js `>=20.9.0`; Node 24 LTS satisfies it. pnpm 11.8.0 requires Node `>=22.13`, also satisfied.
- **React:** `react-dom@19.2.7` requires `react@^19.2.7`. Next.js accepts stable React 19. React Three Fiber 9 explicitly pairs with React 19 and its peer range is `>=19 <19.3`; Motion, React Hook Form, Lucide, and Testing Library all accept React 19.
- **Three.js:** React Three Fiber requires Three.js `>=0.156`; r184 satisfies it. `@types/three@0.184.1` is aligned with the selected r184 runtime.
- **TypeScript and linting:** Next.js requires TypeScript `>=5.1`. The TypeScript ESLint version resolved by `eslint-config-next` accepts TypeScript `>=4.8.4 <6.1.0`, so TypeScript 6.0.3 is supported. Resolution showed that React-related ESLint plugins still cap support at ESLint 9, so 9.39.4 is the latest mutually compatible selection.
- **Tailwind:** Tailwind and its PostCSS adapter are pinned to the same 4.3.1 release. The adapter already includes the exact compatible PostCSS dependency.
- **MDX:** `@next/mdx` matches Next.js exactly. The selected MDX loader/React packages satisfy its `>=0.15.0` peers. `mdx-components.tsx` will be provided as required by the App Router integration.
- **Forms:** React Hook Form accepts React 19. Resolver 5.4.0 accepts React Hook Form `^7.55.0` and supports the Zod 4 resolver API.
- **Tests:** Vitest 4.1.9 accepts Vite 8 and Node 24. `@vitejs/plugin-react@6.0.2` requires Vite 8, so Vite 8.0.16 is pinned directly. jsdom's native `canvas` peer is optional and will not be installed.
- **Playwright:** Playwright 1.61.0 satisfies Next.js's optional Playwright peer (`^1.51.1`) and supports Node 24.
- **Prereleases/deprecations:** Every selected direct version is stable and non-deprecated. `vite-tsconfig-paths` was removed after it resolved deprecated `tsconfck@3.1.6`; Vitest uses a direct alias instead. Stable Next.js/Babel resolves `gensync@1.0.0-beta.2` transitively, which cannot be removed without removing the stable framework.

### Known constraints

1. Next.js documents that the App Router can contain framework-bundled React features under validation. The declared `react` and `react-dom` packages remain stable 19.2.7 releases; no prerelease React package will be installed.
2. Next.js documents that Vitest does not currently support async Server Components. Unit tests will cover pure logic, synchronous Server Components, and Client Components; Playwright will cover routes and async Server Component behavior.
3. WebGL cannot be rendered server-side. Only the small hero loader and Three.js scene will be Client Components, dynamically imported with SSR disabled. The semantic hero content and fallback remain server-rendered.
4. The WebGL effect will be tested behaviorally and visually, not through brittle pixel-perfect unit tests.

## 4. Proposed architecture

```text
src/
  app/
    (site)/
      page.tsx
      about/page.tsx
      projects/page.tsx
      projects/[slug]/page.tsx
      skills/page.tsx
      blog/page.tsx
      blog/[slug]/page.tsx
      contact/page.tsx
    actions/contact.ts
    globals.css
    layout.tsx
    robots.ts
    sitemap.ts
  components/
    layout/
    navigation/
    ui/
    home/
    projects/
    blog/
    contact/
    webgl/
  content/
    site.ts
    projects.ts
    skills.ts
    experience.ts
    blog/*.mdx
  lib/
    content/
    metadata.ts
    validation/
    webgl/
  test/
    setup.ts
e2e/
public/
  icons/
  images/
```

Content and personal links will be centralized in typed files. No employer-confidential details, fabricated claims, or unapproved portrait will be introduced.

### Server and Client Component boundaries

- **Server by default:** layouts, page shells, metadata, project/blog listings and detail routes, MDX rendering, sitemap, robots, JSON-LD, and static content.
- **Client only where required:** mobile navigation, project filters, Motion wrappers, contact form, reduced-motion/media-query detection, and WebGL hero.
- Motion and WebGL modules will be isolated so they do not turn entire pages into Client Components.

## 5. Implementation phases

### Phase 1 — Toolchain and project policy

- Pin the approved versions and regenerate only `pnpm-lock.yaml` with pnpm.
- Add `packageManager`, Node/pnpm engine ranges, exact-version policy, and a lightweight pnpm-only preinstall guard without adding another package.
- Configure MDX, Vitest, Testing Library, Playwright, Prettier, and lint ignores.
- Add scripts:
  - `dev`: `next dev`
  - `build`: `next build`
  - `start`: `next start`
  - `lint`: `eslint .`
  - `typecheck`: `tsc --noEmit`
  - `test`: `vitest run`
  - `test:watch`: `vitest`
  - `test:e2e`: `playwright test`
  - `format`: `prettier --write .`
  - `format:check`: `prettier --check .`
- Verify that the lockfile contains no prerelease or deprecated selections.
- Create `TECH_STACK.md` with the final installed versions, compatibility notes, and dependency rationale.

### Phase 2 — Design system and shell

- Replace starter styles with documented CSS variables and Tailwind theme tokens.
- Build the responsive fixed desktop sidebar and mobile top bar/drawer.
- Add semantic landmarks, skip link, 44px touch targets, visible focus states, and reduced-motion defaults.
- Use Geist Sans/Mono through `next/font`; ship dark-only initially rather than an incomplete theme toggle.

### Phase 3 — GPU particle hero

- Dynamically load a React Three Fiber canvas with SSR disabled behind a server-rendered hero and static CSS fallback.
- Build a typed rectangular point grid using `Points`, `BufferGeometry`, and a custom `ShaderMaterial`.
- Animate layered sine waves plus compact shader noise; blend violet, blue, and cyan by position/height and feather edge opacity.
- Reuse uniforms/vectors and mutate buffers without per-frame allocations.
- Add eased pointer interaction and gentle camera parallax.
- Use adaptive presets (approximately 8,640 desktop points, 4,608 tablet points, and 2,400 mobile/low-power points), cap DPR at 1.5 desktop and 1.25 mobile, and avoid post-processing.
- Pause rendering when the document is hidden or the hero is offscreen. Render a static fallback for reduced motion, failed WebGL context creation, or unsupported WebGL.
- Mark the canvas decorative and keep pointer capture on the surrounding hero so text remains interactive.

### Phase 4 — Content and routes

- Implement Home, About, Projects, Skills, Blog, and Contact to match the reference hierarchy and density.
- Add typed project data and sanitized case-study detail routes.
- Add local MDX posts with typed exports/frontmatter, syntax highlighting, heading anchors, readable measure, and previous/next navigation.
- Use local SVG/abstract graphics where needed; do not use the reference screenshots as assets or fabricate a portrait.

### Phase 5 — Contact form

- Build an accessible React Hook Form client with shared Zod schema, labels, described inline errors, honeypot, pending state, and keyboard support.
- Validate again in a Server Action.
- Isolate delivery behind a typed provider function. Until credentials/provider are supplied, production will clearly report that delivery is not configured and expose the real contact link; it will never claim a message was sent.

### Phase 6 — SEO, accessibility, and Vercel

- Add metadata templates, per-page titles/descriptions, canonical URLs, Open Graph/Twitter metadata, JSON-LD, sitemap, and robots.
- Derive the production origin from Vercel-provided environment variables with a localhost fallback, avoiding required manual deployment configuration.
- Use Next.js's zero-configuration Vercel deployment path. The pnpm lockfile, `packageManager`, and Node engine select the intended build environment; an unnecessary `vercel.json` will not be added.
- Add an Open Graph image generated by Next.js or a local approved asset without extra packages.

### Phase 7 — Verification and documentation

- Unit/component tests: validation schema, content helpers, navigation/menu behavior, project filters, reduced-motion fallback, and contact form error states.
- Playwright tests: all routes, active navigation, mobile drawer, keyboard path, contact validation, metadata essentials, fallback semantics, and responsive overflow.
- Run formatting check, lint, typecheck, unit tests, production build, and Playwright.
- Inspect at approximately 390px, 768px, 1440px, and 1920px and compare with both references.
- Audit animation pause/reduced-motion behavior and check for unnecessary client bundles.
- Update `README.md`, `TECH_STACK.md`, and this plan with final status and verification results.

## 6. Acceptance checks

The implementation will not be considered complete until these pass:

```powershell
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

Additional checks:

- No `any`, prerelease dependencies, npm/yarn lockfiles, broken links, horizontal overflow, or unhandled form states.
- Server Components remain the default and Client Component boundaries are narrowly scoped.
- The site remains useful with JavaScript disabled, WebGL unavailable, the tab hidden, and reduced motion enabled.
- Vercel can build from a clean checkout without manual file changes.

## 7. Approval gate

Approval was received and the planned portfolio structure is implemented. The `ParticleHero` boundary now contains the final React Three Fiber GPU particle implementation with the CSS/SVG visual retained as the reduced-motion and unsupported-WebGL fallback.

## 8. Final verification

- `pnpm format:check` — passed
- `pnpm lint` — passed with no warnings
- `pnpm typecheck` — passed
- `pnpm test` — 3 unit/component tests passed
- `pnpm build` — passed; 22 static/SSG pages generated
- `pnpm test:e2e` — 17 tests passed, 1 intentional desktop skip for the mobile-only navigation test
- Visual inspection — passed at 390px, 768px, 1440px, and 1920px, with desktop and mobile checks across all six primary routes
