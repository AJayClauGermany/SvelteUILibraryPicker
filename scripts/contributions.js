/**
 * Contribution automation, run by .github/workflows/contributions.yml. Standalone on purpose (no
 * imports from scripts/lib or node_modules), so the workflow only needs a sparse checkout and Node.
 *
 *   node scripts/contributions.js comment        # /take and /release on an issue (issue_comment)
 *   node scripts/contributions.js pr-opened      # open-PR limit, then link the claimed issue
 *   node scripts/contributions.js issue-opened   # open-issue limit
 *   node scripts/contributions.js stale          # release claims older than CLAIM_DAYS with no PR
 *   node scripts/contributions.js contributors   # update .github/contributors.json and CONTRIBUTORS.md
 *
 * Needs GITHUB_TOKEN and GITHUB_REPOSITORY; the event commands also read GITHUB_EVENT_PATH.
 * DRY_RUN=1 logs every write instead of sending it (reads still hit the API).
 *
 * API use is kept small: an event costs 2 to 5 requests, the daily stale run 2 plus one per
 * claimed issue without a linked PR, and the weekly contributors run reads only what changed
 * since the last run.
 */
import { existsSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs'

// --- Rules (documented in CONTRIBUTING.md "Claiming an issue" and "Limits") ------------------

export const CLAIM_DAYS = 7
export const LIMITS = {
	// Open issues a person may have claimed (be assigned to) at once.
	claims: { first: 1, returning: 2 },
	// Open pull requests a person may have at once.
	prs: { first: 1, returning: 2 },
	// Open issues a person may have opened at once.
	issues: { first: 3, returning: 3 },
}
const READY_LABEL = 'pr-allowed'
const EXEMPT_ISSUE_LABEL = 'maintainer-request'
const BOT = 'github-actions[bot]'
const MAINTAINERS = new Set(['OWNER', 'MEMBER', 'COLLABORATOR'])
const MAINTAINER_ROLES = new Set(['admin', 'maintain', 'write', 'triage'])

/**
 * 'maintainer' (no limits), 'returning' (has a commit in this repo, i.e. a merged PR) or 'first'.
 * `association` is the author_association GitHub sends with every event. It hides private
 * organization membership (a maintainer then reads as CONTRIBUTOR or NONE), so `role`, the
 * person's actual role in the repository, decides when the association doesn't say maintainer.
 */
export function tier(association, role) {
	if (MAINTAINERS.has(association) || MAINTAINER_ROLES.has(role)) return 'maintainer'
	return association === 'CONTRIBUTOR' ? 'returning' : 'first'
}

/** '/take' or '/release' on the first line of a comment, else null. */
export function parseCommand(body = '') {
	const m = /^\s*\/(take|claim|release|unclaim)\b/i.exec(body.split('\n')[0])
	if (!m) return null
	const c = m[1].toLowerCase()
	return c === 'claim' ? 'take' : c === 'unclaim' ? 'release' : c
}

/** Issue numbers after a closing keyword, ignoring HTML comments (same rule as pr-scope.yml). */
export function linkedIssues(body = '') {
	const text = body.replace(/<!--[\s\S]*?-->/g, '')
	const re = /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?):? +#(\d+)/gi
	return [...new Set([...text.matchAll(re)].map(m => Number(m[1])))]
}

/** The PR body with `Closes #n` filled into the template line, or added at the top. */
export function withClosingLine(body, n) {
	const line = `Closes #${n}`
	const template = /^Closes #<!--[\s\S]*?-->[ \t]*$/m
	if (template.test(body ?? '')) return body.replace(template, line)
	return body ? `${line}\n\n${body}` : line
}

/**
 * Add closed items to the contributors record. Credit goes to the author of a merged PR, and to
 * the author of an issue closed as completed (a report that led to a fix is a contribution).
 * Re-seeing an item is harmless: numbers are kept as sets.
 */
export function addContributions(record, items) {
	const people = record.contributors
	for (const item of items) {
		if (!item.user || item.user.type === 'Bot') continue
		const kind = item.pull_request ? (item.pull_request.merged_at ? 'prs' : null)
			: item.state_reason === 'completed' ? 'issues' : null
		if (!kind) continue
		const login = item.user.login
		const p = (people[login] ??= { prs: [], issues: [] })
		if (!p[kind].includes(item.number)) p[kind] = [...p[kind], item.number].sort((a, b) => a - b)
	}
	record.contributors = Object.fromEntries(Object.entries(people).sort(([a], [b]) => a.localeCompare(b, 'en', { sensitivity: 'base' })))
	return record
}

