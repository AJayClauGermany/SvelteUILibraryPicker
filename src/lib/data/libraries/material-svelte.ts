import { defineLibrary } from '../schema'

const site = 'https://material-svelte.flenze.com/docs'
const d = `${site}/components`
const gh = 'https://github.com/olegpolin/material-svelte/blob/main'
const ui = `${gh}/src/lib/registry/ui`
const install = `${site}/installation`

export default defineLibrary({
	id: 'material-svelte',
	name: 'Material Svelte',
	description:
		'A shadcn-svelte registry that restyles shadcn-svelte components after Material Design 3 Expressive, added to your project as source files with the shadcn-svelte CLI.',
	docs: site,
	repository: 'https://github.com/olegpolin/material-svelte',
	packages: ['shadcn-svelte'],
	license: {
		spdx: 'MIT',
		url: `${gh}/LICENSE`,
	},
	svelte: {
		supported: [5],
		runes: true,
	},
	version: '0.0.1',
	styling: ['copy-paste', 'tailwind'],
	dependencies: [
		{ package: 'tailwindcss', kind: 'tailwind', range: '^4.1.18', required: true, notes: 'The install guide requires Tailwind CSS v4; the range is the one the repo itself builds with.', source: install },
		{ package: '@sveltejs/kit', kind: 'framework', required: true, notes: 'The install guide asks for a SvelteKit project; the component source itself does not import $app modules.', source: install },
		{ package: '@lucide/svelte', kind: 'peer', range: '^1.14.0', required: true, notes: 'Many components import its icons.', source: `${ui}/checkbox/checkbox.svelte` },
		{ package: 'svelte-sonner', kind: 'peer', range: '^1.1.1', required: false, notes: 'Only for Sonner.', source: `${ui}/sonner/sonner.svelte` },
		{ package: 'mode-watcher', kind: 'peer', range: '^1.1.0', required: false, notes: 'Only for Sonner, which follows the current mode.', source: `${ui}/sonner/sonner.svelte` },
		{ package: 'bits-ui', kind: 'peer', required: true, notes: 'Headless layer behind most components; the CLI installs it when you add a component that uses it.', source: `${ui}/dialog/dialog.svelte` },
		{ package: 'tailwind-variants', kind: 'peer', required: false, notes: 'Used for the variants of Button and a few other components.', source: `${ui}/button/button.svelte` },
		{ package: '@fontsource-variable/roboto', kind: 'peer', required: false, notes: 'Text font of the theme; the guide lets you keep your own fonts instead.', source: install },
		{ package: '@fontsource-variable/geist-mono', kind: 'peer', required: false, notes: 'Code font of the theme; optional like the text font.', source: install },
	],
	features: ['typescript', 'runes', 'semantic-colors', 'theming', 'dark-mode', 'forms'],
	components: [
		{ id: 'accordion', name: 'Accordion', docs: `${d}/accordion` },
		{ id: 'avatar', name: 'Avatar', docs: `${d}/avatar` },
		{ id: 'badge', name: 'Badge', docs: `${d}/badge` },
		{ id: 'button', name: 'Button', docs: `${d}/button` },
		{ id: 'button-group', name: 'Button Group', docs: `${d}/button-group` },
		{ id: 'card', name: 'Card', docs: `${d}/card` },
		{ id: 'checkbox', name: 'Checkbox', docs: `${d}/checkbox` },
		{ id: 'command-palette', name: 'Command', docs: `${d}/command` },
		{ id: 'dialog', name: 'Dialog', docs: `${d}/dialog` },
		{ id: 'drawer', name: 'Sheet', docs: `${d}/sheet`, notes: 'A dialog that slides in from an edge of the screen.' },
		{ id: 'dropdown-menu', name: 'Dropdown Menu', docs: `${d}/dropdown-menu` },
		{ id: 'empty-state', name: 'Empty', docs: `${d}/empty` },
		{ id: 'form', name: 'Field', docs: `${d}/field`, notes: 'Groups a label, control and help or error text into a form field.' },
		{ id: 'input', name: 'Input', docs: `${d}/input`, notes: 'A separate Input Group component adds buttons, text or icons around the field.' },
		{ id: 'list', name: 'Item', docs: `${d}/item`, notes: 'A row with media, title, description and actions; items can be grouped into a list.' },
		{ id: 'label', name: 'Label', docs: `${d}/label` },
		{ id: 'navigation-menu', name: 'Navigation Menu', docs: `${d}/navigation-menu` },
		{ id: 'popover', name: 'Popover', docs: `${d}/popover` },
		{ id: 'progress', name: 'Progress', docs: `${d}/progress` },
		{ id: 'radio-group', name: 'Radio Group', docs: `${d}/radio-group` },
		{ id: 'scroll-area', name: 'Scroll Area', docs: `${d}/scroll-area` },
		{ id: 'select', name: 'Select', docs: `${d}/select`, notes: 'No Select.Value part or placeholder prop; write the placeholder text inside Select.Trigger yourself.' },
		{ id: 'separator', name: 'Separator', docs: `${d}/separator` },
		{ id: 'sidebar', name: 'Sidebar', docs: `${d}/sidebar` },
		{ id: 'skeleton', name: 'Skeleton', docs: `${d}/skeleton` },
		{ id: 'slider', name: 'Slider', docs: `${d}/slider` },
		{ id: 'toast', name: 'Sonner', docs: `${d}/sonner`, notes: 'A styled wrapper around svelte-sonner.' },
		{ id: 'spinner', name: 'Spinner', docs: `${d}/spinner` },
		{ id: 'switch', name: 'Switch', docs: `${d}/switch` },
		{ id: 'tabs', name: 'Tabs', docs: `${d}/tabs` },
		{ id: 'textarea', name: 'Textarea', docs: `${d}/textarea` },
		{ id: 'tooltip', name: 'Tooltip', docs: `${d}/tooltip` },
	],
	ai: {
		status: 'no-statement',
		summary:
			'No AI policy found: the repo has no llms.txt, AGENTS.md, CLAUDE.md or CONTRIBUTING file, the docs site serves no llms.txt, and the README and docs source say nothing about AI use.',
		sources: [
			'https://github.com/olegpolin/material-svelte',
			`${gh}/README.md`,
		],
	},
	maintenance: {
		lastCommit: '2026-12-22',
		checked: '2026-12-24',
		sources: ['https://github.com/olegpolin/material-svelte'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Installed from a shadcn-svelte registry: run shadcn-svelte init, copy the theme blocks from the repo stylesheet, then add each component with the shadcn-svelte CLI and the registry URL shown on its docs page. There is no npm package of its own.',
		'No releases or tags yet; the version is the repo package.json version (a private package), checked at commit 414ab9b (2026-12-22).',
		'Unrelated to the older npm package material-svelte, which comes from a different repository (material-svelte/material-svelte).',
		'The project states it is not affiliated with Google or the official Material Design team.',
		'Components are based on shadcn-svelte, so for their props see the shadcn-svelte and Bits UI docs.',
		'Components also import @lucide/svelte icons, and Sonner imports svelte-sonner and mode-watcher; the CLI installs packages a component needs.',
		'Theming and dark mode docs pages point to the shadcn-svelte docs; the theme itself ships light and dark CSS variable blocks.',
	],
})
