import { defineLibrary } from '../schema'

// Docs routes live in src/routes/components/<slug>/+page.svx in the repo.
const d = 'https://trioxide.obelus.fi/components'
const repo = 'https://github.com/ObelusFi/trioxide'

export default defineLibrary({
	id: 'trioxide',
	name: 'Trioxide',
	description:
		'Svelte 5 components for interactive pieces such as dock layouts, node graphs, context menus and drag reordering, styled with plain CSS or by your own snippets.',
	docs: 'https://trioxide.obelus.fi',
	repository: repo,
	packages: ['@obelusfi/trioxide'],
	license: { spdx: 'MIT', url: `${repo}/blob/master/LICENCE` },
	svelte: { supported: [5], peerRange: '^5.0.0', runes: true },
	version: '0.4.12',
	styling: ['css'],
	dependencies: [],
	features: ['typescript', 'theming', 'dark-mode', 'rtl', 'runes'],
	components: [
		{
			id: 'combobox',
			name: 'Autocomplete',
			docs: `${d}/autocomplete`,
			notes: 'Inline ghost-text completion for an input or textarea; there is no option list.',
		},
		{
			id: 'calendar',
			name: 'Calendar',
			docs: `${d}/calendar`,
			notes: 'You render the view in a snippet. Not exported by the 0.4.12 npm package.',
		},
		{ id: 'context-menu', name: 'Context Menu', docs: `${d}/context-menu` },
		{ id: 'resizable', name: 'Docker', docs: `${d}/docker`, notes: 'Dock layout: panes can be split, moved, resized and closed.' },
		{ id: 'node-editor', name: 'Flow', docs: `${d}/flow` },
		{ id: 'kbd', name: 'Kbd', docs: `${d}/kbd` },
		{ id: 'marquee', name: 'Marquee', docs: `${d}/marquee` },
		{ id: 'slider', name: 'Range 2D', docs: `${d}/range-2D`, notes: 'Two-axis slider with a handle you render.' },
		{ id: 'drag-and-drop', name: 'Swappable', docs: `${d}/swappable`, notes: 'Vertical list reordering.' },
		{
			id: 'tags-input',
			name: 'Tags',
			docs: `${d}/tags`,
			notes: 'In the 0.4.12 npm package the Tags export points to the Kbd component.',
		},
	],
	ai: {
		status: 'no-statement',
		summary: 'No llms.txt, agent instructions, contributing rules or AI terms found in the docs site, repository or LICENCE.',
		sources: [repo, `${repo}/blob/master/README.md`, `${repo}/blob/master/LICENCE`],
	},
	maintenance: {
		lastRelease: { version: '0.4.12', date: '2026-04-29' },
		lastCommit: '2026-04-29',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@obelusfi/trioxide', repo],
	},
	lastVerified: '2026-12-24',
	notes: [
		'The README describes the library as work in progress, with APIs that may change before a stable release.',
		'Documented components with no canonical id here: Viewport (pan and zoom canvas).',
		'Light and dark theme variables are exported as @obelusfi/trioxide/theme.css; some docs snippets use a different import path.',
	],
})