/** CONTRIBUTORS.md: alphabetical, no counts (the site doesn't rank, and neither does this). */
export function renderContributors(record, repo) {
	const lines = Object.keys(record.contributors).map(login => {
		const p = record.contributors[login]
		const links = []
		if (p.prs.length) links.push(`[pull requests](https://github.com/${repo}/pulls?q=is%3Apr+is%3Amerged+author%3A${encodeURIComponent(login)})`)
		if (p.issues.length) links.push(`[issues](https://github.com/${repo}/issues?q=is%3Aissue+reason%3Acompleted+author%3A${encodeURIComponent(login)})`)
		return `- [@${login}](https://github.com/${login}): ${links.join(', ')}`
	})
	return `# Contributors

Thank you to everyone who has helped build this. The list is alphabetical and updates itself every
week: a merged pull request counts, and so does an issue that was closed as completed (a reported
fact or bug that got fixed). See [CONTRIBUTING.md](CONTRIBUTING.md) to join in.

<!-- Generated by scripts/contributions.js from .github/contributors.json. Don't edit by hand. -->

${lines.join('\n')}
`
}

// --- GitHub API ------------------------------------------------------------------------------

const { GITHUB_TOKEN, GITHUB_REPOSITORY: REPO, GITHUB_EVENT_PATH, DRY_RUN } = process.env

async function api(method, path, body) {
	if (method !== 'GET' && DRY_RUN) {
		console.log(`[dry run] ${method} ${path}${body ? ' ' + JSON.stringify(body) : ''}`)
		return {}
	}
	const res = await fetch(`https://api.github.com/${path}`, {
		method,
		headers: {
			accept: 'application/vnd.github+json',
			authorization: `Bearer ${GITHUB_TOKEN}`,
			'x-github-api-version': '2022-11-28',
			...(body ? { 'content-type': 'application/json' } : {}),
		},
		body: body ? JSON.stringify(body) : undefined,
	})
	if (!res.ok) throw Object.assign(new Error(`${method} ${path}: ${res.status} ${await res.text()}`), { status: res.status })
	return res.status === 204 ? {} : res.json()
}

/** Every page of a list endpoint (100 per page; stops at the first short page). */
async function list(path) {
	const out = []
	for (let page = 1; ; page++) {
		const items = await api('GET', `${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`)
		out.push(...items)
		if (items.length < 100) return out
	}
}

const isIssue = item => !item.pull_request
const comment = (n, body) => api('POST', `repos/${REPO}/issues/${n}/comments`, { body })
const openAssigned = async login => (await list(`repos/${REPO}/issues?state=open&assignee=${encodeURIComponent(login)}`)).filter(isIssue)
const openCreated = async login => list(`repos/${REPO}/issues?state=open&creator=${encodeURIComponent(login)}`)

/**
 * tier() for a person, looking up their repository role only when the association isn't enough.
 * Any failure other than "not a collaborator" throws, so a failed lookup never closes anything.
 */
export async function tierOf(login, association, get = path => api('GET', path)) {
	if (tier(association) === 'maintainer') return 'maintainer'
	const role = await get(`repos/${REPO}/collaborators/${encodeURIComponent(login)}/permission`)
		.then(p => p.role_name ?? p.permission, (e) => {
			if (e.status === 404) return undefined
			throw e
		})
	return tier(association, role)
}

const contributing = `https://github.com/${REPO}/blob/main/CONTRIBUTING.md`
const days = ms => ms / 86_400_000

function readEvent() {
	return JSON.parse(readFileSync(GITHUB_EVENT_PATH, 'utf8'))
}

// --- Commands --------------------------------------------------------------------------------

