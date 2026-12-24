import { defineTool } from '../schema'

export default defineTool({
	id: 'frimousse-svelte',
	name: 'Frimousse for Svelte',
	description:
		'An unstyled emoji picker built from composable parts, a Svelte 5 port of the React library Frimousse by Liveblocks.',
	kind: 'headless',
	docs: 'https://frimousse.gyen.dev',
	repository: 'https://github.com/gyenabubakar/frimousse',
	packages: ['@gyen/frimousse'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/gyenabubakar/frimousse/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.25.0',
		runes: true,
	},
	version: '0.1.1',
	components: ['emoji-picker'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'The repo has an AGENTS.md with notes for agents working on the port itself; it says nothing about people using the package. No llms.txt, MCP server or contributing guide was found, and the LICENSE is the standard MIT text.',
		sources: [
			'https://github.com/gyenabubakar/frimousse/blob/main/AGENTS.md',
			'https://github.com/gyenabubakar/frimousse/blob/main/LICENSE',
		],
	},
	maintenance: {
		lastRelease: { version: '0.1.1', date: '2026-10-11' },
		lastCommit: '2026-10-11',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@gyen/frimousse', 'https://github.com/gyenabubakar/frimousse'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'A third-party port, separate from the React package published by Liveblocks.',
		'Emoji data comes from Emojibase and is fetched and cached in the browser.',
		'The docs also offer a ready-styled version that installs through the shadcn-svelte registry.',
		'A 0.x package with its first releases in October 2026.',
	],
})
