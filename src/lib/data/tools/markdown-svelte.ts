import { defineTool } from '../schema'

export default defineTool({
	id: 'markdown-svelte',
	name: 'markdown-svelte',
	description:
		'Svelte 5 components that render Markdown strings or parsed nodes, with animated streaming updates and styling through CSS variables and element classes.',
	kind: 'component',
	docs: 'https://markdown-svelte.pages.dev/docs/',
	repository: 'https://github.com/l-xiaoshen/markdown-svelte',
	packages: ['markdown-svelte'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/l-xiaoshen/markdown-svelte/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.61.0',
		runes: true,
	},
	version: '0.1.2',
	components: ['markdown'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'No llms.txt, MCP server, AGENTS.md/CLAUDE.md, contributing guide or AI-related note was found in the repo, which also holds the docs site source.',
		sources: [
			'https://github.com/l-xiaoshen/markdown-svelte',
			'https://markdown-svelte.pages.dev/docs/',
		],
	},
	maintenance: {
		lastRelease: { version: '0.1.2', date: '2026-12-15' },
		lastCommit: '2026-11-20',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/markdown-svelte', 'https://github.com/l-xiaoshen/markdown-svelte'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'A young 0.x package, so the API may change.',
		'Raw HTML is off by default; the allowRawHtml option renders sanitized HTML.',
		'The repository was behind npm at the time of checking: it held 0.1.1 and stated svelte ^5.57.1, while 0.1.2 on npm requires ^5.61.0.',
		'The npm metadata has no repository link; the docs site links to the repository listed here.',
	],
})