async function onComment() {
	const { issue: stale, comment: c } = readEvent()
	const command = parseCommand(c.body)
	if (!command || stale.pull_request || c.user.type === 'Bot') return
	const login = c.user.login
	const n = stale.number
	// Fresh copy: someone may have claimed it since the event was sent.
	const issue = await api('GET', `repos/${REPO}/issues/${n}`)
	const assignees = issue.assignees.map(a => a.login)

	if (command === 'release') {
		if (!assignees.includes(login)) return comment(n, `@${login} you haven't claimed this issue, so there's nothing to release.`)
		await api('DELETE', `repos/${REPO}/issues/${n}/assignees`, { assignees: [login] })
		return comment(n, `@${login} released. Thanks for letting us know; the issue is open for someone else to take.`)
	}

	if (issue.state !== 'open') return comment(n, `@${login} this issue is closed, so it can't be claimed.`)
	if (assignees.includes(login)) return comment(n, `@${login} this issue is already yours.`)
	if (!issue.labels.some(l => l.name === READY_LABEL)) {
		return comment(n, `@${login} this issue isn't ready for a PR yet. Maintainers add the \`${READY_LABEL}\` label during the weekly triage; try \`/take\` again once it has it. [Issues ready to take](https://github.com/${REPO}/issues?q=is%3Aissue+is%3Aopen+label%3A${READY_LABEL}+no%3Aassignee).`)
	}
	if (assignees.length) {
		return comment(n, `@${login} this issue is already claimed by ${assignees.map(a => '@' + a).join(', ')}. Claims are released after ${CLAIM_DAYS} days without a pull request. [Unclaimed issues](https://github.com/${REPO}/issues?q=is%3Aissue+is%3Aopen+label%3A${READY_LABEL}+no%3Aassignee).`)
	}
	const t = await tierOf(login, c.author_association)
	if (t !== 'maintainer') {
		const held = await openAssigned(login)
		const max = LIMITS.claims[t]
		if (held.length >= max) {
			const which = held.map(i => `#${i.number}`).join(', ')
			const why = t === 'first' ? 'Until your first pull request is merged, you can claim one issue at a time.' : `You can claim up to ${max} issues at a time.`
			return comment(n, `@${login} ${why} You're working on ${which}; finish or \`/release\` it first. See [Claiming an issue](${contributing}#claiming-an-issue).`)
		}
	}
	const result = await api('POST', `repos/${REPO}/issues/${n}/assignees`, { assignees: [login] })
	// GitHub silently skips people it can't assign, so check the result.
	if (!DRY_RUN && !result.assignees?.some(a => a.login === login)) {
		return comment(n, `@${login} GitHub didn't accept the assignment. A maintainer will assign you by hand.`)
	}
	const due = new Date(Date.now() + CLAIM_DAYS * 86_400_000).toISOString().slice(0, 10)
	return comment(n, `@${login} it's yours! Open a pull request by **${due}** (${CLAIM_DAYS} days); after that the claim is released so someone else can pick it up. Changed your mind? Comment \`/release\`.

Your pull request is linked to this issue automatically. See [CONTRIBUTING.md](${contributing}) for the steps.`)
}

async function onPullRequestOpened() {
	const { pull_request: pr } = readEvent()
	const login = pr.user.login
	if (pr.user.type === 'Bot') return
	const t = await tierOf(login, pr.author_association)
	if (t === 'maintainer') return

	const open = (await openCreated(login)).filter(i => i.pull_request)
	const max = LIMITS.prs[t]
	if (open.length > max) {
		const why = t === 'first' ? 'Until your first pull request is merged, you can have one open at a time.' : `Each contributor can have up to ${max} pull requests open at a time.`
		await comment(pr.number, `Thanks for contributing! ${why} You have ${open.length} open now, so this one has been closed. Please open it again once an earlier one is merged or closed. If you think this is a mistake, say so here and a maintainer can reopen it. See [Limits](${contributing}#limits).`)
		await api('PATCH', `repos/${REPO}/pulls/${pr.number}`, { state: 'closed' })
		return console.log(`Closed #${pr.number}: ${login} has ${open.length} open PRs (limit ${max}).`)
	}

	if (linkedIssues(pr.body ?? '').length) return
	const claimed = (await openAssigned(login)).filter(i => i.labels.some(l => l.name === READY_LABEL))
	if (claimed.length !== 1) return console.log(`${login} has ${claimed.length} claimed issues; not linking automatically.`)
	await api('PATCH', `repos/${REPO}/pulls/${pr.number}`, { body: withClosingLine(pr.body ?? '', claimed[0].number) })
	console.log(`Linked #${pr.number} to claimed issue #${claimed[0].number}.`)
}

