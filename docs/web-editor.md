# Web editor (Sveltia CMS): research notes

Notes from an evaluation on 2026-12-06, so the follow-up can start from here instead of redoing
the research. Nothing here is decided yet: it is open work in [backlog.md](backlog.md). Re-check the
Sveltia docs before acting, since the project releases several times a week.

## Goal

Let people contribute data fixes from a browser form, without cloning the repo or using git, while
keeping the existing process: a claimed `pr-allowed` issue, one entry per PR, CI checks, human
review. The claim, limit and auto-link automation this relies on already exists
([contributions.yml](../.github/workflows/contributions.yml), CONTRIBUTING "Claiming an issue").

## What Sveltia CMS is

- A Git-based headless CMS that runs entirely in the browser, MIT licensed, npm package
  `@sveltia/cms` (5.x at the time). It presents itself as the successor to Netlify CMS / Decap CMS
  and reads their configuration. [sveltiacms.app](https://sveltiacms.app/)
- Install: an `admin/` folder with `index.html` (one `<script>` tag) and `config.yml`. For
  SvelteKit that is `static/admin/`, served at `/admin/` (here `/SvelteUILibraryPicker/admin/`
  under the Pages base path). The docs warn against mounting it in a framework page such as
  `+page.svelte`. [Start](https://sveltiacms.app/docs/start)
- The CDN build loads fonts and translations from jsDelivr and UNPKG; it can also be built from
  npm with Vite and self-hosted. [Releases](https://sveltiacms.app/docs/releases)
- It ships an `llms.txt`, an MCP server and an agent skill for working with it (home page;
  [working with AI](https://sveltiacms.app/docs/working-with-ai) not read yet).

## Three blockers and how to clear them

### 1. Data format (the big one)

Sveltia reads and writes Markdown front matter, YAML, JSON and TOML, not TypeScript.
[Formats](https://sveltiacms.app/docs/collections/entries/formats)

Our entries are `src/lib/data/libraries/<id>.ts` (55) and `src/lib/data/tools/<id>.ts` (52), each
`export default defineLibrary({...})` / `defineTool({...})`. As of this note:

- **Comments:** 73 of the 107 files have line comments (251 lines), mostly provenance ("every
  page fetched live on …"). Any CMS save rewrites the whole file and drops them. Move them into a
  data field first (for example `sourceNotes: string[]` on the entry, or `notes` on a component)
  in `schema.ts`, so the information survives.
- **Shorthand:** all 55 library files (no tool files) declare top-level constants for base URLs
  (`const c`, `site`, `repo`, `d`, `src`, …) used in template literals. These have to be expanded
  to full URLs.
- **`api.props`** (props per component) is an object with arbitrary keys whose values are objects
  or `null`. Sveltia has no field for a dictionary of objects (Object has fixed keys; KeyValue is
  text to text; Map is geographic). Leave `api` out of the form: Sveltia writes back values it read
  but has no field for ("written back unchanged unless they are edited",
  [data output](https://sveltiacms.app/docs/data-output)). **Test** that this holds for keys
  inside list items (each entry of `components`), not only at the top level.

Two ways to convert:

- **A. JSON (or YAML) files.** `libraries/<id>.json`, loaded with
  `import.meta.glob('./libraries/*.json')` in `src/lib/data/index.ts`. Type checking at edit time
  is lost, but `pnpm validate` already checks the data at runtime. Set
  `output.json.indent_style: tab` to match the repo style
  ([data output](https://sveltiacms.app/docs/data-output)); key order follows the order of fields
  in the config.
- **B. Keep `.ts`, make the body pure JSON.** `export default defineLibrary({ ...JSON... })` with an
  import line, read and written by a custom format:
  `CMS.registerCustomFormat(name, extension, { fromFile, toFile })`
  ([file formats API](https://sveltiacms.app/docs/api/file-formats)). Keeps `defineLibrary` type
  checks; the parser has to be strict about the wrapper, since our `toFile` controls the output.

Either way, also update:

- `scripts/new.js`, which writes the `.ts` template (its `// TODO` comments must become `'TODO'`
  string values, which `pnpm validate` already rejects).
- `src/lib/data/index.ts` (the glob), and anything else that assumes `.ts` paths: `pnpm about`
  prints the file path; `scripts/changes.js` loads the base ref through `index.ts`, so it should
  keep working across the conversion, but check it.
- The playbooks and `AGENTS.md`, which describe `export default defineLibrary({...})`.

Do the conversion in its own PR with a script, and check that `pnpm changes` reports no value
changes.

### 2. Login

- The GitHub backend needs write access, **unless Open Authoring is on**: contributors without
  access then work in a fork and "Send for review" opens a PR. It requires
  `publish_mode: editorial_workflow`. [GitHub backend](https://sveltiacms.app/docs/backends/github),
  [Open Authoring](https://sveltiacms.app/docs/workflows/open)
- Contributors still need a GitHub account. What they skip is git.
- A static site on GitHub Pages can't do the OAuth exchange, so it needs a small OAuth server.
  Options:
  - **[Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth)** on Cloudflare
    Workers (the only host its README documents). Env: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`,
    `ALLOWED_DOMAINS` (anti-abuse; set it to the Pages domain). Callback: `<worker URL>/callback`.
    **Open Authoring doesn't work with a GitHub App**, so register a classic **OAuth App**; the
    README recommends GitHub Apps and only says OAuth Apps still work ("no longer documented").
  - Netlify as the OAuth provider (the default when `base_url` is unset), or a third-party
    Decap-compatible OAuth client (not reviewed by Sveltia).
  - No server: each contributor signs in with a personal access token (a classic token with
    `public_repo`; fine-grained tokens can't act on someone else's repo). Works, but is not
    friendly for non-technical people.
  - [Sveltia CMS Additions](https://sveltiacms.app/docs/additions) (accounts without GitHub) is
    meant for a site's own editors with roles, not open contributions. Not evaluated further.
- Set `auth_scope: public_repo`; the default `repo` scope grants access to all of a contributor's
  private repositories. [Open Authoring](https://sveltiacms.app/docs/workflows/open)
- The repository is public and owned by an organization, which is what Open Authoring needs
  (read-only collaborators on a *private personal* repo can't use it).

### 3. Linking the PR to the issue

- Sveltia can't set the PR body. The PR title is the commit message, which contributors can edit
  with `prompt_commit_messages`, and `commit_messages.openAuthoring` can template it (placeholders
  include `{{message}}` and `{{author-login}}`). Its event hooks (`preSave`, `prePublish`…) can
  change entry data only, not PR text. [Backends](https://sveltiacms.app/docs/backends),
  [events API](https://sveltiacms.app/docs/api/events)
- **Already solved on the GitHub side** by `contributions.yml`: a new PR whose author holds one
  claimed issue gets `Closes #<n>`, and the "Linked issue" check accepts a PR whose author holds a
  claim. So the contributor flow is: `/take` the issue, edit in the CMS, "Send for review".
- Open Authoring branches are named `cms/<fork owner>/<fork name>/<collection>/<slug>`, and each
  entry gets its own PR, which matches the one-entry-per-PR rule.

## Sketch of the config (untested)

```yaml
# static/admin/config.yml
backend:
  name: github
  repo: AJayClauGermany/SvelteUILibraryPicker
  branch: main
  open_authoring: true
  auth_scope: public_repo
  base_url: https://<worker>.workers.dev   # the authenticator
publish_mode: editorial_workflow
output:
  json: { indent_style: tab }
collections:
  - name: libraries
    label: Libraries
    folder: src/lib/data/libraries
    format: json          # or the custom format name (option B)
    create: false         # new libraries go through an issue and the add-library playbook
    delete: false
    identifier_field: id
    fields:               # simple fields only; `api` and other nested data stay out of the form
      - { name: id, widget: string, readonly: true }
      - { name: name, widget: string }
      - { name: description, widget: text }
      - { name: docs, widget: string, type: url }
      - { name: version, widget: string }
      - { name: lastVerified, widget: datetime, time_format: false }
      # … mirror schema.ts; `required`, `pattern` and min/max exist for validation
  # tools: the same, folder src/lib/data/tools
```

Field types, validation options (`required`, `pattern`, `minlength`/`maxlength`, `min`/`max`,
`unique`) and nesting (Lists of Objects, Objects that contain Lists) are on the
[fields](https://sveltiacms.app/docs/fields) pages.

## Things to know

- `pnpm verify` doesn't run in the browser; CI runs it on the PR. If the repo requires approval for
  first-time contributors' workflow runs, a maintainer clicks "Approve and run" first.
- Contributors can't upload to the asset library or reorder entries under Open Authoring.
- Required fields aren't enforced on drafts unless `allow_incomplete_drafts: false`.
- The admin page lives on the public site; with `ALLOWED_DOMAINS` set, the authenticator only
  serves that domain.

## Still unverified

- Unknown keys inside list items survive a save (blocker 1).
- The exact current release and whether anything above changed since 2026-12-06.
- Sveltia's [working with AI](https://sveltiacms.app/docs/working-with-ai) and
  [i18n](https://sveltiacms.app/docs/i18n) pages were not read; i18n isn't needed here.
- How Sveltia behaves with our largest entries (Flowbite, Ark UI) in the editor.

## Suggested issues, in order

1. **Move data-file comments into fields** (`schema.ts`, all entries; maintainer-run, one PR).
2. **Convert entries to a CMS-readable format** (option A or B above; script, `index.ts`,
   `scripts/new.js`, docs). Decide A or B in the issue first.
3. **Deploy the authenticator** (maintainer: Cloudflare account, OAuth App, `ALLOWED_DOMAINS`).
4. **Add `static/admin/`** with the config for simple fields, then test the full flow with a
   non-maintainer account: `/take` → edit → Send for review → CI → merge.
5. **Document the browser path** in CONTRIBUTING ("No git? You can still help").
