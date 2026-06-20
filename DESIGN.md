# Antonio Gonzalez — Data Engineering & Analytics Portfolio

## 1. Product goal

Build a modern, minimalist, high-contrast portfolio for a data engineer and analytics professional. The site should feel technical, premium, deliberate, and slightly futuristic without becoming noisy or gimmicky.

The website must communicate three things quickly:

1. I build reliable data platforms and pipelines.
2. I turn complex data into useful business decisions.
3. I can explain technical work clearly through projects, writing, and visual storytelling.

## 2. Visual references

Primary references:

- `docs/references/home-reference.png`
- `docs/references/all-pages-reference.png`

Treat the screenshots as the visual source of truth for composition, atmosphere, hierarchy, spacing, and density. Recreate the design as a responsive web interface; do not display either screenshot as a page background or ship them as production UI assets.

When an implementation detail is unclear, preserve the screenshots' overall intent:

- dark near-black canvas
- fixed left navigation on wide screens
- restrained violet-to-cyan accents
- oversized editorial typography
- thin borders and subdued surfaces
- generous whitespace
- subtle motion
- clean data-engineering iconography

## 3. Brand direction

### Personality

- Technical
- Precise
- Calm
- Modern
- Confident
- Curious

Avoid:

- generic corporate gradients everywhere
- excessive glassmorphism
- bright neon overload
- rounded cards that look playful
- stock dashboard screenshots with unreadable details
- fake metrics or unverifiable claims

### Suggested identity

- Monogram: `TA` or replace with final initials later
- Name: Antonio Gonzalez
- Role line: `DATA ENGINEER & ANALYTICS`
- Main statement: `I turn data into decisions.`
- Supporting statement: `I design reliable data pipelines, shape complex data into trusted products, and build analytics that help teams make better decisions.`

Keep all personal text and links in one typed content/config file so it can be edited without changing components.

## 4. Technology direction

Use the latest stable production releases available at implementation time. Do not use alpha, beta, release-candidate, canary, or experimental packages unless explicitly approved.

Preferred stack:

- Next.js App Router
- React
- TypeScript in strict mode
- Tailwind CSS
- Motion for React for interface motion
- Three.js through React Three Fiber for the hero particle surface
- MDX for blog posts and long-form project case studies
- Lucide React for general UI icons
- Simple Icons or local SVG marks for technology logos
- Zod for form and content validation where useful
- Playwright for critical responsive and navigation checks
- Vercel-compatible deployment
- pnpm as package manager

Architecture rules:

- Use React Server Components by default.
- Add `use client` only where interaction, browser APIs, Motion, or WebGL require it.
- Dynamically import the WebGL hero with server-side rendering disabled.
- Keep page content separate from presentational components.
- Avoid a database unless the portfolio genuinely needs one.
- Avoid a large component library. Build the visual system directly with Tailwind and small reusable primitives.

## 5. Design tokens

Create CSS variables for all core tokens. Values below are starting points and may be adjusted during visual matching.

### Colors

```css
--background: #070b13;
--background-elevated: #0a101b;
--surface: rgba(13, 20, 34, 0.72);
--surface-strong: #0d1524;
--border: rgba(151, 166, 196, 0.14);
--border-hover: rgba(151, 166, 196, 0.28);
--text-primary: #f4f6fb;
--text-secondary: #a8b0c2;
--text-muted: #70798d;
--accent-violet: #8b5cf6;
--accent-purple: #a855f7;
--accent-blue: #4f7cff;
--accent-cyan: #18c8ff;
--success: #49d17d;
```

### Accent gradient

```css
linear-gradient(90deg, #a855f7 0%, #7c6cff 48%, #18c8ff 100%)
```

Use the gradient primarily for:

- the word `decisions`
- active indicators
- primary button fill
- small decorative details
- the particle field

Do not use it as the background of every card.

### Typography

Use a modern variable sans-serif through `next/font`. Prefer Geist Sans and Geist Mono unless a better locally available pairing preserves the reference.

