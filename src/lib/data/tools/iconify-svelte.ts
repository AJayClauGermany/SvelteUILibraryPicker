import { defineTool } from '../schema'

export default defineTool({
	id: 'iconify-svelte',
	name: 'Iconify for Svelte',
	description:
		'A single Svelte Icon component that renders any icon from the Iconify collections as SVG, fetching icon data on demand from the Iconify API or from icons you register offline.',
	kind: 'component',
	docs: 'https://iconify.design/docs/icon-components/svelte/',
	repository: 'https://github.com/iconify/iconify',
	packages: ['@iconify/svelte'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/iconify/iconify/blob/main/license.txt',
		notes: 'The component is MIT; each icon set it loads keeps its own license (listed per set on the Iconify icon sets site).',
	},
	svelte: {
		supported: [5],
		peerRange: '>5.0.0',
		runes: true,
	},
	version: '5.2.5',
	components: ['icon'],
	usedBy: [
		{
			library: 'lily',
			how: 'Its components import the Iconify Icon component for their icons; the CLI adds @iconify/svelte.',
			source: 'https://github.com/levish0/lily-svelte/blob/main/docs/src/lib/registry/ui/accordion/accordion-trigger.svelte',
		},
	],
	ai: {
		status: 'no-statement',
		summary:
			'No llms.txt (iconify.design/llms.txt returns 404), MCP server, AGENTS.md or AI section was found on the docs site, in the iconify monorepo (README, CONTRIBUTING) or in the documentation source repo.',
		sources: [
			'https://github.com/iconify/iconify/blob/main/CONTRIBUTING.md',
			'https://github.com/iconify/documentation',
		],
	},
	maintenance: {
		lastRelease: { version: '5.2.5', date: '2026-12-05' },
		lastCommit: '2026-12-05',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@iconify/svelte', 'https://github.com/iconify/iconify'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Version 5.x is Svelte 5 only. The svelte3 dist-tag points to 4.2.0 (peer `>4.0.0`) for Svelte 4 projects, and 3.x declares a peer of `*`.',
		'By default icon data is loaded at runtime from the public Iconify API; the package also has an offline entry point for icons you bundle yourself.',
		'The component README links to an SSR-friendlier alternative, the iconify-icon web component, for projects that hit hydration issues.',
		'The docs page speaks of a 6.0.0 release and tells Svelte 4 projects to install @iconify/svelte@4, while the latest version on npm at the time of checking was 5.2.5 and no 6.x was published.',
		'm3-svelte renders icon objects in the Iconify data format (@iconify/types) with its own Icon component; it does not use this package.',
	],
})