async function onIssueOpened() {
	const { issue } = readEvent()
	const login = issue.user.login
	if (issue.user.type === 'Bot' || issue.labels.some(l => l.name === EXEMPT_ISSUE_LABEL)) return
	const t = await tierOf(login, issue.author_association)
	if (t === 'maintainer') return
	const open = (await openCreated(login)).filter(isIssue)
	const max = LIMITS.issues[t]
	if (open.length <= max) return
	await comment(issue.number, `Thanks for the report! To keep triage manageable, each contributor can have up to ${max} issues open at a time, and you have ${open.length}. This one has been closed for now; please open it again once an earlier one is resolved. If you think this is a mistake, say so here and a maintainer can reopen it. See [Limits](${contributing}#limits).`)
	await api('PATCH', `repos/${REPO}/issues/${issue.number}`, { state: 'closed', state_reason: 'not_planned' })
	console.log(`Closed #${issue.number}: ${login} has ${open.length} open issues (limit ${max}).`)
}

async function releaseStaleClaims() {
	const claimed = (await list(`repos/${REPO}/issues?state=open&assignee=*&labels=${READY_LABEL}`)).filter(isIssue)
	if (!claimed.length) return console.log('No claimed issues.')
	// One request covers the common case: an open PR by the claimer that links the issue.
	const prs = await list(`repos/${REPO}/pulls?state=open`)
	const hasPr = (login, n) => prs.some(p => p.user.login === login && linkedIssues(p.body ?? '').includes(n))

	for (const issue of claimed) {
		const pending = issue.assignees.map(a => a.login).filter(login => !hasPr(login, issue.number))
		if (!pending.length) continue
		const timeline = await list(`repos/${REPO}/issues/${issue.number}/timeline`)
		for (const login of pending) {
			// Only claims made with /take expire; assignments a maintainer made by hand are left alone.
			const assigned = timeline.filter(e => e.event === 'assigned' && e.assignee?.login === login).at(-1)
			if (!assigned || assigned.actor?.login !== BOT) continue
			const linkedPr = timeline.some(e => e.event === 'cross-referenced' && e.source?.issue?.pull_request
				&& e.source.issue.state === 'open' && e.source.issue.user?.login === login)
			if (linkedPr) continue
			const age = days(Date.now() - Date.parse(assigned.created_at))
			if (age < CLAIM_DAYS) continue
			await api('DELETE', `repos/${REPO}/issues/${issue.number}/assignees`, { assignees: [login] })
			await comment(issue.number, `@${login} this claim has been released after ${CLAIM_DAYS} days without a pull request, so someone else can pick it up. No problem at all; if you're still working on it, comment \`/take\` again.`)
			console.log(`Released #${issue.number} from ${login} (claimed ${age.toFixed(1)} days ago).`)
		}
	}
}

async function updateContributors() {
	const file = '.github/contributors.json'
	const record = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { since: null, contributors: {} }
	const before = JSON.stringify(record.contributors)
	const started = new Date().toISOString()
	// `since` filters on last update, so this reads only items touched since the previous run.
	const items = await list(`repos/${REPO}/issues?state=closed&sort=updated&direction=asc${record.since ? `&since=${record.since}` : ''}`)
	addContributions(record, items)
	const changed = JSON.stringify(record.contributors) !== before
	console.log(`Read ${items.length} closed items; contributors ${changed ? 'changed' : 'unchanged'} (${Object.keys(record.contributors).length} people).`)
	if (changed) {
		record.since = started
		// Number lists on one line each, so a weekly diff shows one changed line per person.
		const json = JSON.stringify(record, null, '\t').replace(/\[\s+([\d,\s]+?)\s+\]/g, (_, list) => `[${list.split(/,\s*/).join(', ')}]`)
		writeFileSync(file, json + '\n')
		writeFileSync('CONTRIBUTORS.md', renderContributors(record, REPO))
	}
	if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`)
}

// --- Entry point -----------------------------------------------------------------------------

const commands = {
	comment: onComment,
	'pr-opened': onPullRequestOpened,
	'issue-opened': onIssueOpened,
	stale: releaseStaleClaims,
	contributors: updateContributors,
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const run = commands[process.argv[2]]
	if (!run) {
		console.error(`Usage: node scripts/contributions.js <${Object.keys(commands).join('|')}>`)
		process.exit(2)
	}
	if (!GITHUB_TOKEN || !REPO) {
		console.error('GITHUB_TOKEN and GITHUB_REPOSITORY are required.')
		process.exit(2)
	}
	await run()
}
