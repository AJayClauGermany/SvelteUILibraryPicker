import { defineTool } from '../schema'

// Docs site source: packages/site/src/routes/docs in the repo.
export default defineTool({
	id: 'mdsvex',
	name: 'mdsvex',
	description:
		'A Markdown preprocessor and Vite plugin for Svelte that compiles Markdown files, with Svelte components inside them, at build time, and can also render Markdown at runtime.',
	kind: 'utility',
	docs: 'https://mdsvex.com/docs',
	repository: 'https://github.com/pngwn/MDsveX',
	packages: ['mdsvex'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/pngwn/MDsveX/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.7.0',
		runes: true,
	},
	version: '1.2.0',
	components: ['markdown'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'No llms.txt for the project, MCP server, AGENTS.md/CLAUDE.md or AI contribution rule was found in the repo or on the docs site (a docs guide only explains how to generate an llms.txt for your own site).',
		sources: [
			'https://github.com/pngwn/MDsveX',
			'https://mdsvex.com/docs',
			'https://github.com/pngwn/MDsveX/blob/main/README.md',
		],
	},
	maintenance: {
		lastRelease: { version: '1.2.0', date: '2026-12-01' },
		lastCommit: '2026-12-02',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/mdsvex', 'https://github.com/pngwn/MDsveX'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'1.0 (November 2026) is a rewrite with its own Markdown parser; it needs Svelte 5 and Vite 6 or later. The separate @mdsvex/migrate package moves a 0.x project over.',
		'The Svelte peer dependency is marked optional on npm (the runtime HTML renderer works without Svelte).',
		'Since 1.2.0 mdsvex/Markdown.svelte renders a source string, including a growing stream, in the browser.',
		'mdsvex.com redirects to mdsvex.pngwn.at at the time of checking.',
	],
})
