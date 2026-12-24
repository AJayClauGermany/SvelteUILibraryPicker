import { defineTool } from '../schema'

export default defineTool({
	id: 'event-calendar',
	name: 'Event Calendar',
	description:
		'A full-size drag and drop event calendar with day grid, time grid, list and resource timeline views, with components for Svelte 5, React, Vue and Angular and a plain JavaScript setup.',
	kind: 'component',
	// Docs site source: docs/src/content/docs in the repo, served under /calendar/.
	docs: 'https://vkurko.github.io/calendar/usage/',
	repository: 'https://github.com/vkurko/calendar',
	packages: ['@event-calendar/core'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/vkurko/calendar/blob/master/LICENSE',
	},
	// No svelte peerDependency: svelte (^5.61.1 in 5.24.2) is a regular dependency, so peerRange is omitted.
	svelte: {
		supported: [5],
		runes: true,
	},
	version: '5.24.2',
	components: ['event-calendar'],
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'The docs site publishes an llms.txt with abridged, complete and per-topic documentation sets. No MCP server or AI clause in CONTRIBUTING.md or the MIT LICENSE was found; the AGENTS.md in docs/ only covers working on the docs site.',
		sources: [
			'https://vkurko.github.io/calendar/llms.txt',
			'https://github.com/vkurko/calendar/blob/master/CONTRIBUTING.md',
			'https://github.com/vkurko/calendar/blob/master/LICENSE',
		],
		llmsTxt: 'https://vkurko.github.io/calendar/llms.txt',
	},
	maintenance: {
		lastRelease: { version: '6.0.0-beta.1', date: '2026-12-20' },
		lastCommit: '2026-12-21',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/@event-calendar/core', 'https://github.com/vkurko/calendar'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Svelte is a regular dependency, not a peer: Svelte apps import the Calendar component (resolved through the package’s svelte export condition), React, Vue and Angular have their own component packages (added in 5.22.0), and other apps call createCalendar() or use the @event-calendar/build browser bundle.',
		'Views come from plugins passed to the calendar (DayGrid, List, TimeGrid, Timeline, ResourceTimeGrid, ResourceTimeline); dragging, resizing and selecting need the Interaction plugin as well.',
		'The Svelte component pulls in its own CSS; the plain JavaScript setup imports @event-calendar/core/index.css. A dark theme is enabled with the ec-dark or ec-auto-dark class, and colours are CSS variables.',
		'Options are modelled on FullCalendar, so FullCalendar configs translate fairly directly. A live demo runs at https://vkurko.github.io/calendar/.',
		'Version 6 is in beta and no longer uses Svelte inside: the Svelte component moves to a separate @event-calendar/svelte package, is renamed EventCalendar and needs its stylesheet imported. See https://vkurko.github.io/calendar/version-6/. The facts here describe the 5.x release.',
	],
})