- Hero: 64–82px desktop, 44–58px tablet, 38–48px mobile
- Page title: 44–60px desktop
- Card title: 17–20px
- Body: 15–17px
- Eyebrow labels: 11–12px uppercase with increased letter spacing
- Metadata: 12–14px

Typography should be clean and compact, with a tight display line-height and comfortable body line-height.

### Shape and borders

- Main card radius: 10–14px
- Button radius: 6–8px
- Input radius: 6–8px
- Border width: 1px
- Shadows: subtle and diffuse, never heavy

### Spacing

Use an 8px spacing rhythm. Desktop content should feel spacious while keeping relevant material visible above the fold.

## 6. Global layout

### Desktop

- Fixed sidebar: approximately 188–208px wide
- Main area begins after sidebar
- Sidebar has a subtle right border
- Content max width: approximately 1320–1440px
- Main horizontal padding: 72–96px at large widths
- Sidebar contains logo, navigation, theme control, and social icons

### Mobile and tablet

- Replace the fixed sidebar with a compact top bar
- Include logo and accessible menu button
- Open navigation in a clean full-height drawer or overlay
- Keep the hero text first and particle visual behind/below it
- Do not force desktop card grids onto narrow screens
- Use touch targets of at least 44px

### Persistent navigation

Routes:

- `/`
- `/about`
- `/projects`
- `/skills`
- `/blog`
- `/contact`

Optional detail routes:

- `/projects/[slug]`
- `/blog/[slug]`

The active page uses a small violet circular marker and brighter text. Page transitions should be subtle: short fade and vertical movement, not theatrical full-screen transitions.

## 7. Shared components

Create reusable components such as:

- `SiteShell`
- `Sidebar`
- `MobileNavigation`
- `LogoMark`
- `PageHeader`
- `Eyebrow`
- `SectionHeader`
- `GradientText`
- `PrimaryButton`
- `TextLink`
- `ProjectCard`
- `TechnologyBadge`
- `StatCard`
- `ExperienceTimeline`
- `SkillGroup`
- `BlogPostRow`
- `ContactForm`
- `SocialLinks`
- `ThemeToggle`
- `ParticleField`
- `ReducedMotionFallback`

Do not create abstractions that are only used once unless they materially improve readability.

## 8. Home page

Reference: `docs/references/home-reference.png`

### Hero

Desktop composition:

- Eyebrow above headline: `DATA ENGINEER & ANALYTICS`
- Large two-line headline: `I turn data` / `into decisions.`
- Gradient only on `decisions.`
- Supporting text limited to roughly 2–3 lines
- Primary CTA: `VIEW PROJECTS`
- Secondary CTA: `DOWNLOAD RESUME`
- Animated particle landscape occupies the right half and partially extends behind the hero
- Particle visual must not reduce text contrast

### Featured projects

Show three featured cards with:

- compact visual/icon mark
- project title
- short problem/solution statement
- technology row
- arrow affordance
- hover border, very subtle lift, and glow

Suggested portfolio-safe project themes:

1. Executive Exceptions Monitoring Platform
2. Real-Time Data Pipeline and Reliability Monitoring
3. Customer Identity and Data Quality Framework

All company-specific names, identifiers, production counts, and confidential architecture details must be generalized unless explicitly approved.

### Technology strip

Show a quiet horizontal list of core technologies. Examples:

- Python
- SQL
- Spark
- Databricks
- Azure Data Factory
- Power BI
- Kafka
- Docker
- Git

On mobile, wrap or horizontally scroll without hiding content.

## 9. About page

Reference: upper-middle panel of `docs/references/all-pages-reference.png`.

Sections:

1. Intro and portrait area
2. Short professional narrative
3. Three stats
4. `What I do` capabilities
5. Experience timeline
6. Optional principles section

Suggested headline:

`Building with data. Driven by curiosity.`

Suggested capabilities:

- Data Engineering
- Analytics Engineering
- Data Products and Visualization
- Cloud and DevOps

Portrait behavior:

