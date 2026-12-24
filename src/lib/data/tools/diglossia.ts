import { defineTool } from '../schema'

export default defineTool({
	id: 'diglossia',
	name: 'diglossia',
	description:
		'A small synchronous dictionary that reads interface text and database-backed content translations through one lookup, with a Svelte 5 context adapter.',
	kind: 'utility',
	docs: 'https://github.com/cailenfisher/diglossia#readme',
	repository: 'https://github.com/cailenfisher/diglossia',
	packages: ['diglossia'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/cailenfisher/diglossia/blob/main/LICENSE',
	},
	svelte: {
		supported: [5],
		peerRange: '^5.0.0',
		runes: true,
	},
	version: '0.3.0',
	components: ['i18n'],
	usedBy: [],
	ai: {
		status: 'no-statement',
		summary:
			'No llms.txt, MCP server or stated AI policy was found; the CLAUDE.md in the repo describes its own code and rules for working on it.',
		sources: [
			'https://github.com/cailenfisher/diglossia',
			'https://github.com/cailenfisher/diglossia/blob/main/CLAUDE.md',
		],
	},
	maintenance: {
		lastRelease: { version: '0.3.0', date: '2026-10-07' },
		lastCommit: '2026-10-06',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/diglossia', 'https://github.com/cailenfisher/diglossia'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'New and 0.x (first released September 2026); the README says the API may change before 1.0.',
		'It does not fetch translations or choose a locale: you pass it data you have already queried.',
		'The Svelte adapter is diglossia/svelte; the package also has a React adapter, and both peers are optional.',
	],
})
