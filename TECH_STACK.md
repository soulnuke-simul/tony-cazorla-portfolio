# Technology stack

Versions were selected from stable npm releases and validated against package peer and engine metadata on 2026-06-20. Direct dependencies are exact-pinned.

## Runtime

| Package                    |                         Version | Reason                                                                             |
| -------------------------- | ------------------------------: | ---------------------------------------------------------------------------------- |
| Next.js                    |                          16.2.9 | App Router, Server Components, metadata, image/font tooling, and Vercel deployment |
| React / React DOM          |                          19.2.7 | Stable React runtime supported by Next.js and React Three Fiber 9                  |
| Motion                     |                         12.40.0 | Reduced-motion-aware interface animation                                           |
| Three.js                   |                         0.184.0 | WebGL foundation for the GPU-rendered particle hero                                |
| React Three Fiber          |                           9.6.1 | React 19-compatible Three.js renderer for the shader particle scene                |
| MDX                        | @next/mdx 16.2.9, @mdx-js 3.1.1 | Official local MDX integration for App Router                                      |
| rehype-pretty-code / Shiki |                  0.14.3 / 4.2.0 | Build-time, server-side code highlighting without client JavaScript                |
| Zod                        |                           4.4.3 | Shared form and content validation                                                 |
| React Hook Form            |                          7.80.0 | Accessible client form state with minimal rerenders                                |
| Hook Form resolvers        |                           5.4.0 | Zod integration                                                                    |
| Lucide React               |                          1.21.0 | Tree-shakeable interface icons                                                     |

## Build and quality

| Package                        |        Version | Reason                                                                        |
| ------------------------------ | -------------: | ----------------------------------------------------------------------------- |
| TypeScript                     |          6.0.3 | Strict type checking; supported by the resolved TypeScript ESLint toolchain   |
| Tailwind CSS / PostCSS adapter |          4.3.1 | Design system and responsive utilities                                        |
| ESLint                         |         9.39.4 | Latest stable version accepted by every plugin in `eslint-config-next` 16.2.9 |
| Prettier                       |          3.8.4 | Deterministic formatting                                                      |
| Vitest / Vite                  | 4.1.9 / 8.0.16 | Fast unit and component tests with an explicit compatible Vite peer           |
| React Testing Library          |         16.3.2 | User-focused component tests                                                  |
| jsdom                          |         29.1.1 | Browser-like unit-test environment                                            |
| Playwright                     |         1.61.0 | Route, responsive, keyboard, and async integration tests                      |
| pnpm                           |         11.8.0 | Sole package manager with a locked dependency graph                           |

## Compatibility notes

- Node.js 24 LTS satisfies all selected engine ranges. `@types/node` stays on the compatible 24.x line (`24.13.2`).
- React Three Fiber 9 explicitly pairs with React 19 and accepts Three.js r184.
- ESLint 10 was rejected after resolution because stable React-related plugins in `eslint-config-next` still cap their peer range at ESLint 9.
- `vite-tsconfig-paths` was removed because its latest stable version resolves a deprecated TypeScript-5-only dependency. Vitest maps `@/*` directly instead.
- Vitest does not support async Server Components. Playwright covers route-level and async rendering behavior.
- The stable Next.js/Babel graph contains `gensync@1.0.0-beta.2` transitively. It is not a selected direct dependency and cannot be removed without removing stable Next.js itself.
- `ParticleHero` uses React Three Fiber, `Points`, `BufferGeometry`, and a custom `ShaderMaterial`. It keeps a CSS/SVG fallback for reduced motion and unsupported WebGL, caps DPR, adapts particle density by device class, and pauses continuous rendering when the tab or hero is not visible.
