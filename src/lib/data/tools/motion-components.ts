import { defineTool } from '../schema'

export default defineTool({
	id: 'motion-components',
	name: 'motion-components',
	description:
		'Framework-agnostic web components, built on Lit and Motion, for animated reveals, text effects, icons, charts and small widgets; the docs show use in Svelte and SvelteKit.',
	kind: 'component',
	docs: 'https://www.motion-components.dev/docs/',
	repository: 'https://github.com/tgomilar/motion-components',
	packages: ['motion-components'],
	license: {
		spdx: 'MIT',
		url: 'https://github.com/tgomilar/motion-components/blob/main/LICENSE',
	},
	version: '1.5.0',
	components: ['animation', 'effects', 'animated-value', 'marquee', 'carousel', 'lightbox', 'dialog', 'timer', 'progress', 'chart', 'code-block', 'icon', 'theme-switcher'],
	usedBy: [],
	ai: {
		status: 'welcomes',
		summary:
			'Publishes llms.txt, llms-full.txt, Markdown copies of docs pages and a docs page about using AI with it; the repo has AGENTS.md, CLAUDE.md and project skills.',
		sources: [
			'https://www.motion-components.dev/llms.txt',
			'https://www.motion-components.dev/docs/ai.md',
			'https://github.com/tgomilar/motion-components/blob/main/AGENTS.md',
		],
		llmsTxt: 'https://www.motion-components.dev/llms.txt',
	},
	maintenance: {
		lastRelease: { version: '1.5.0', date: '2026-10-23' },
		lastCommit: '2026-10-23',
		checked: '2026-12-24',
		sources: ['https://www.npmjs.com/package/motion-components', 'https://github.com/tgomilar/motion-components'],
	},
	lastVerified: '2026-12-24',
	notes: [
		'Framework-agnostic: there is no Svelte peer dependency, so no Svelte support data is recorded. The docs say Svelte needs no configuration and give a SvelteKit example for the preload CSS.',
		'Mapping: motion-counter is the animated value, motion-ticker the marquee, motion-slider (full-width slides) the carousel, motion-gallery the lightbox, motion-countdown the timer and motion-progress (a scroll progress bar) the progress entry.',
		'Documented components with no canonical id here: motion-image-compare, motion-flip-card, motion-typewriter and other text effects.',
	],
})
