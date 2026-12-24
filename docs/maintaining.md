# Maintaining the project

A guide for the people (and agents) who keep the data current. Most questions about the
project's state have a command that answers them, so you shouldn't need to read data files to
find out what's missing or stale. All commands are read-only unless they say otherwise.

## Quick answers

| Question | Command |
| --- | --- |
| How is the project doing overall? | `pnpm status` |
| What do we have on a library, tool or component? | `pnpm about <id>` (aliases work: `pnpm about modal`) |
| Which previews are still missing? | `pnpm coverage --todo` |
| Why does this entry lack a preview? | `pnpm coverage --why <id>` |
| Did a library release a new version? Did its Svelte support change? | `pnpm check:updates` |
| Are any docs links broken? | `pnpm check:links` (or `pnpm check:links <id>`) |
| Is the maintenance badge still right? | `pnpm facts <id>` (npm dates, last commit, archived) |
| Do the previews of a library still render? | `pnpm check:previews <id>` (add `--dark`, `--shots <dir>`) |
| Is my change valid? | `pnpm validate` (data rules), then `pnpm verify` before a PR |
| What does this branch or PR change in the data? | `pnpm changes` (or `pnpm changes <ref>`); then the [review playbook](playbooks/review-change.md) |
| I'm adding something new | `pnpm new library\|tool\|preview ...` (see below) |

`status`, `about`, `coverage`, `changes`, `check:updates` and `check:links` take `--json` (for
agents and scripts); `status`, `changes`, `check:updates` and `check:links` also take `--markdown`. `new` takes
`--dry-run`, and `check:previews` takes `--dark` and `--shots <dir>`.

## Reviewing pull requests

Use the [review playbook](playbooks/review-change.md). Each PR's CI job summary has the
`pnpm changes` report (entries, fields before and after, previews), and a warning annotation when
it touches more than one entry. Ask for a split rather than reviewing a large PR as one piece.
That includes your own: work through the `data-health` issue one entry per PR.

## Weekly issue triage

Contributions are paced by one label: **`pr-allowed`** means "a PR for this issue is welcome
now". Once a week, go through the open issues that don't have it (the `data-health` issue links
the search):

- **Ready and in scope**: add `pr-allowed`, plus `good first issue` or `help wanted` where it
  fits. Make sure the issue says what "done" looks like, sized for one small PR.
- **Too big**: split it into issues that are each one PR, then label those.
- **Not now, duplicate or out of scope**: close it with a short reason. When many issues come in,
  closing the ones you won't label soon keeps the list short; they can be reopened later.

The "Linked issue" check (`.github/workflows/pr-scope.yml`) fails on PRs that don't link a
`pr-allowed` issue. It skips PRs opened from a branch in this repository (people with write
access), PRs by owners, members and collaborators, and PRs that carry
`pr-allowed` themselves (add it to accept a PR that came without an issue). It re-runs when the
PR is edited or labelled; after you label the *issue*, re-run the check from the PR's Checks tab.
It is not a required check unless you make it one in branch protection.

The [Contributions workflow](../.github/workflows/contributions.yml) (logic in
`scripts/contributions.js`, rules in its `LIMITS` and `CLAIM_DAYS`) runs the rest of the process,
so contributors don't have to wait for a maintainer:

- **Claims.** `/take` on an open, unassigned `pr-allowed` issue assigns the commenter; `/release`
  unassigns them. First-time contributors (anyone else whose `author_association` isn't `CONTRIBUTOR`,
  i.e. without a commit in the repo) can hold one claim, returning contributors two. A daily run
  releases `/take` claims older than 7 days with no open PR from the claimer that links the issue.
  Assignments you make by hand are never released.
- **Maintainers have no limits**, for issues (backlog items included), PRs or claims. A maintainer
  is anyone with the triage role or higher on the repository. The script asks GitHub for the role,
  because `author_association` hides private organization membership.
- **Limits.** A new PR or issue that gives an outside author more than their limit (PRs: 1 for
  first-timers, 2 after; issues: 3) is closed with a comment. Bots and "Maintainer request" issues
  are exempt. It only runs on *opened*, so reopening a closed item lets it through.
