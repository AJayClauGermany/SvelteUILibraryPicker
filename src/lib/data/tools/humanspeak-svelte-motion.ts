import { defineTool } from '../schema'

export default defineTool({
	id: 'humanspeak-svelte-motion',
	name: '@humanspeak/svelte-motion',
	description:
		'Animation components and utilities for Svelte 5 following the Framer Motion API, including enter and exit, layout, drag, gesture and scroll-linked animation.',
	kind: 'headless',
	docs: 'https://motion.svelte.page/docs',
	repository: 'https://github.com/humanspeak/svelte-motion',
	packages: ['@humanspeak/svelte-motion'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/humanspeak/svelte-motion/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.0.0',
		runes: true,
	},
	version: '15.0.4',
	components: ['animation', 'gestures', 'drag-and-drop'],
	usedBy: [
		{
			library: 'mielui',
			how: 'Components such as File Upload animate with it.',
			source: 'https://github.com/mielsense/mielui/blob/v0.5.0/packages/mielui/src/components/file-upload/file-upload.svelte',
		},
	],
	ai: {
		status: 'welcomes',
		summary:
			'Publishes llms.txt, llms-full.txt and Markdown copies of docs pages; the repo has AGENTS.md, CLAUDE.md and a contributing guide written for both people and agents.',
		sources: [
			'https://motion.svelte.page/llms.txt',
			'https://github.com/humanspeak/svelte-motion/blob/main/CONTRIBUTING.md',
			'https://github.com/humanspeak/svelte-motion/blob/main/CLAUDE.md',
		],
		llmsTxt: 'https://motion.svelte.page/llms.txt',
	},
	maintenance: {
		lastRelease: { version: '15.0.4', date: '2026-12-17' },
		lastCommit: '2026-12-20',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@humanspeak/svelte-motion', 'https://github.com/humanspeak/svelte-motion'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Built on the motion and motion-dom packages. It is a different package from the older svelte-motion on npm.',
		'Major versions move quickly (15.x at the time of checking), so check the release notes before upgrading.',
		'Drag to reorder is provided by the Reorder components.',
	],
})
