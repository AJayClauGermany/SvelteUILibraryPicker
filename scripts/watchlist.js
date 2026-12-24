/**
 * Libraries and tools we decided not to list yet, and what would change that.
 *
 * `pnpm check:updates` (and so the weekly `data-health` issue) reports an item when npm has a
 * newer release than `seen`, so nobody has to keep an issue open to remember them. When one is
 * reported: check whether the reason still holds. If it does, set `seen` and `checked`; if not,
 * open a library or tool request and delete the item here once the entry is merged.
 *
 * - `seen`: npm's `latest` when we last looked; leave it out while the package isn't on npm.
 * - `stableOnly`: true when it waits for a stable release, so newer prereleases stay quiet.
 */
export const watchlist = [
	{
		name: 'Quaff (Material Design 3)',
		package: '@quaffui/quaff',
		seen: '1.0.0-beta38',
		stableOnly: true,
		reason: 'Prerelease only.',
		checked: '2026-12-24',
	},
	{
		name: 'svelte-fui',
		package: '@svelte-fui/core',
		seen: '1.0.0-alpha.20',
		stableOnly: true,
		reason: 'Alpha only, without a docs site.',
		checked: '2026-12-24',
	},
	{
		name: 'fox ui',
		package: '@foxui/core',
		seen: '0.9.1',
		reason: 'Its README calls it a public alpha.',
		checked: '2026-12-24',
	},
	{
		name: 'FluentUI Svelte',
		package: 'fluentui-svelte',
		seen: '0.9.2',
		reason: 'Its README says the docs site is still being built.',
		checked: '2026-12-24',
	},
	{
		name: 'MUKADE UI',
		package: 'mukade-ui',
		seen: '1.2.0',
		reason: 'Per-component docs URLs could not be verified: the docs site did not answer and its source is not public.',
		checked: '2026-12-24',
	},
	{
		name: 'Uniface Element',
		package: '@ticatec/uniface-element',
		seen: '5.1.1',
		reason: 'No docs site.',
		checked: '2026-12-24',
	},
	{
		name: 'Sina UI',
		package: 'sinaui',
		reason: 'Its docs install with `npx sinaui`, but nobody has published that name on npm, so whoever registers it first controls what the command runs. List it once its own maintainers publish it.',
		checked: '2026-12-24',
	},
]