- Use a real approved portrait later
- Until provided, use a clearly marked neutral placeholder or abstract graphic
- Do not fabricate a photorealistic person

Experience should be content-driven and easy to edit. Avoid revealing internal systems or confidential data.

## 10. Projects page

Reference: upper-right panel of `docs/references/all-pages-reference.png`.

### Page structure

- Eyebrow: `PROJECTS`
- Headline: `Things I've built.`
- One-sentence introduction
- Filter chips: `All`, `Data Engineering`, `Analytics`, `Cloud`
- Vertical list or compact grid of project cards

Each project card includes:

- custom abstract technical thumbnail, diagram, or small live visualization
- title
- concise impact statement
- tags
- optional role and year
- arrow to case study

Each project detail page should use this case-study structure:

1. Context
2. Problem
3. Constraints
4. Architecture or approach
5. Implementation
6. Outcome
7. What I learned
8. Technology stack

Use sanitized architecture diagrams rather than employer screenshots unless permission exists.

## 11. Skills page

Reference: lower-left panel of `docs/references/all-pages-reference.png`.

Headline:

`The tools I work with.`

Group skills by capability, not by an arbitrary logo dump:

### Data engineering

- Python
- SQL
- PySpark
- Apache Spark
- Kafka
- Airflow
- dbt
- Databricks

### Cloud and platform

- Azure
- Azure Data Factory
- Synapse
- AWS fundamentals where applicable
- Docker
- Terraform where applicable
- GitHub Actions / Azure DevOps

### Analytics and visualization

- Power BI
- DAX
- Tableau or Looker Studio only if accurate
- Pandas
- NumPy
- Excel

### Databases and tools

- Oracle
- SQL Server
- PostgreSQL
- Delta Lake
- VS Code
- Git
- Linux

Display confidence through project evidence, not progress bars or unsupported percentages.

## 12. Blog page

Reference: lower-middle panel of `docs/references/all-pages-reference.png`.

Headline:

`Thoughts on data.`

Use local MDX files with typed frontmatter.

Each row includes:

- date
- reading time
- title
- short summary
- abstract technical illustration
- arrow

Suggested initial article topics:

- Designing Data Pipelines for Observability
- How to Present Data Quality to Executives
- Practical Patterns for Reliable Incremental Loads
- What Makes a Useful Analytics Dashboard

Blog detail pages must include:

- readable 65–75 character text measure
- syntax highlighting
- heading anchors
- metadata
- previous/next navigation
- social metadata

## 13. Contact page

Reference: lower-right panel of `docs/references/all-pages-reference.png`.

Headline:

`Let's build something awesome together.`

Desktop composition:

- left column with email, location, LinkedIn, and GitHub
- right column with form
- bottom connection/status panel

Fields:

- name
- email
- message

Requirements:

- accessible labels
- inline validation
- clear pending, success, and error states
- honeypot field
- server-side validation
- provider integration isolated behind a small function
- do not commit API keys

Until an email provider is configured, the form may fall back to a clearly implemented `mailto:` or development-only success state, but it must not pretend to send messages.

## 14. Animated particle landscape

This is the signature interaction. It should resemble a flowing data landscape made of many luminous points, with vertical peaks and a violet-to-cyan color transition.

### Implementation approach

Use React Three Fiber with Three.js `Points`, `BufferGeometry`, and a custom `ShaderMaterial`.

Suggested geometry:

- Create a rectangular point grid in the XY plane
- Start around 120 × 72 points on desktop
- Reduce point count on smaller devices or low-power conditions
- Shape the Z axis in the vertex shader
- Combine layered sine waves with coherent noise
- Add localized peaks and ridges rather than a uniform waving sheet

Suggested shader uniforms:

- `uTime`
- `uPointer`
- `uAmplitude`
- `uFrequency`
- `uPixelRatio`
- `uColorA`
- `uColorB`
- `uInteractionStrength`

Motion behavior:

- slow continuous undulation
- small vertical fluctuation
- soft pointer-driven ripple or attraction
- eased pointer movement, never directly snapping
- subtle camera parallax based on pointer position
- no violent displacement

