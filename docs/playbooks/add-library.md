---
name: add-library
description: Add or update a Svelte UI library entry with verified facts, docs links, license and AI policy.
---

# Playbook: add or update a library

Works for any agent or human. Output: one file, `src/lib/data/libraries/<id>.ts`.

## 1. Check it belongs

- It's a Svelte UI component library (or builder/primitive set) with public docs.
- It isn't already listed (`pnpm about <name>` finds ids, names and package names).
- Old, idle, Svelte 3/4-only or archived libraries are welcome: the maintenance badge tells readers
  where they stand. A missing LICENSE file or missing public docs still rules a library out.
- Its install command points at something published. If the docs say `npx <name>` or
  `npm install <name>` and `npm view <name>` finds nothing, don't list it.
- If it only has to wait (prerelease, docs still being built), add it to `scripts/watchlist.js`
  instead, so `pnpm check:updates` reports when that changes.

## 2. Gather facts from primary sources

| Field | Source |
| --- | --- |
| `version`, `svelte.peerRange` | `npm view <pkg> version peerDependencies --json` |
| `svelte.supported` | Peer range. If there's none, check the repo's package.json, CI and changelog |
| `svelte.runes` | Read the component source (`$props()` vs `export let`) |
| `license` | The LICENSE file in the repo (SPDX id exactly as stated) |
| `docs`, `repository` | Package `homepage`/`repository` fields and the README |
| `components[].docs` | The docs site, or the docs source routing in the repo (e.g. `docs/content/components/x.md` gives `/docs/components/x`) |
| `dependencies` | `npm view <pkg>@<version> peerDependencies peerDependenciesMeta --json`, plus the install / getting-started and theming docs (Tailwind, UnoCSS, Sass, PostCSS, CSS framework, Vite plugins) |
| `features` | The docs and source, against the definitions in `featureInfo` in `schema.ts` (e.g. `semantic-colors` needs role-based color props the theme maps; `accessibility` needs keyboard/ARIA docs on most interactive components' pages) |
| `ai` | Look for `llms.txt`, MCP servers, `AGENTS.md`/`CLAUDE.md`, CONTRIBUTING sections on AI, and LICENSE terms |
| `maintenance` | `pnpm facts <id>` (npm release dates and `deprecated`, last commit, archived flag), plus the README and docs for an explicit deprecation notice |

If the docs site is unreachable: `git clone --depth 1 <repo>` into a temp dir and read the docs source.
**Never guess a URL.**

## 3. Write the file

Start from `pnpm new library <id> --package <npm-name>`: it writes the file with the npm facts
(version, peer range, license id, repository, latest release) filled in and a `TODO` for everything
else. `pnpm validate` fails until no `TODO` is left. Then follow `src/lib/data/schema.ts`:

- `description`: one sentence in your own words.
- `components`: map each documented component to a canonical id in `src/lib/data/components.ts`.
  Use one entry per id, choosing the closest match and noting alternatives in `notes`. If no id
  fits, add a generic one to `components.ts` (kebab-case, right category), or list the
  component in the PR description and `docs/backlog.md`.
- `dependencies`: packages the user adds to *their* project besides `svelte` and `packages`. Don't
  list the library's regular `dependencies` (npm installs those). Each item needs `kind`, `required`
  (does a basic install need it?) and a `source` URL. Use `[]` when nothing else is needed. If
  `styling` includes `tailwind`, list `tailwindcss` as required with its major in `range`. List
  `@tailwindcss/vite` only when the library's own setup docs tell you to install it.
- `ai.status`:
  - `welcomes`: an explicit pro-AI signal (llms.txt, MCP, agent skills, AI docs).
  - `no-statement`: you checked and found nothing.
  - `restricted`: they limit AI use of their project. Describe exactly what's limited.
  - Rules that only cover contributing to *their* repo go in `ai.upstreamContributing`.
- `maintenance`: `lastRelease` (newest npm version and date; for a registry, its newest tag),
  `lastCommit`, `archived: true` if the repo is archived, `checked` (today) and `sources`. Add
  `deprecated` only when the maintainers explicitly deprecated it or said it is unmaintained,
  never because it has been quiet. Keep these dates out of `notes`; the badge shows them.
- `lastVerified`: today's date (YYYY-MM-DD).

## 4. Verify

```sh
pnpm validate && pnpm check
pnpm about <id>          # read the entry back as a summary
pnpm check:links <id>    # every URL you recorded answers
pnpm check:updates <id>  # version and peer range match npm
```

To **update** an existing entry, start from `pnpm check:updates <id>`: it shows the newer release
and whether the Svelte peer range changed.

In the PR description, list how you verified each fact and anything you couldn't verify.
