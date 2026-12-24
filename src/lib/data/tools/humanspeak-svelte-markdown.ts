import { defineTool } from '../schema'

export default defineTool({
	id: 'humanspeak-svelte-markdown',
	name: '@humanspeak/svelte-markdown',
	description:
		'A Svelte 5 component that renders Markdown and HTML strings at runtime, with replaceable renderers or snippets and incremental rendering of streamed text.',
	kind: 'component',
	docs: 'https://markdown.svelte.page/docs/getting-started',
	repository: 'https://github.com/humanspeak/svelte-markdown',
	packages: ['@humanspeak/svelte-markdown'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/humanspeak/svelte-markdown/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.0.0',
		runes: true,
	},
	version: '2.5.1',
	components: ['markdown'],
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'Publishes llms.txt, llms-full.txt and Markdown copies of docs pages, the README offers a prompt for upgrading with an AI assistant, and the repo has AGENTS.md and CLAUDE.md files.',
		sources: [
			'https://markdown.svelte.page/llms.txt',
			'https://github.com/humanspeak/svelte-markdown/blob/main/README.md',
			'https://github.com/humanspeak/svelte-markdown/blob/main/CLAUDE.md',
		],
		llmsTxt: 'https://markdown.svelte.page/llms.txt',
	},
	maintenance: {
		lastRelease: { version: '2.5.1', date: '2026-12-23' },
		lastCommit: '2026-12-23',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@humanspeak/svelte-markdown', 'https://github.com/humanspeak/svelte-markdown'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Default URL and attribute sanitizers are applied to links and raw HTML; the docs security page explains how to change them.',
		'Syntax highlighting, math and Mermaid diagrams are opt-in and use optional peer packages (Shiki or TanStack Highlight, KaTeX, Mermaid).',
		'A continuation of the older svelte-markdown package; the LICENSE also names its original author.',
	],
})