Rendering behavior:

- transparent canvas
- additive or alpha blending as appropriate
- `depthWrite={false}`
- cap device pixel ratio
- canvas ignores pointer events unless needed for direct interaction
- hero remains readable when WebGL is unavailable

### Performance requirements

- Target smooth desktop animation
- Adapt point density and DPR for mobile
- Pause or reduce animation when the document is hidden or hero is offscreen
- Honor `prefers-reduced-motion`
- Provide a static CSS or lightweight canvas fallback
- Avoid expensive post-processing until the base effect performs well
- Do not allocate new vectors or arrays every animation frame

### Visual behavior

- violet/pink on the left and lower zones
- blue/cyan toward the right and higher zones
- brightest points near ridges and peaks
- feather opacity toward the edges
- keep the visual integrated with the page rather than looking like a rectangular embedded demo

## 15. Motion system

Use Motion for React for:

- page content entrance
- staggered project cards
- button and link feedback
- filter transitions
- navigation drawer
- subtle timeline reveals

Motion values:

- duration: approximately 180–450ms for UI
- easing: smooth cubic-bezier or spring with low bounce
- translate distance: usually 8–20px

Avoid animating every element. Motion should communicate hierarchy and polish.

## 16. Theme behavior

The dark design is primary. A light theme is optional and should only be implemented if it is equally coherent.

If implementing the theme toggle:

- dark theme must be the default
- no hydration flash
- particle colors should adapt
- all borders and contrast must remain accessible

It is acceptable for the first production release to ship dark-only and keep the toggle hidden until the light theme is designed properly.

## 17. Content model

Create typed content files such as:

```text
src/content/site.ts
src/content/projects.ts
src/content/skills.ts
src/content/experience.ts\ncontent/blog/*.mdx
```

Project objects should include fields similar to:

```ts
export type Project = {
  slug: string
  title: string
  summary: string
  category: "Data Engineering" | "Analytics" | "Cloud"
  year?: string
  featured: boolean
  technologies: string[]
  highlights: string[]
  thumbnail: string
}
```

Do not scatter personal links, project names, or biography text throughout JSX.

## 18. SEO and metadata

Include:

- page-specific titles and descriptions
- canonical URLs
- Open Graph metadata
- Twitter card metadata
- generated sitemap
- robots metadata
- JSON-LD for `Person` and selected `CreativeWork` project pages
- meaningful alt text
- favicon and monogram assets

## 19. Accessibility

Meet WCAG 2.2 AA where practical.

Required:

- semantic landmarks
- visible keyboard focus
- keyboard-operable navigation and filters
- logical heading hierarchy
- sufficient text and border contrast
- reduced-motion support
- form labels and error associations
- decorative canvas hidden from assistive technology
- no information conveyed by color alone

## 20. Performance targets

Aim for:

- strong Core Web Vitals
- Lighthouse performance, accessibility, best-practices, and SEO scores of 90+ on production builds
- no layout shift from fonts or hero canvas
- lazy loading below-the-fold illustrations
- optimized images through `next/image`
- minimal client JavaScript outside interactive components

The WebGL hero must not prevent the rest of the page from loading or functioning.

## 21. Definition of done

A page or feature is complete only when:

1. It visually follows the relevant screenshot.
2. It works at mobile, tablet, laptop, and wide desktop widths.
3. Keyboard and reduced-motion behavior are verified.
4. Type checking passes.
5. ESLint passes.
6. Tests for critical behavior pass.
7. The production build passes.
8. No confidential or fabricated claims are present.
9. The implementation is documented where future editing would otherwise be unclear.

## 22. Initial implementation order

1. Repository setup and validation commands
2. Design tokens and global styles
3. Shared shell and responsive navigation
4. Particle system prototype
5. Home page
6. About, Projects, Skills, Blog, and Contact pages
7. Project and blog detail routes
8. Content replacement
9. Accessibility and performance pass
10. Visual comparison and deployment
