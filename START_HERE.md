# Start here

## Recommended setup on Windows

Use PowerShell in VS Code. Node.js 24 LTS and pnpm are recommended.

### 1. Create the Next.js project

Run this from the parent folder where you keep code:

```powershell
corepack enable
corepack prepare pnpm@latest --activate
pnpm create next-app@latest data-portfolio --typescript --eslint --tailwind --app --src-dir --import-alias "@/*"
cd data-portfolio
```

Choose stable defaults. Do not select a canary or prerelease channel.

### 2. Copy this kit into the project root

After extracting the kit, copy these items into `data-portfolio`:

```text
AGENTS.md
DESIGN.md
CODEX_PROMPTS.md
START_HERE.md
docs/
```

The result should look like:

```text
data-portfolio/
├─ AGENTS.md
├─ DESIGN.md
├─ CODEX_PROMPTS.md
├─ START_HERE.md
├─ docs/
│  └─ references/
│     ├─ home-reference.png
│     └─ all-pages-reference.png
├─ src/
├─ package.json
└─ ...
```

### 3. Open the project

```powershell
code .
```

### 4. Initialize Git

```powershell
git init
git add .
git commit -m "chore: initialize portfolio"
```

### 5. Start Codex with both screenshots

```powershell
codex -i docs/references/home-reference.png,docs/references/all-pages-reference.png
```

Paste Prompt 1 from `CODEX_PROMPTS.md`.

You can also start Codex with the first instruction directly:

```powershell
codex -i docs/references/home-reference.png,docs/references/all-pages-reference.png "Read AGENTS.md and DESIGN.md. Analyze the attached references and inspect the repository. Create IMPLEMENTATION_PLAN.md only; do not write implementation code yet."
```

### 6. Continue in stages

Approve the plan, then use Prompts 2–10 one at a time. Review the site after each major phase rather than asking Codex to build everything in one turn.

### 7. Resume later

From the project root:

```powershell
codex resume --last
```

Then use the session-resume prompt in `CODEX_PROMPTS.md`.

## Important workflow rule

The screenshots communicate the target appearance, `DESIGN.md` explains the target behavior, and `AGENTS.md` preserves engineering rules across Codex sessions. Keep all three in the repository.
