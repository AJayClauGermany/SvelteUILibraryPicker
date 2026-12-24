import { defineTool } from '../schema'

export default defineTool({
	id: 'ding',
	name: 'Ding',
	description:
		'Toast notifications with spring animations, where a new message can reshape the toast already on screen; styles are injected from JavaScript.',
	kind: 'component',
	docs: 'https://ding.yusufcengiz.dev/docs.html',
	repository: 'https://github.com/YusufCeng1z/ding',
	packages: ['@yusufceng1z/ding-svelte'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/YusufCeng1z/ding/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.0.0',
		runes: true,
	},
	version: '0.0.10',
	components: ['toast'],
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'The docs site serves an llms.txt, and the repo ships an agent skill that the README tells users how to install. The contributing guide has no AI rules, and the LICENSE is the standard MIT text.',
		sources: [
			'https://ding.yusufcengiz.dev/llms.txt',
			'https://github.com/YusufCeng1z/ding#optional-ding-skill',
			'https://github.com/YusufCeng1z/ding/blob/main/CONTRIBUTING.md',
		],
	},
	maintenance: {
		lastRelease: { version: '0.0.10', date: '2026-12-08' },
		lastCommit: '2026-12-08',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@yusufceng1z/ding-svelte', 'https://github.com/YusufCeng1z/ding'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'The Svelte package renders on top of the framework-free core, @yusufceng1z/ding; React and Vue packages share that core.',
		'No stylesheet to import. Colours and radius are set with CSS variables.',
		'Versions are still 0.0.x, so expect changes between releases.',
	],
})
