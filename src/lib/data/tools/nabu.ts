import { defineTool } from '../schema'

export default defineTool({
	id: 'nabu',
	name: 'Nabu',
	description:
		'A block-based rich text editor for Svelte 5 that stores documents as a Loro CRDT and lets you pick the blocks and behaviours as extensions.',
	kind: 'component',
	docs: 'https://nabu.aion.builders/docs',
	repository: 'https://github.com/aionbuilders/nabu',
	packages: ['@aionbuilders/nabu'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/aionbuilders/nabu/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.20.0',
		runes: true,
	},
	version: '0.1.9',
	components: ['rich-text-editor'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'The docs say the project is built with an AI assistant, but nothing addresses using Nabu with AI tools. No llms.txt or MCP server was found; the LICENSE is the standard MIT text.',
		sources: [
			'https://github.com/aionbuilders/nabu/blob/main/CONTRIBUTING.md',
			'https://nabu.aion.builders/architecture/how-it-is-made',
		],
		upstreamContributing: 'AI-assisted pull requests are accepted when they are disclosed and the author has reviewed every line.',
	},
	maintenance: {
		lastRelease: { version: '0.1.9', date: '2026-11-21' },
		lastCommit: '2026-11-21',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@aionbuilders/nabu', 'https://github.com/aionbuilders/nabu'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Public beta: the README warns the API may change before 1.0.',
		'Loro is loaded as WebAssembly, so a Vite setup is required; the package ships a Vite plugin (@aionbuilders/nabu/vite) for it.',
		'The toolbar, slash menu and drag handle are optional parts imported from @aionbuilders/nabu/ui.',
		'The project lists tables, mobile keyboards, Firefox, Safari and collaboration between machines as known gaps.',
	],
})
