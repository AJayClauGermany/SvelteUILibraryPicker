# Contributing

Thanks for helping. This site is a curated, secondary source: people use it to shortlist a
library and then go to the official docs. That only works if every fact is checked and every
change is easy to review, so we favour **small, focused contributions from people who have
checked their work themselves**.

## No git? You can still help

You don't need to clone the repo or open a pull request to contribute. Spotted a wrong version, a
broken link or a missing library? [Open an issue](https://github.com/AJayClauGermany/SvelteUILibraryPicker/issues/new/choose):
the forms ask for what's wrong and a source, and a maintainer or another contributor turns a clear
issue into the change. A precise issue with a link we can open is a complete contribution.

## Issues or discussions?

- **Issues** are for one concrete, checkable change: this fact is wrong (here's the source), add
  this library, this page is broken. Someone should be able to pick it up and finish it in one
  small PR. Issues are also what agents and scripts work from, so they need to be specific.
- **[Discussions](https://github.com/AJayClauGermany/SvelteUILibraryPicker/discussions)** are for
  everything still open-ended: questions, ideas, "should the site show X?", how to categorise a
  component, feedback on direction. When a discussion settles on something actionable, it becomes
  an issue.

If you're not sure which, start a discussion.

## How we work

1. **Start from an issue labelled `pr-allowed`.** Open an issue with a template, or pick an
   existing one. Maintainers triage new issues every week and add `pr-allowed` to the ones that are
   ready for a PR (`good first issue` and `help wanted` mark the easier ones). Wait for the label,
   then [claim the issue](#claiming-an-issue) with a `/take` comment before you start. Typo and
   broken-link fixes can go straight to a PR.
2. **One concern per PR.** One library or tool entry, one preview set (one library), one new
   component id, one bug fix or one page.
3. **Report what's out of scope, don't fix it.** If you find something else on the way (two docs
   that contradict each other, a schema field nobody documented, a rule that blocks a legitimate
   change, a bug elsewhere), leave it out of your PR. Add a comment on your PR, after the
   description, that lists what you found, and open an issue for each one. Someone can pick it up
   once the issue has `pr-allowed`.
4. **Keep it reviewable.** `pnpm changes` summarises what your branch does to the data. If it
   lists more than one entry, split the PR. Small commits with clear messages
   (`Add Melt dialog preview`, `Fix Skeleton tabs docs link`) are easier to review than one large
   commit.
5. **Link your sources.** Every fact you add or change needs a source in the PR: npm, a file in
   the library's repo, or an official docs page. "Couldn't verify, left out" is a good outcome.
6. **Run the checks.** `pnpm verify` must pass before you ask for review. A CI check also looks
   for a linked `pr-allowed` issue (`Closes #<n>` in the description).

Why so small? This is meant to be a collaborative project. Small issues and PRs let more people
take part, including people who use AI tools, and keep every change easy to understand and
review. Maintainers may still make larger, sweeping changes where a project-wide update needs
them.

A maintainer reviews against the [review checklist](docs/playbooks/review-change.md). You can run
the same checklist on your own PR before you open it.

### Claiming an issue

Comment **`/take`** on an issue labelled `pr-allowed` that nobody is assigned to. A bot assigns
it to you, so everyone can see it's being worked on, and replies with your deadline.

- **You have 7 days to open a pull request.** After that the claim is released automatically so
  someone else can pick it up; you can `/take` it again if it's still free. Once your PR is open
  there's no deadline.
- **Your PR is linked for you.** If you've claimed one issue, `Closes #<n>` is added to your PR's
  description when you open it.
- **Changed your mind?** Comment **`/release`**. No explanation needed.
- **One at a time to start.** Until your first pull request is merged, you can claim one issue at
  a time. After that, two.

Don't let an AI agent claim issues for you: claim what you will actually work on and review.

### Limits

To keep the queue something a few volunteers can actually review:

| | First-time contributors | After your first merged PR |
| --- | --- | --- |
| Claimed issues | 1 | 2 |
| Open pull requests | 1 | 2 |
| Open issues | 3 | 3 |

A new PR or issue over the limit is closed automatically with a note; open it again once an
earlier one is merged or closed. Maintainers and the "Maintainer request" template aren't limited.
Size is limited by the one-concern rule above: CI shows what a PR changes in the data and warns
when it touches more than one entry.

### Credit

[CONTRIBUTORS.md](CONTRIBUTORS.md) updates itself every week. A merged pull request counts, and so
does an issue you opened that was closed as completed. There's nothing to sign up for.

### What we don't merge

- PRs for issues that don't have `pr-allowed` yet (open the issue first and wait for triage).
- Bulk PRs that touch many entries at once (mass "updates", re-formatting, regenerated data).
  Maintainers run sweeping updates themselves from the weekly `data-health` issue.
- Facts without a primary source, guessed URLs, or text copied from a library's docs.
- Rankings, "best" claims or marketing language.
- Previews that restyle a library, or any generated content for a library whose `ai.status` is
  `restricted` or `unreviewed`.
- Drive-by refactors, dependency bumps or new dependencies that no issue asked for.
- PRs opened by an AI agent on its own, with no person who has read the diff and can answer
  review questions.

## Using AI tools

You may use AI tools to help, the same way you would use any other tool. They make it cheap to
write a lot; reviewing it is still a person's time. The aim is contributions a maintainer can check
and merge quickly. You are still the author, so:

- **Read every line** of the diff before you open the PR, and be able to explain it.
- **Check the facts yourself.** Open each docs link and source you are submitting. Agents can
  invent versions and URLs that look right. If you didn't check something, say so.
- **Say what the tool did** in the PR's "AI assistance" section (e.g. "drafted the entry, I
  checked every link and the npm facts").
- **Answer review comments yourself.** Don't paste agent replies.
- **Keep the scope small.** Agents make it easy to produce a lot at once; please don't. One entry
  per PR applies to agent-assisted work too. If the agent notices problems outside the task, they
  go in a PR comment and a new issue, not in the PR.
- **Respect each library's rules.** No previews or generated content for `restricted` or
  `unreviewed` libraries, and if you contribute upstream to a library, follow its own policy
  (recorded as `ai.upstreamContributing` on its entry).

Agents should read [AGENTS.md](AGENTS.md), which has the same rules in agent-facing form and the
playbooks for each kind of change.

## Setup

```sh
pnpm install
pnpm dev        # http://localhost:5173
```

Node 22+ and pnpm 10. Before you open a PR:

```sh
pnpm verify     # data rules, type check, build
pnpm changes    # what your branch changes in the data, compared with main
```

## Common contributions

Each has a step-by-step playbook. They are written for people and agents alike.

| I want to... | Start here |
| --- | --- |
| Find something to do | Open issues, `pnpm status`, and the weekly `data-health` issue ([what each finding means](docs/maintaining.md)) |
| Fix or update one entry | `pnpm about <id>` prints its file and current facts. Change it, set `lastVerified` to today, run `pnpm validate`, and link the source in the PR. |
| Add a library | [docs/playbooks/add-library.md](docs/playbooks/add-library.md) (`pnpm new library <id> --package <npm>`) |
| Add a tool (charts, toasts, maps...) | [docs/playbooks/add-tool.md](docs/playbooks/add-tool.md) |
| Add live previews for a library | [docs/playbooks/add-preview.md](docs/playbooks/add-preview.md), background in [docs/previews.md](docs/previews.md) |
| Record component props | [docs/playbooks/add-props.md](docs/playbooks/add-props.md) |
| Add a component type | Add a generic kebab-case id with aliases to `src/lib/data/components.ts`, then map libraries to it (one library per follow-up PR is fine). Open an issue first. |
| Change the site | Pages are in `src/routes/`, shared UI in `src/lib/components/`. See [docs/architecture.md](docs/architecture.md). Open an issue first for anything beyond a small fix. |

Before changing how something works, check [docs/decisions.md](docs/decisions.md): it records
why the project does things the way it does, so settled questions don't have to be argued again.

## Library maintainers

If you maintain a listed library and want something corrected, changed or removed (including
previews or AI-related handling), open an issue with the "Maintainer request" template. These get
priority.

## Code of conduct

Be kind and assume good faith. We follow the
[Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/).
