import { defineLibrary } from '../schema'

const site = 'https://feuersteiner.github.io/bref-ui'
const gh = 'https://github.com/feuersteiner/bref-ui/blob/main'

export default defineLibrary({
	id: 'bref-ui',
	name: 'Bref-ui',
	description:
		'Svelte 5 components with scoped CSS and theme tokens, imported from the package or copied into your project as source with its CLI.',
	docs: site,
	repository: 'https://github.com/feuersteiner/bref-ui',
	packages: ['bref-ui'],
	license: {
		spdx: 'MIT',
		url: `${gh}/LICENSE`,
	},
	svelte: {
		supported: [5],
		peerRange: '^5.56.1',
		runes: true,
	},
	version: '3.1.1',
	styling: ['css', 'copy-paste'],
	dependencies: [],
	features: ['typescript', 'runes', 'semantic-colors', 'theming', 'dark-mode', 'forms', 'icons', 'cli'],
	components: [
		{ id: 'button', name: 'Button', docs: `${site}/button` },
		{ id: 'chip', name: 'PillGroup', docs: `${site}/pill-group`, notes: 'A list of Pills, which can be removable.' },
		{ id: 'toggle-group', name: 'PillChoiceGroup', docs: `${site}/pill-choice-group`, notes: 'Single or multiple choice shown as Pills.' },
		{ id: 'input', name: 'TextInput', docs: `${site}/text-input` },
		{ id: 'textarea', name: 'TextArea', docs: `${site}/text-area` },
		{ id: 'checkbox', name: 'Checkbox', docs: `${site}/checkbox` },
		{ id: 'switch', name: 'Switch', docs: `${site}/switch` },
		{ id: 'select', name: 'Select', docs: `${site}/select` },
		{ id: 'combobox', name: 'Combobox', docs: `${site}/combobox` },
		{ id: 'dialog', name: 'Dialog', docs: `${site}/dialog` },
		{ id: 'popover', name: 'Popover', docs: `${site}/popover` },
		{ id: 'tabs', name: 'Tabs', docs: `${site}/tabs` },
		{ id: 'card', name: 'Surface', docs: `${site}/surface`, notes: 'A general flex container with tint, glass, shadow and radius options rather than a card with header and footer parts.' },
		{ id: 'progress', name: 'Progress', docs: `${site}/progress`, notes: 'Determinate or indeterminate, with an optional seek control.' },
		{ id: 'spinner', name: 'Spinner', docs: `${site}/spinner` },
		{ id: 'badge', name: 'Pill', docs: `${site}/pill`, notes: 'Can also be made clickable or removable.' },
		{ id: 'tree-view', name: 'TreeView', docs: `${site}/tree-view` },
		{ id: 'icon', name: 'Icon', docs: `${site}/icon`, notes: 'Renders Material Symbols by name.' },
		{ id: 'theme-switcher', name: 'ThemeModeToggle', docs: `${site}/library`, notes: 'Sets light, dark or system mode; it has no visible control, so you supply one.' },
	],
	ai: {
		status: 'welcomes',
		summary:
			'The maintainers call the library agent-first: the docs site publishes /llms.txt, the CLI has a docs command meant for agents, and a docs page covers agentic development.',
		sources: [`${site}/agents`, `${site}/llms.txt`, `${gh}/readme.md`],
		llmsTxt: `${site}/llms.txt`,
		upstreamContributing: `Their CONTRIBUTING.md says pull requests are not accepted; send feedback through GitHub issues or Discord. Details: ${gh}/CONTRIBUTING.md`,
	},
	maintenance: {
		lastRelease: { version: '3.1.1', date: '2026-11-03' },
		lastCommit: '2026-12-08',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/bref-ui', 'https://github.com/feuersteiner/bref-ui'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Render the Theme component once at the app root: it provides the palette, a global reset and the Material Symbols icon font. Components do not load it themselves.',
		'The CLI copies source into your project; keep bref-ui installed for its shared types. The copied Theme has no palette prop.',
		'Documented components with no canonical id here: Theme.',
		'Ready-made themes are published separately as bref-ui-themes.',
	],
})
