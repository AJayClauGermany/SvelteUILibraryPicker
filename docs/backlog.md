# Backlog

Open work, grouped by kind. Each bullet is meant to be one issue and one PR. These are leads, not
facts: re-check the official docs before acting on one. Settled questions (what we list, how
previews work, why something is left out) are in [decisions.md](decisions.md). For what is missing
or stale right now, the commands are more current than this file: `pnpm status`,
`pnpm coverage --todo`, `pnpm check:updates` and the weekly `data-health` issue.

Items with an issue link already have an issue (all labelled
[`from-backlog`](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues?q=label%3Afrom-backlog));
work from the issue. Items without one have no issue yet: open one with a template first. When you
take an item, remove its line here in your PR.

## Component ids to add

Each exists in at least one library but has no canonical id. To fix one: add the id to
`src/lib/data/components.ts`, then map the libraries that have it (with verified docs URLs; most
are already mentioned in the `notes` of a nearby entry). One id per PR.

| Suggested id | Category | Seen in | Issue |
| --- | --- | --- | --- |
| `segmented-control` | actions | Ark UI (Segment Group), Skeleton (Segmented Control); currently folded into `toggle-group` | [#18](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/18) |
| `progress-circular` | feedback | Ark UI, Skeleton, Flowbite (Progressradial); currently a note under `progress` | [#20](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/20) |
| `banner` | feedback | Flowbite Svelte (Banner) | [#21](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/21) |
| `page-header` | layout | Carbon (PageHeader) | [#22](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/22) |
| `description-list` | data-display | Carbon (DescriptionList, StructuredList) | [#23](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/23) |
| `content-switcher` | navigation | Carbon (ContentSwitcher) | [#24](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/24) |
| `step-indicator` | navigation | Flowbite Svelte (Step Indicator); currently a note under `stepper` | [#25](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/25) |
| `kanban` | data-display | Flowbite Svelte (Kanban Board) | [#26](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/26) |
| `masonry` | layout | Flowbite Svelte (Virtual Masonry) | [#27](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/27) |
| `video` | data-display | Flowbite Svelte (Video) | [#28](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/28) |
| `device-mockup` | data-display | Flowbite Svelte (Device Mockups) | [#29](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/29) |
| `floating-label` | forms | Flowbite Svelte (Floating Label); currently a note under `input` | [#30](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/30) |
| `input-group` | forms | Sveltestrap (InputGroup), shadcn-svelte (Input Group), Carbon (InputGroup) | [#31](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/31) |
| `close-button` | actions | Flowbite Svelte (Close Button) | [#32](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/32) |
| `fullscreen` | utilities | SVAR Core (Fullscreen) | [#33](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/33) |
| `presence` | utilities | Ark UI and Zag.js (Presence: delays unmount for exit animations) | [#34](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/34) |
| `highlight` | data-display | Ark UI (Highlight) | [#35](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/35) |
| `download-trigger` | utilities | Ark UI | [#37](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/37) |
| `json-tree-view` | data-display | Ark UI (preview); currently a note under `tree-view` | [#39](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/39) |
| `toggletip` | overlays | Carbon (Toggletip) | [#40](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/40) |
| `questionnaire` | forms | shadcn-svelte and coss ui for Svelte (Questionnaire); no issue yet | |

## Entries to re-check

`pnpm check:updates` reports these by itself when something moves, so none of them needs an open
issue: Svelte UX 2.0 and Neodrag 3 when they leave prerelease, registries when they tag a release,
and the libraries we are waiting for ([`scripts/watchlist.js`](../scripts/watchlist.js)).

## Previews

`pnpm coverage --todo` lists every preview that can still be added; this section is only for what
the command can't tell you.

- [#84](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/84) **svelte-headlessui (CaptainCodeman)** is store/action based and should run in the preview app.
- [#87](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/87) **Floating UI's dropdown menu and context menu** can still get previews (the other three have a
  reason in `preview-skips.ts`).
- **The December 2026 entries** (mielui, Astryx, svelte-widgets, Material Svelte, Bref UI, Trioxide
  and the new tools) have no previews yet. One library's first set per PR; no issues yet.
- [#88](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/88) **Type hovers** are thin for some libraries. Checked on 2026-12-24: the share of hovers that
  say `any` was 158 of 196 for Konsta, 84 of 120 for Flowbite Svelte, 42 of 109 for Bits UI, 3 of 72
  for Carbon and 0 of 80 for M3 Svelte. Bundler module resolution and the `svelte` condition change
  nothing, so what is left to try is `paths` or hand-written `customTypes` for one library at a time.

## Component props

- **Components without canonical props yet**: list ([#92](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/92)), breadcrumb ([#93](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/93)), navigation menu ([#94](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/94)), sidebar ([#95](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/95)), menubar ([#96](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/96)), context menu ([#97](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/97)), hover card ([#98](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/98)), command palette ([#99](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/99)), calendar ([#100](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/100)), file upload ([#101](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/101)), tags input ([#102](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/102)), PIN input ([#103](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/103)), rating ([#104](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/104)), color picker ([#105](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/105)), tree view ([#106](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/106)), carousel ([#107](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/107)), stepper ([#108](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/108)), skeleton ([#109](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/109)). The overlay and form ones would follow the
  patterns already in `props.ts`. One component per PR.

## Contributing without git

- [#112](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/112) **Web editor with Sveltia CMS.** Researched, not started: three blockers (data format, an OAuth
  server, linking PRs to issues, the last already handled by `contributions.yml`) and a suggested
  order of issues are in [web-editor.md](web-editor.md).

## Link styles to know when checking

- Ark UI uses `/svelte/docs/...` URLs (the site may open in another framework until the visitor
  switches); SVAR links go to live samples; M3 Svelte links to anchored demo cards (cards without
  controls link to the docs home); Sveltestrap points several form controls at its one `Input` page.
- svelte-mui and Vitamin Svelte docs are client-rendered (any path returns 200) and ui-svelte's are a
  Storybook, so their links were checked against route lists in source.
- Every docs URL with a `#fragment` was checked against the rendered headings on 2026-12-24, except
  for Perfect Things UI and SVAR, whose fragments are routes of a single-page app.
