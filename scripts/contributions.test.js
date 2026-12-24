import { describe, expect, it } from 'vitest'
import { addContributions, linkedIssues, parseCommand, renderContributors, tier, tierOf, withClosingLine } from './contributions.js'

describe('tier', () => {
	it('exempts maintainers and tells first-time from returning contributors', () => {
		for (const a of ['OWNER', 'MEMBER', 'COLLABORATOR']) expect(tier(a)).toBe('maintainer')
		expect(tier('CONTRIBUTOR')).toBe('returning')
		for (const a of ['FIRST_TIME_CONTRIBUTOR', 'FIRST_TIMER', 'NONE', undefined]) expect(tier(a)).toBe('first')
	})
})

describe('tierOf', () => {
	const role = role_name => async () => ({ role_name })
	const failing = status => async () => {
		throw Object.assign(new Error('request failed'), { status })
	}

	it('recognises maintainers whose organization membership is private', async () => {
		for (const r of ['admin', 'maintain', 'write', 'triage']) {
			expect(await tierOf('mo', 'CONTRIBUTOR', role(r))).toBe('maintainer')
			expect(await tierOf('mo', 'NONE', role(r))).toBe('maintainer')
		}
	})

	it('keeps the limits for everyone else', async () => {
		expect(await tierOf('bea', 'CONTRIBUTOR', role('read'))).toBe('returning')
		expect(await tierOf('cy', 'NONE', role('read'))).toBe('first')
		expect(await tierOf('cy', 'NONE', failing(404))).toBe('first')
	})

	it('skips the lookup when the event already says maintainer', async () => {
		expect(await tierOf('mo', 'MEMBER', failing(500))).toBe('maintainer')
	})

	it('fails instead of applying a limit when the lookup fails', async () => {
		await expect(tierOf('mo', 'NONE', failing(403))).rejects.toThrow()
	})
})

describe('parseCommand', () => {
	it('reads a command on the first line only', () => {
		expect(parseCommand('/take')).toBe('take')
		expect(parseCommand('  /TAKE please')).toBe('take')
		expect(parseCommand('/claim')).toBe('take')
		expect(parseCommand('/release\nthanks')).toBe('release')
		expect(parseCommand('/unclaim')).toBe('release')
		expect(parseCommand('I will /take this')).toBeNull()
		expect(parseCommand('thanks\n/take')).toBeNull()
		expect(parseCommand('/taken')).toBeNull()
		expect(parseCommand('')).toBeNull()
	})
})

describe('linkedIssues', () => {
	it('finds closing keywords outside HTML comments', () => {
		expect(linkedIssues('Closes #12 and fixes #3, resolves: #12')).toEqual([12, 3])
		expect(linkedIssues('<!-- Closes #1 -->See #4')).toEqual([])
		expect(linkedIssues('Closes #<!-- the number -->')).toEqual([])
	})
})

describe('withClosingLine', () => {
	it('fills in the template line, or adds one at the top', () => {
		expect(withClosingLine('Intro\n\nCloses #<!-- the number of an issue -->\n\n## What', 7)).toBe('Intro\n\nCloses #7\n\n## What')
		expect(withClosingLine('## What and why', 7)).toBe('Closes #7\n\n## What and why')
		expect(withClosingLine('', 7)).toBe('Closes #7')
		expect(linkedIssues(withClosingLine('body', 9))).toEqual([9])
	})
})

describe('contributors', () => {
	const user = (login, type = 'User') => ({ login, type })
	const items = [
		{ number: 5, user: user('bea'), pull_request: { merged_at: '2026-12-01T00:00:00Z' } },
		{ number: 6, user: user('bea'), pull_request: { merged_at: null } }, // closed unmerged
		{ number: 7, user: user('Al'), state_reason: 'completed' },
		{ number: 8, user: user('cy'), state_reason: 'not_planned' },
		{ number: 9, user: user('github-actions[bot]', 'Bot'), state_reason: 'completed' },
	]

	it('credits merged PRs and completed issues, once each, sorted by name', () => {
		const record = addContributions({ since: null, contributors: {} }, items)
		addContributions(record, items) // re-seeing items changes nothing
		expect(record.contributors).toEqual({ Al: { prs: [], issues: [7] }, bea: { prs: [5], issues: [] } })
		expect(Object.keys(record.contributors)).toEqual(['Al', 'bea'])
	})

	it('renders an alphabetical list with links and no counts', () => {
		const md = renderContributors(addContributions({ contributors: {} }, items), 'o/r')
		expect(md).toContain('- [@Al](https://github.com/Al): [issues](https://github.com/o/r/issues?q=is%3Aissue+reason%3Acompleted+author%3AAl)')
		expect(md).toContain('- [@bea](https://github.com/bea): [pull requests](https://github.com/o/r/pulls?q=is%3Apr+is%3Amerged+author%3Abea)')
		expect(md.indexOf('@Al')).toBeLessThan(md.indexOf('@bea'))
	})
})