- **Linking.** A new PR whose author holds exactly one claim gets `Closes #<n>` in its description.
  The "Linked issue" check also accepts a PR whose author holds a claim, since a workflow's edit
  doesn't re-run it.
- **Credit.** Every Monday, `.github/contributors.json` and `CONTRIBUTORS.md` are updated from
  merged PRs and issues closed as completed, reading only what changed since the last update. The
  result goes to the `automation/contributors` branch with a PR to merge when convenient. This
  needs "Allow GitHub Actions to create and approve pull requests" (Settings, Actions, General; in
  an organization, an owner must allow it in the organization's Actions settings first). Without
  it the branch is still pushed, and the run's summary links to open the PR yourself. Run it now from the
  Actions tab ("Run workflow" also runs the stale-claim check).

For a sudden wave of spam, GitHub's temporary interaction limits (repository Settings, Moderation
options) restrict who can open issues and PRs for up to six months.

Move open-ended issues (questions, ideas, "should we...") to Discussions with "Convert to
discussion" in the issue's sidebar, and open an issue from a discussion once it has a concrete,
one-PR outcome.

The weekly health workflow creates the labels this process uses (`pr-allowed`,
`good first issue`, `help wanted`, `site`, `data-health`, and `library-request`, `data` and
`maintainer-request`, which the issue forms set). A form only applies labels that already exist, so
run the workflow once by hand on a new fork or repository.

## The weekly routine

The [Data health workflow](../.github/workflows/health.yml) runs every Monday and keeps one open
issue labelled `data-health` up to date. Nothing is changed automatically: the issue is a to-do
list. You can run it by hand from the Actions tab, or run the same commands locally.

How to act on each kind of finding:

| Finding | What to do |
| --- | --- |
| **Update** (`check:updates`): a newer release than the data records | Re-check the entry against the new version with the [library playbook](playbooks/add-library.md): `version`, `svelte.peerRange`, new or removed components, then `lastVerified`. If the entry has previews, bump its devDependency to the same exact version and run `pnpm check:previews <id>`. A patch release rarely changes anything we record, so those are listed as `info`. |
| **Waiting** (`check:updates`, kind `waiting`): a library on [`scripts/watchlist.js`](../scripts/watchlist.js) published something new | See whether the reason it waits still holds. If so, update `seen` and `checked` there. If not, open an issue to add it, and remove it from the watchlist in that PR. |
| **Peer range changed** in the newer release | Svelte support may have changed: update `svelte.supported` too. |
| **Data error** (`check:updates`): our `peerRange` differs from npm's for the recorded version, or npm doesn't have the recorded version | A real mistake in the data. Fix it from `npm view <pkg>@<version> peerDependencies`. |
| **Deprecated on npm** | Read the message and the README, then record `maintenance.deprecated` in your own words (see the playbook). |
| **Broken link** (`check:links`) | Find the new page in the official docs (never guess). If the component was removed upstream, remove it from the entry. |
| **Blocked / error link** | Usually bot protection or a hiccup. Open it in a browser before changing anything. |
| **Stale entry** (`status`): `lastVerified` or `maintenance.checked` older than 90 days | Re-check the entry, or at least run `pnpm facts <id>` and refresh `maintenance`. |
| **Version pin drift** (`status`): a preview runs a different version than the data records | Align `package.json` with the entry's `version` (exact, no `^`). |

## Preview gaps

Every component a library or tool lists is in one of five states, shown by `pnpm coverage` and
`pnpm about <id>`:

- **done**: `previews/src/<id>/<component>.svelte` exists.
- **to do**: nothing stops it; this is real work waiting.
- **skipped**: left out on purpose. The reason is in
  [`src/lib/data/preview-skips.ts`](../src/lib/data/preview-skips.ts), the only place reasons are
  kept. Delete a line when its reason stops being true (e.g. a library ships Svelte 5 support);
  the component then shows up as to do.
