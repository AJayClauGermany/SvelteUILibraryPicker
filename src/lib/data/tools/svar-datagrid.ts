import { defineTool } from '../schema'

export default defineTool({
	id: 'svar-datagrid',
	name: 'SVAR Svelte DataGrid',
	description:
		'A ready-made Svelte 5 data grid from the SVAR widget family, with virtual scrolling, inline editing, filtering, tree rows and a built-in toolbar and context menu.',
	kind: 'component',
	docs: 'https://docs.svar.dev/svelte/grid/getting_started/',
	repository: 'https://github.com/svar-widgets/grid',
	packages: ['@svar-ui/svelte-grid'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/svar-widgets/grid/blob/main/license.txt',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.0.0',
		runes: true,
	},
	version: '2.7.8',
	components: ['table'],
	// Relation to svar-core is the other way round: the grid depends on @svar-ui/svelte-core
	// (pinned 2.6.3) rather than svar-core building on the grid. See notes.
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'The DataGrid docs have an AI tools page offering an installable agent skill (svar-svelte) and an SVAR MCP server. No llms.txt was found on the docs site, and the repo has no AGENTS.md or contributing guidance on AI; the LICENSE is plain MIT.',
		sources: [
			'https://docs.svar.dev/svelte/grid/ai/',
			'https://docs.svar.dev/mcp-server/',
			'https://github.com/svar-widgets/skills/tree/main/svar-svelte',
			'https://github.com/svar-widgets/grid/blob/main/license.txt',
		],
	},
	maintenance: {
		lastRelease: { version: '2.7.8', date: '2026-12-22' },
		lastCommit: '2026-12-22',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@svar-ui/svelte-grid', 'https://github.com/svar-widgets/grid'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Depends on @svar-ui/svelte-core (tracked here as SVAR Svelte Core) at a pinned version: its cell editors, filters, tooltips and the Willow, WillowDark and Material theme wrappers reuse Core components.',
		'Also pulls in the SVAR menu and toolbar packages as regular dependencies.',
		'The 2.x line targets Svelte 5; the README points Svelte 4 users to the older wx-svelte-grid 1.x package.',
		'Live demos: https://docs.svar.dev/svelte/grid/samples/#/base/willow (linked from the README).',
	],
})
