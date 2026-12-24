import { defineTool } from '../schema'

export default defineTool({
	id: 'svelte-detent',
	name: 'svelte-detent',
	description:
		'A wheel picker for Svelte 5 with its own scroll physics, as a styled component or a headless factory, plus components that roll text and numbers when they change.',
	kind: 'component',
	docs: 'https://orefalo.github.io/svelte-detent/docs/',
	repository: 'https://github.com/orefalo/svelte-detent',
	packages: ['svelte-detent'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/orefalo/svelte-detent/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.29.0',
		runes: true,
	},
	version: '0.4.0',
	components: ['wheel-picker', 'animated-value'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'The README says the port from React was done with Claude Code, but states no policy for users or contributors. No llms.txt, MCP server, AGENTS.md/CLAUDE.md or contributing guide was found; the LICENSE is the standard MIT text.',
		sources: [
			'https://github.com/orefalo/svelte-detent#readme',
			'https://github.com/orefalo/svelte-detent/blob/main/LICENSE',
		],
	},
	maintenance: {
		lastRelease: { version: '0.4.0', date: '2026-12-01' },
		lastCommit: '2026-12-01',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/svelte-detent', 'https://github.com/orefalo/svelte-detent'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'An unofficial Svelte port of detent by Hayder, which is for React.',
		'The README marks it as pre-release: the API may still change.',
		'createDetent gives the behaviour without markup or styles; DetentText and DetentNumber are the animated text and number components.',
	],
})