- **blocked**: the entry's `ai.status` is `restricted` or `unreviewed`, so no previews at all.
- **non-visual**: renders nothing on its own (portal, focus trap...).

`pnpm validate` keeps the skip list honest: it fails when a skip names a component the entry
doesn't list, or one that already has a preview.

## Starting new work

`pnpm new` writes a starting file, so you never begin from a blank page or a copy of another
entry:

```sh
pnpm new library my-kit --package my-kit       # src/lib/data/libraries/my-kit.ts
pnpm new tool my-chart --package my-chart      # src/lib/data/tools/my-chart.ts
pnpm new preview bits-ui slider                # previews/src/bits-ui/slider.svelte
```

Library and tool files are prefilled from npm (version, peer range, license id, repository,
release date). Everything that needs reading the docs is a `TODO` string, and `pnpm validate`
fails until no `TODO` is left. Preview files get the header comment with the component's docs URL
and the imports every other preview of that library shares; the command also prints the install
and check commands you need next. Add `--dry-run` to see the file first.

## What runs where

| When | What | Where |
| --- | --- | --- |
| Every PR and push to `main` | `pnpm validate`, `pnpm check`, `pnpm build`, and `pnpm status` in the job summary | [ci.yml](../.github/workflows/ci.yml) |
| Every PR | `pnpm changes` in the job summary, with a warning when it touches more than one entry | [ci.yml](../.github/workflows/ci.yml) |
| Every push to `main` | Build and deploy to GitHub Pages | [deploy.yml](../.github/workflows/deploy.yml) |
| Every PR (opened, edited, labelled) | Links an issue labelled `pr-allowed`, unless a maintainer opened it | [pr-scope.yml](../.github/workflows/pr-scope.yml) |
| Every `/take` or `/release` comment on an issue | Claims or releases the issue | [contributions.yml](../.github/workflows/contributions.yml) |
| Every new PR or issue | Closes it if its outside author is over the limit; links a new PR to its author's claimed issue | [contributions.yml](../.github/workflows/contributions.yml) |
| Daily | Releases `/take` claims older than 7 days without a PR | [contributions.yml](../.github/workflows/contributions.yml) |
| Mondays, or by hand | Updates `CONTRIBUTORS.md` on the `automation/contributors` branch, with a PR | [contributions.yml](../.github/workflows/contributions.yml) |
| Mondays, or by hand | `check:updates`, `check:links`, `status` into the `data-health` issue, a link to the issues waiting for triage, and the process labels | [health.yml](../.github/workflows/health.yml) |

## Where to change what

| To change | Edit |
| --- | --- |
| Facts about one library or tool | `src/lib/data/libraries/<id>.ts` or `src/lib/data/tools/<id>.ts` (`pnpm about <id>` prints the path) |
| The list of component types | `src/lib/data/components.ts` |
| Canonical props and porting conventions | `src/lib/data/props.ts` ([props playbook](playbooks/add-props.md)) |
| What fields an entry has, and their rules | `src/lib/data/schema.ts` (types) and `src/lib/data/validate.test.ts` (rules) |
| A live preview | `previews/src/<id>/<component>.svelte` ([preview playbook](playbooks/add-preview.md)) |
| Why a preview is missing | `src/lib/data/preview-skips.ts` |
| Libraries we are waiting for | `scripts/watchlist.js` |
| Light/dark switches for previews | `previews/theme.svelte.ts` |
| Site pages and layout | `src/routes/`, `src/lib/components/` ([architecture](architecture.md)) |
| The maintainer commands | `scripts/` (shared helpers in `scripts/lib/`) |

## Limits worth knowing

- `check:links` can't see a wrong `#fragment`, and docs sites that render client-side answer 200 for
  any path; [backlog.md](backlog.md) lists the entries where that applies.
- `check:updates` only looks at each entry's first package. For copy-paste registries (shadcn-style)
  it compares the newest version tag in the repository instead; registries without tags are skipped,
  so check those with `pnpm facts <id>`.
- None of the commands decide anything for you. They point at what to re-check; the facts still
  come from the official docs, npm and the repository.
