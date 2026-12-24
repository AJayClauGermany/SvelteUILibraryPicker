import { defineTool } from '../schema'

export default defineTool({
	id: 'opaline',
	name: 'Opaline',
	description:
		'Generates SVG avatars from a seed string in a choice of art styles, with a Svelte 5 component for single avatars and groups.',
	kind: 'component',
	docs: 'https://inlaylab.github.io/Opaline/docs/svelte/',
	repository: 'https://github.com/Inlaylab/Opaline',
	packages: ['@inlaylab/opaline-svelte', '@inlaylab/opaline'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/Inlaylab/Opaline/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '>=5.20',
		runes: true,
	},
	version: '1.5.0',
	components: ['avatar'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'No llms.txt, MCP server, AGENTS.md/CLAUDE.md or AI section in the contributing guide was found; the LICENSE is the standard MIT text.',
		sources: [
			'https://github.com/Inlaylab/Opaline/blob/main/CONTRIBUTING.md',
			'https://github.com/Inlaylab/Opaline/blob/main/LICENSE',
		],
	},
	maintenance: {
		lastRelease: { version: '1.5.0', date: '2026-12-14' },
		lastCommit: '2026-12-14',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@inlaylab/opaline-svelte', 'https://github.com/Inlaylab/Opaline'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Install @inlaylab/opaline-svelte for the component; each art style is imported from the framework-free core, @inlaylab/opaline.',
		'The same seed and options produce the same SVG on the server and in the browser.',
		'React, Vue, Angular and Web Component packages are published from the same repo.',
	],
})
