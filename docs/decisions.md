# Decisions

Why the project does things the way it does. Each entry is a settled question with its date and
reason, so contributors (and agents) don't have to argue it again. To change one, open an issue
that says what changed since the decision was made. Open work lives in [backlog.md](backlog.md).

## Scope and sources

- **We are a secondary source** (2026-11-03). Every library, tool and component links to its
  official docs; facts come from npm, the repo and the docs only; text is in our own words. Rules 1
  to 3 in [AGENTS.md](../AGENTS.md), enforced in part by `pnpm validate`.
- **No rankings** (2026-11-03). The site helps people shortlist, it doesn't choose for them.
- **Undocumented exports are left out** (2026-11-04). Without a docs page there is no deep link to
  give, e.g. Svelte UX `Kbd`, Sveltestrap `Portal`, M3 Svelte `ChipChooser`, Ark UI `Portal`.
  A page that is only a stub counts as undocumented (Melt's Spatial Menu).
- **Guides and recipes aren't components** (2026-11-04). Skeleton's Code Block, Table of Contents,
  Alerts, Breadcrumbs, Light Switch and Clipboard cookbook pages are docs recipes, not shipped
  components, so they aren't mapped. Revisit only if the taxonomy ever lists recipes.
- **Entries follow the npm release, not the docs branch** (2026-11-04). Docs sites deployed from the
  main branch can show components the published version doesn't export; the entry lists what the
  release ships. (Carbon's docs ran ahead like this until 0.114; Sivir UI's Chart page does now.)
- **When docs hosts are blocked, read the docs source** (2026-11-04). URLs may be derived from the
  routing of the docs site in a shallow clone of the repo, and the PR says so. Never guess.
- **`@tailwindcss/vite` is listed only when the library names it** (2026-12-24): its own install or
  setup docs must tell you to install the plugin (Skeleton, STDF). When a guide sets Tailwind up with
  `sv add tailwindcss`, the `tailwindcss` dependency already says what you need.
- **`accessibility` needs per-component docs on most pages** (2026-12-24): keyboard support or
  WAI-ARIA patterns described on the pages of most interactive components. Melt clears it; Lily and
  Flowbite Svelte mention them on a minority of pages, so they don't carry the tag. It says what is
  documented, not how accessible the components are.
- **`semantic-colors` needs roles the theme can remap** (2026-12-24). Two are enough (Flowbite
  Svelte's primary and secondary); role-named variants tied to fixed colors aren't (Kampsy UI).
- **Licenses without an SPDX id show as "Custom license"** (2026-12-24). The data keeps
  `LicenseRef-<id>` and a note on what the text says (`svelte-select`); we don't match it to a
  similar license ourselves.
- **`lastVerified` means the whole entry was re-checked** (2026-11-22). A pass that only checks
  props or one field leaves it alone.

## What gets listed

- **shadcn-style registries are libraries** (2026-11-04). They have no npm package of their own, so
  `packages` holds the install CLI (`shadcn-svelte`, `jsrepo`), `version` is the registry's own
  release or repo version, `styling` includes `copy-paste`, and `notes` says how it installs.
- **Old, idle and archived libraries are listed** (2026-11-24), each with a maintenance badge
  (Active, Quiet, Legacy, Deprecated), for reference and migration planning. Being old, idle,
  Svelte 3/4-only or archived is not a reason to leave a library out. A missing LICENSE file or
  missing public docs still is. Notes from that pass: [legacy-libraries.md](legacy-libraries.md).
- **"Deprecated" needs an explicit notice** (2026-11-24): an npm deprecation, an archived repo
  with a notice, or a README that says the project is unmaintained. Being quiet is not enough;
  a "bug fixes only" freeze is Legacy, not Deprecated.
- **Prereleases wait** unless the library's own install docs use them (2026-11-04). YeSvelte
  records its `next` dist-tag for that reason; Svelte UX 2.0 waits for a stable release.
- **Single-purpose packages are tools, not libraries** (2026-11-06). Charts, toasts, drawers, data
  tables, editors and building blocks (positioning, dates, forms) live in `src/lib/data/tools/`.
  Libraries for other frameworks (AgnosticUI, FlyonUI, daisyUI) aren't listed at all.
- **Waiting libraries go on a watchlist, not in issues** (2026-12-24). A library without a stable
  release, public docs or a published package is recorded in
  [`scripts/watchlist.js`](../scripts/watchlist.js), and `pnpm check:updates` says when npm has
  something new.
- **An install command must point at a published package** (2026-12-24). Sina UI's docs say
  `npx sinaui`, but that name isn't registered on npm, so anyone could claim it. It waits until its
  maintainers publish it.
- **Quiet tools stay listed** (2026-12-24), like libraries: the maintenance badge tells readers, so
  there is no need to drop svelte-toast, svelte-echarts, svelte-i18n, PhotoSwipe or
  svelte-codemirror-editor for being idle.
- **Developer tooling, runtimes, apps and page blocks aren't listed** (2026-12-24): editor
  extensions, language servers, reporters, devtools, alternative renderers and sets of ready-made page
  sections are not components you build a UI from. From the December 2026 "What's new in Svelte" post
  that leaves out svelte-zukan, svelte-check-reporter, sphere-plugin, svelte-language-server-rs,
  zed-svelte-rs, Svelte DevTools, gpuix-svelte, Valence, OpenWorkers Embed, hitSlop, Svelte Efferd
  and sv-chan. Hasta was left out because we found no public repository or package.
- **Not listed after a review** (2026-12-24): Svelteit (alpha since 2020), Svelte Polaris (no LICENSE
  file, 0.0.x), lomer-ui (calls itself not a component library, no docs site), `bigger-picture`
  (its README withdrew Svelte usage), `canvas-confetti` (framework-agnostic, no Svelte docs; we list
  svelte-confetti) and `svelte-shiki` (from 2020). Earlier passes left out apple-svelte, Tark UI and
  Ionic Svelte (no LICENSE file), Atom Forge UI (custom "Patron License"), Material Svelte by flenze
  (repo gone), the `material-svelte` npm package (docs site down) and daisy-svelte (docs site gone).
  Open an issue if one of these reasons stops being true.
- **`floating-panel` covers windows** (2026-12-24). Draggable app windows are an alias, not an id.
- **Tools may fill gaps** (2026-11-22). A tool can map to a component no tracked library provides
  (maps, drag and drop...), and general `utility` helpers (runed, svelte-toolbelt) may map to none.

## Previews

- **Previews show default styling only** (2026-11-03): the library's theme exactly as its install
  guide sets it up, a minimal example of our own, and no styles of ours. Headless libraries are
  shown unstyled on purpose. Details in [previews.md](previews.md).
- **Previews are a separate app** (2026-11-03) rendered in iframes, so the site's CSS can't leak
  in. See [architecture.md](architecture.md#why-previews-are-a-separate-app).
- **No previews or generated content for `restricted` or `unreviewed` libraries** (2026-11-03).
  We respect a library's stance on AI; `pnpm validate` enforces it.
- **Preview packages are pinned to the version the entry records** (2026-11-24, checked by `pnpm status`), so a preview
  shows what the data describes.
- **Why a preview is missing lives in one file** (2026-11-24):
  [`src/lib/data/preview-skips.ts`](../src/lib/data/preview-skips.ts), checked by `pnpm validate`.
- **Render checks, not screenshot tests** (2026-11-04). Fonts, third-party assets and animation
  timing make pixel comparisons flaky in CI, and a tolerant comparison may miss real regressions.
  `pnpm check:previews` opens each preview in headless Chromium and fails on errors or empty
  renders. Revisit with a plan for deterministic rendering (bundled fonts, blocked network,
  disabled animations).
- **Type hovers without diagnostics** (2026-11-08). Twoslash runs with `noErrors`, because its
  TypeScript setup doesn't resolve every library's types the way the real build does.
- **Props tables don't link to type hovers** (2026-12-24). The hovers are too uneven to check a table
  against; each `api` block names its `source` instead.

## Props and porting

- **Canonical props only for components where libraries agree** (2026-11-22). Card and table vary
  too much for a short shared list.
- **No value mapping for choice props** (2026-11-22). Saying which variant in one library is "the
  same" as another's is a judgement call, not a fact. Revisit only with a clear rule.

## Contributions

- **Small, human-reviewed PRs** (2026-11-27). One library, tool, preview set, component id, fix or
  page per PR, starting from an issue that a maintainer has labelled `pr-allowed` in the weekly
  triage. Problems found outside a PR's scope become a PR comment and a new issue, not more changes
  in the same PR. Small units keep the project open to more contributors and easy to review. AI tools are welcome as tools, but a person reads the diff,
  checks the sources and answers review comments; PRs opened by an agent on its own are closed.
  See [CONTRIBUTING.md](../CONTRIBUTING.md).
- **Small PRs are for maintainers too** (2026-12-24). The December 2026 update
  ([issue 123](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/123)) was the last
  sweeping one. From then on maintainers work through the `data-health` issue one entry per PR, like
  everyone else; only the limits on open items don't apply to them.
- **Issues are actionable, discussions are open-ended** (2026-12-06). An issue is one concrete
  change that someone (or an agent) can finish in one PR; questions, ideas and direction go to
  GitHub Discussions until they settle into an issue. Blank issues stay off, and the issue chooser
  links to Discussions.
- **Issues are a complete contribution** (2026-12-06). People who don't use git can report a fact
  with its source through the issue forms; a maintainer or contributor makes the PR.
- **Open items are capped per contributor** (2026-12-06). Until their first merged PR, a person
  can hold 1 claimed issue and 1 open PR; after that, 2 of each. Everyone can have 3 open issues.
  Maintainers (anyone with the triage role or higher) have no limits, so they can't get stuck and
  can file the whole backlog as issues. Enforced by
  [contributions.yml](../.github/workflows/contributions.yml). Volume is the risk once AI tools
  make writing cheap; a cap keeps review possible without judging who used what, and stops mass
  claiming by people or their agents.
- **Issues are claimed with `/take`, for 7 days** (2026-12-06). Assignment shows an issue is taken;
  a claim without a PR after 7 days is released automatically, so abandoned claims don't block
  anyone. A maintainer's manual assignment never expires.
- **Credit is automatic** (2026-12-06). `CONTRIBUTORS.md` is rebuilt weekly from merged PRs and
  issues closed as completed, alphabetically and without counts (no rankings). It arrives as a PR
  from a bot branch, so `main` only changes when a maintainer merges.
