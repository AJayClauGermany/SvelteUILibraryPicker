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
| `chip` (interactive) | actions | Skeleton (Chips), M3 Svelte (ChipChooser, undocumented); currently folded into `badge` | [#19](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/19) |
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
| `input-group` | forms | Sveltestrap (InputGroup), shadcn-svelte (Input Group), Carbon (InputGroup, master only) | [#31](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/31) |
| `close-button` | actions | Flowbite Svelte (Close Button) | [#32](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/32) |
| `fullscreen` | utilities | SVAR Core (Fullscreen) | [#33](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/33) |
| `presence` | utilities | Ark UI and Zag.js (Presence: delays unmount for exit animations) | [#34](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/34) |
| `highlight` | data-display | Ark UI (Highlight) | [#35](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/35) |
| `format` helpers | utilities | Ark UI (Format Byte / Number / Time / Relative Time) | [#36](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/36) |
| `download-trigger` | utilities | Ark UI | [#37](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/37) |
| `client-only` / `lazy` | utilities | Ark UI (Client Only), Svelte UX (Lazy), Carbon (LazyMount, master only) | [#38](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/38) |
| `json-tree-view` | data-display | Ark UI (preview); currently a note under `tree-view` | [#39](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/39) |
| `toggletip` | overlays | Carbon (Toggletip) | [#40](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/40) |
| `overlay` | overlays | Svelte UX (Overlay) | [#41](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/41) |
| `effects` | utilities | Svelte UX (Shine, Tilt, Gooey) | [#42](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/42) |
| `storage` | utilities | Carbon (LocalStorage, SessionStorage) | [#43](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/43) |
| `spatial-menu` | navigation | Melt (WIP, no usage docs yet) | [#44](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/44) |
| `window` | layout | suggested by newer libraries; needs a survey first | [#45](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/45) |
| `places-autocomplete` | forms | suggested by newer libraries; needs a survey first | [#46](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/46) |
| chat components | (new category?) | shadcn-svelte (Message, Message Scroller, Bubble, Attachment, Marker, Trace, Questionnaire; plus an "AI Elements" docs section), Carbon (ChatLog, ChatButton on master; `@carbon/ai-chat` is a separate package) | [#47](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/47) |

Mapping follow-ups for ids that already exist:

- [#48](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/48) Flowbite Svelte's WYSIWYG plugin is not mapped to `rich-text-editor` yet.
- [#49](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/49) coss ui for Svelte has a `split-pane` component with no docs page yet; map it to `resizable`
  when one appears.
- [#50](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/50) RetroUI Svelte's registry also ships Chart, Data Table, Scroll Area and Sidebar, without docs
  pages yet; map them when pages appear.

## Libraries to consider

Found in the "What's new in Svelte" posts (January 2024 to October 2026) and npm, checked on
2026-11-04 and 2026-11-24.

**Waiting for a stable release or public docs:**

| Library | Package | Why it waits | Issue |
| --- | --- | --- | --- |
| Quaff (Material Design 3) | `@quaffui/quaff` 1.0.0-beta35 | prerelease | [#51](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/51) |
| FluentUI Svelte | `fluentui-svelte` 0.6.0 | README says the docs site is still being built | [#52](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/52) |
| MUKADE UI | `mukade-ui` 1.2.0 | docs site source not public, per-component URLs unverifiable | [#53](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/53) |
| Uniface Element | `@ticatec/uniface-element` 5.1.1 | no docs site; repo behind npm | [#54](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/54) |
| fox ui | `@foxui/core` 0.9.1 | README calls it a public alpha | [#55](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/55) |
| Trioxide | `@obelusfi/trioxide` 0.4.12 | work in progress, no LICENSE file | [#56](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/56) |
| Svelte Polaris | `svelte-polaris` 0.0.7 | 0.0.x and idle | [#57](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/57) |
| lomer-ui | `lomer-ui` 0.0.22 | 0.0.x; describes itself as not a component library | [#58](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/58) |
| Svelteit | | alpha only | [#59](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/59) |
| svelte-fui | | alpha, no docs site | [#60](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/60) |
| mielui | `@mielui/svelte` 0.4.0 | found via npm, not researched yet | [#61](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/61) |

**To review as a library:** [#62](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/62) `svelte-widgets` (svelte-widgets.janosh.dev, MIT, Svelte ^5.48.0), the
successor of `svelte-multiselect` with 30+ components.

**Not addable as they stand:** apple-svelte, Tark UI and Ionic Svelte (no LICENSE file), Atom
Forge UI (custom non-SPDX "Patron License"), Material Svelte by flenze (repo not found), Material
Svelte `material-svelte` (docs site down), daisy-svelte (docs site gone).

## Tools to consider

- [#63](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/63) A Svelte 5 motion library (spring and layout animations beyond `svelte/motion`).
- [#64](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/64) `@humanspeak/svelte-markdown` as a second markdown option (more recent releases than
  svelte-exmarkdown).
- [#65](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/65) A Shiki-based code-block package with real docs. None found on 2026-11-23 (`svelte-shiki` is from
  2020; `@shikijs/magic-move` is an animation package).
- Considered and waiting: `bigger-picture` ([#66](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/66); lightbox; README withdrew Svelte usage pending
  Svelte 5 checks), `canvas-confetti` ([#67](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/67); framework-agnostic).

## Entries to re-check

- [#68](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/68) **Svelte UX 2.0** (Svelte 5, runes, Tailwind 4) is in prerelease (`next` dist-tag). Update the
  entry and add previews when it's released, then drop its line in `preview-skips.ts`.
- [#69](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/69) **Carbon Components Svelte**: re-map the components its `master` docs already show (Card,
  SidePanel, Splitter, StarRating, Stepper, TagInput, Kbd, ConfirmModal, EmptyState, InlineEdit,
  TableOfContents, LayoutDirection, Countdown, Prose, Layer, ThemeZone, AILabel, ChatLog,
  ChatButton, CopyText, CssGrid, InputGroup, TooltipGroup, LazyMount) when 0.114.0 ships.
- [#70](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/70) **Kahi UI** is Deprecated because its README calls it unsupported and on indefinite hiatus. npm
  has no deprecation flag and the repo is not archived, so revisit if the notice changes.
- [#71](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/71) **Neodrag**: update when 3.0 is stable.
- **Quiet tools**, drop them if they stay idle: `@zerodevx/svelte-toast` ([#72](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/72); no release since
  2024-09, runs in legacy mode on Svelte 5), `svelte-echarts` ([#73](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/73); README-only docs, echarts peer still
  ^5 while ECharts is on 6.x, no release since 2025-04), svelte-i18n ([#74](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/74); last release 2024-10),
  PhotoSwipe ([#75](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/75); last release 2024-05, v6 in development), svelte-codemirror-editor ([#76](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/76); last release
  2025-10).
- **Versions to watch**: RetroUI Svelte's ([#77](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/77)) `package.json` says 0.8.0 while its latest tag is 0.9.3
  (recorded); neobrutalism-svelte ([#78](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/78)) has no tags, so its private version 0.0.1 is recorded.
- **Links to confirm from a normal browser**: the iconify.design docs URL and any llms.txt there ([#79](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/79));
  whether `https://svhe.onrender.com/llms.txt` is served ([#80](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/80)); whether `kamranahmedse/driver.js`
  redirects to `nilbuild/driver.js` ([#81](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/81)); shadcn-svelte-extras' `llms.txt` links to an older URL layout ([#82](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/82)).
- [#83](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/83) **License without an SPDX id**: `svelte-select` is recorded as `LicenseRef-svelte-select` (the
  text reads like the Copyfree Open Innovation License, unconfirmed). Decide how the site shows these.

## Previews

`pnpm coverage --todo` lists every preview that can still be added; this section is only for what
the command can't tell you.

- [#84](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/84) **svelte-headlessui (CaptainCodeman)** is store/action based and should run in the preview app.
- [#85](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/85) **More shared components**: grow per-library sets where several libraries share a component
  (select, combobox, date picker, table).
- **Tools without previews**: vaul-svelte ([#86](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/86); the installed Svelte 5 prerelease differs from the
  recorded 0.3.2), Floating UI's dropdown menu, hover card, combobox, context menu and menubar ([#87](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/87)).
- [#88](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/88) **Type hovers** are thin for libraries whose types don't resolve in twoslash's own TypeScript
  setup (or that ship none): options are per-library `compilerOptions`/`paths` for twoslash, or
  hand-written `customTypes`.
- [#89](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/89) **Props in type hovers**: the props tables could link to, or be checked against, the hovers.
- **Upstream workarounds to drop** when upstream fixes them: the resolver in
  `previews/vite.config.ts` for svelte-5-ui-lib's directory import (`from '..'`) ([#90](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/90)); the
  `@sveltepress/theme-default` patch ([#91](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/91); see [architecture.md](architecture.md#sveltepress-quirks-to-know)).

## Component props

- **Components without canonical props yet**: list ([#92](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/92)), breadcrumb ([#93](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/93)), navigation menu ([#94](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/94)), sidebar ([#95](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/95)), menubar ([#96](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/96)), context menu ([#97](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/97)), hover card ([#98](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/98)), command palette ([#99](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/99)), calendar ([#100](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/100)), file upload ([#101](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/101)), tags input ([#102](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/102)), PIN input ([#103](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/103)), rating ([#104](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/104)), color picker ([#105](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/105)), tree view ([#106](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/106)), carousel ([#107](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/107)), stepper ([#108](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/108)), skeleton ([#109](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/109)). The overlay and form ones would follow the
  patterns already in `props.ts`. One component per PR.
- **Possible upstream bugs** noticed while reading source (worth an issue upstream, not data here):
  Sveltestrap 7.1.0 `Input type="select"` renders nothing with `multiple` ([#110](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/110)); Bootstrap Svelte's
  Tooltip doc comment says `placement` defaults to `'right'` but the source sets no default ([#111](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/111)).

## Contributing without git

- [#112](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/112) **Web editor with Sveltia CMS.** Researched, not started: three blockers (data format, an OAuth
  server, linking PRs to issues, the last already handled by `contributions.yml`) and a suggested
  order of issues are in [web-editor.md](web-editor.md).

## Judgement calls worth a second look

From the 2026-11-04 pass, when most docs hosts were blocked and facts were checked against npm and
each repo's docs source:

- [#113](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/113) `@tailwindcss/vite` is recorded as optional for Skeleton, shadcn-svelte and Sivir UI, and not
  listed for Flowbite, Konsta or Kampsy, because their install guides set Tailwind up through
  `sv add tailwindcss` rather than naming the plugin.
- [#114](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/114) Konsta's Tailwind range (`4`) comes from its 5.0.0 changelog; the install docs don't state a major.
- [#115](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/115) M3 Svelte: `vite-plugin-functions-mixins` is an optional peer on npm but recorded as required,
  because the quick start always registers it and the components use its mixins.
- [#116](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/116) Svelte Material UI: `sass` comes in through `smui-theme`, so it's listed as optional.
- [#117](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/117) `semantic-colors` is borderline for Flowbite Svelte (only primary/secondary are theme roles).
  Kampsy UI was left out because its role variants map to fixed palette tokens per component.
- [#118](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/118) `accessibility` is borderline for Melt and Lily, and was not added for Flowbite, Konsta, SVAR,
  Sveltestrap, Svelte UX, Sivir UI or Svelte Material UI under the per-component bar.
- [#119](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/119) Several GitHub README anchors were derived from heading text, and the docs URLs for bits-ui,
  Ark UI, Skeleton, Flowbite Svelte, shadcn-svelte, Melt, Carbon, M3 Svelte, SVAR, Sveltestrap and
  Svelte UX were derived from docs source routing. A spot check from a normal browser is welcome.
- Link styles to know when checking: Ark UI uses `/svelte/docs/...` URLs (the site may open in
  another framework until the visitor switches); SVAR links go to live samples; M3 Svelte links to
  anchored demo cards (cards without controls link to the docs home); Sveltestrap points several
  form controls at its one `Input` page; svelte-mui and Vitamin Svelte docs are client-rendered
  (any path returns 200) and ui-svelte's are a Storybook, so their links were checked against
  route lists in source.
- [#120](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/120) Library quirks seen while adding previews (2026-11-25), possibly worth an upstream issue:
  YeSvelte's Alert and Toast hard-code a white background in dark mode; Framework7 9.3.0's
  datepicker throws without a `value`, its gauge defaults to black text in dark mode, and
  `framework7-svelte` imports `skeleton-elements` without declaring it; STDF's built-in texts
  default to Simplified Chinese unless wrapped in its ConfigProvider.
