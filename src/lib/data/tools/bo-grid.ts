import { defineTool } from '../schema'

export default defineTool({
	id: 'bo-grid',
	name: 'bo-grid',
	description:
		'A virtualized data grid for Svelte 5 aimed at live market data, with cell flashing, grouping, pivot, tree data and canvas sparklines.',
	kind: 'component',
	docs: 'https://bonguynvan.github.io/bo-grid/docs/',
	repository: 'https://github.com/bonguynvan/bo-grid',
	packages: ['bo-grid'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/bonguynvan/bo-grid/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.0.0',
		runes: true,
	},
	version: '3.3.2',
	components: ['table'],
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'The docs have a page for AI coding agents, publish llms.txt, llms-full.txt and an API manifest, and ship the docs inside the npm package with an init command that writes an AGENTS.md section and a skill.',
		sources: [
			'https://bonguynvan.github.io/bo-grid/docs/ai/',
			'https://bonguynvan.github.io/bo-grid/llms.txt',
			'https://github.com/bonguynvan/bo-grid/blob/main/CONTRIBUTING.md',
		],
	},
	maintenance: {
		lastRelease: { version: '3.3.2', date: '2026-11-18' },
		lastCommit: '2026-11-18',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/bo-grid', 'https://github.com/bonguynvan/bo-grid'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Also publishes React and Vue components and a custom element; React, Vue and xlsx are optional peer dependencies.',
		'Trading parts (such as order book and depth ladder) and realtime helpers are separate entry points.',
		'Documented components with no canonical id here: order book, depth ladder.',
	],
})
