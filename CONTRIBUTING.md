# Contributing to SwitchBoard

Thanks for taking the time to contribute! SwitchBoard is an open-source,
local-first converter toolbox, and it gets better every time someone files an
issue, fixes a bug, or adds a new tool.

By participating in this project you agree to abide by our
[Code of Conduct](./CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report bugs** — open a [GitHub issue](https://github.com/vextoapp/switchboard/issues) with steps to reproduce.
- **Request a tool or feature** — open an issue describing the use case.
- **Pick a `good first issue`** — small, well-scoped tasks for newcomers.
- **Improve docs** — typo fixes and clarifications are very welcome.
- **Add a new converter** — see the checklist below.

## Development setup

Requirements:

- [Bun](https://bun.sh) (latest)
- Node.js 20+ (for editor tooling)

```bash
git clone https://github.com/vextoapp/switchboard.git
cd switchboard
bun install
bun run dev
```

Other useful scripts:

```bash
bun run build      # production build
bun run preview    # preview the production build
bun run lint       # ESLint
bun run format     # Prettier
```

## Project layout

```
src/
├── routes/            # File-based TanStack Router routes (one file per tool)
├── components/        # Shared UI (AppShell, Sidebar, ConverterShell, …)
├── lib/converters/    # Pure, framework-free conversion logic
├── hooks/             # Reusable React hooks
└── styles.css         # Tailwind v4 design tokens (OKLCH)
public/                # Static assets, manifest, llms.txt
```

## Branches and commits

- Branch from `main`. Use a short, descriptive name: `feat/yaml-validator`,
  `fix/csv-bom-handling`, `docs/readme-tweaks`.
- Follow [Conventional Commits](https://www.conventionalcommits.org/):
  `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`, `test:`.
- Keep commits focused. Squash noisy WIP commits before opening a PR.

## Adding a new converter

SwitchBoard tools are small, self-contained, and run entirely client-side. To
add one:

1. **Conversion logic** — create `src/lib/converters/<name>.ts`. Export pure
   functions. No DOM access, no React, no network calls.
2. **Route** — create `src/routes/<slug>.tsx` using `createFileRoute`. Reuse
   `TextConverterShell` for two-pane text tools, or build a bespoke layout for
   richer tools. Include a `head()` block with a unique `title`, `description`,
   `og:title`, `og:description`, and a canonical link.
3. **Home grid** — add an entry to the `tools` array in `src/routes/index.tsx`
   with an appropriate `lucide-react` icon.
4. **Sidebar** — add the tool to the relevant category in
   `src/components/Sidebar.tsx`.
5. **Discoverability** — add the tool to `public/llms.txt` and to the sitemap
   in `src/routes/sitemap[.]xml.tsx`.
6. **Local-first invariant** — if your converter needs a heavy library, make
   sure it runs in the browser and doesn't upload user data anywhere.

## Coding standards

- **TypeScript strict mode.** No `any` unless absolutely necessary; prefer
  `unknown` + narrowing.
- **Semantic Tailwind tokens only.** Use tokens defined in `src/styles.css`
  (e.g. `bg-card`, `text-muted-foreground`, `border-brand`). Do not use raw
  colors like `bg-white` or hex values in components.
- **No business logic in route files.** Keep converters pure and testable
  under `src/lib/converters/`.
- **Accessibility.** All interactive elements need a discernible label, and
  forms should be keyboard-navigable.

## Pull request checklist

Before requesting review:

- [ ] `bun run lint` passes
- [ ] `bun run build` succeeds
- [ ] Manual test in the browser for the affected tool
- [ ] New tools appear on the home grid, sidebar, sitemap, and `llms.txt`
- [ ] No raw color classes; only semantic design tokens
- [ ] No new third-party uploads, telemetry, or analytics calls

## Questions

Open a [discussion or issue](https://github.com/vextoapp/switchboard/issues),
or email **hello@vexto.app**.