# Svelte UI Library Picker

Compare Svelte UI libraries side by side: **Svelte version support, components, licenses, AI
policies, and live previews of each library's default styling**. Every entry links back to
the library's official documentation.

Inspired by [UI Libs](https://ui-libs.vercel.app) for Vue. This is an independent community
project, not affiliated with any library listed.

> **We are a secondary source.** This site helps you shortlist. The official docs are always the
> source of truth, so every library and every component links straight to them.

## Features

- **Libraries:** filter by Svelte major (3/4/5), styling approach, and license.
- **Components:** every library's components mapped onto one shared list, so a *Dialog* lines up
  with a *Modal*.
- **Compare:** pick libraries and see which components each provides, with docs links in every
  cell. Click a component to see live previews side by side.
- **Props and porting:** shared props (a button's click handler, a dialog's open state...) lined
  up under one name with each library's own spelling, plus a *Port between libraries* view that
  shows what to rename, what moves to another part, and what has no equivalent.
- **Tools:** focused packages (charts, toasts, maps, drag and drop, editors, Svelte 5 helpers) to
  use next to or instead of a UI library.
- **Live previews:** each preview renders in an isolated iframe with only that library's CSS,
  so you see its true default look.
- **Licenses and AI policy:** recorded per library with sources, and our contribution rules
  follow them.

## Quick start

```sh
pnpm install
pnpm dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Site and preview app on one dev server |
| `pnpm validate` | Data rules: docs links, licenses, AI policy, taxonomy |
| `pnpm check` | `svelte-check` / TypeScript |
| `pnpm build` | Static output in `dist/` (deployable to any static host) |
| `pnpm verify` | All of the above |
| `pnpm status` | Overview: counts, preview gaps, stale entries |
| `pnpm about <id>` | Everything about one library, tool or component |
| `pnpm changes` | What your branch changes in the data, compared with `main` |

More maintainer commands (update checks, link checks, scaffolding) are in
[docs/maintaining.md](docs/maintaining.md).

Requires Node 22+ and pnpm 10.

## Deployment

Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`. One-time setup:
**Settings → Pages → Build and deployment → Source: GitHub Actions**. To test a sub-path build
locally:

```sh
BASE_PATH=/SvelteUILibraryPicker pnpm build
```

## Tech

[SveltePress](https://github.com/SveltePress/sveltepress) (default theme) on SvelteKit 3,
Svelte 5 (runes), Vite 8 and `adapter-static`. Previews are a separate tiny Vite + Svelte app
in `previews/`; see [docs/architecture.md](docs/architecture.md).

## Contributing

We welcome small, focused contributions from people who check their own work: one library, tool,
preview set or fix per PR, starting from an issue that maintainers have labelled `pr-allowed`. AI
tools are fine to use, but a person reads the diff, checks the sources and answers review comments.

- Start with [CONTRIBUTING.md](CONTRIBUTING.md). Comment `/take` on an issue labelled
  `pr-allowed` to claim it. Everyone who has helped: [CONTRIBUTORS.md](CONTRIBUTORS.md).
- Agents (and the people driving them): [AGENTS.md](AGENTS.md). Claude Code, Gemini CLI and Copilot
  have small pointer files (`CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`), and
  Claude Code gets project skills in `.claude/skills/`.
- Open work: [docs/backlog.md](docs/backlog.md). Why things are the way they are:
  [docs/decisions.md](docs/decisions.md).

## License

The code in this repository is MIT licensed ([LICENSE](LICENSE)). Library names belong to their
owners, and each library stays under its own license, linked on its page.
