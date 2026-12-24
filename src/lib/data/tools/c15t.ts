import { defineTool } from '../schema'

// Docs source: docs/frameworks/svelte and docs/frameworks/sveltekit in the repo (default branch: canary).
export default defineTool({
	id: 'c15t',
	name: 'c15t',
	description:
		'Cookie consent for Svelte and SvelteKit: a banner, preference dialog, consent-gated scripts and headless state, backed by a self-hosted or hosted consent backend.',
	kind: 'component',
	docs: 'https://c15t.com/docs/frameworks/svelte/quickstart',
	repository: 'https://github.com/c15t/c15t',
	packages: ['@c15t/svelte', 'c15t'],
	license: {
		spdx: 'Apache-2.0',
		url: 'https://github.com/c15t/c15t/blob/canary/LICENSE.md',
		notes: 'The repository also has a NOTICE file.',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.20.0',
		runes: true,
	},
	version: '3.3.1',
	components: ['cookie-consent'],
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'Publishes llms.txt, ships SKILL.md and AGENTS.md files in its npm packages and puts coding-agent setup prompts in the quickstart.',
		sources: [
			'https://c15t.com/llms.txt',
			'https://c15t.com/docs/frameworks/svelte/quickstart',
			'https://github.com/c15t/c15t',
		],
		llmsTxt: 'https://c15t.com/llms.txt',
	},
	maintenance: {
		lastRelease: { version: '3.3.1', date: '2026-12-23' },
		lastCommit: '2026-12-22',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@c15t/svelte', 'https://github.com/c15t/c15t'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'The current quickstart installs the c15t package and imports from c15t/svelte, which re-exports @c15t/svelte; the version and peer range here are from @c15t/svelte.',
		'The quickstart needs a backend URL (self-hosted or the maker\'s hosted service, Inth); the docs also describe other consent modes, including a local one for browser-only tests.',
		'SvelteKit is an optional peer (^2.63.0 || ^3.0.0) and has its own quickstart for server rendering.',
	],
})
