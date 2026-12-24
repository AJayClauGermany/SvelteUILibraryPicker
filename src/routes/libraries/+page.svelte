<script module lang="ts">
	export const frontmatter = {
		title: 'Libraries',
		description: 'Every Svelte UI library we track, with Svelte version support, styling approach, license and links to official docs.',
	}
</script>

<script lang="ts">
	import { url } from '#lib/url.ts'
	import LibraryCard from '#lib/components/LibraryCard.svelte'
	import type { FeatureTag, MaintenanceStatus, ToolingKind } from '#lib/data/index.ts'
	import { dependencyKindLabels, featureInfo, libraries, licenseLabel, maintenanceInfo, maintenanceStatus, maintenanceStatuses, requiredTooling, usedFeatureTags, usedToolingKinds } from '#lib/data/index.ts'

	let query = $state('')
	let svelteMajor = $state('5')
	let styling = $state('')
	let license = $state('')
	/** '' = any, 'none' = no extra build tooling, otherwise a tooling kind. */
	let tooling = $state<'' | 'none' | ToolingKind>('')
	let features = $state<FeatureTag[]>([])
	let maintenance = $state<'' | MaintenanceStatus>('')

	const stylingOptions = [...new Set(libraries.flatMap(l => l.styling))].sort()
	const licenseOptions = [...new Set(libraries.map(l => licenseLabel(l.license)))].sort()

	const filtered = $derived(
		libraries.filter((l) => {
			const q = query.trim().toLowerCase()
			if (q && !`${l.name} ${l.description} ${l.packages.join(' ')}`.toLowerCase().includes(q)) return false
			if (svelteMajor && !l.svelte.supported.includes(Number(svelteMajor) as 3 | 4 | 5)) return false
			if (styling && !l.styling.includes(styling as never)) return false
			if (license && licenseLabel(l.license) !== license) return false
			const tools = requiredTooling(l)
			if (tooling === 'none' && tools.length) return false
			if (tooling && tooling !== 'none' && !tools.includes(tooling)) return false
			if (maintenance && maintenanceStatus(l) !== maintenance) return false
			if (!features.every(f => l.features.includes(f))) return false
			return true
		}),
	)
</script>

<p>
	Pick a library to see what it offers, then head to its <strong>official documentation</strong> —
	that's always the source of truth. Want to see them side by side? Try <a href={url('/compare/')}>Compare</a>.
</p>

<div class="ulp-filters">
	<label>Search<input type="search" bind:value={query} placeholder="Name or package…" /></label>
	<label>Svelte version
		<select bind:value={svelteMajor}>
			<option value="">Any</option>
			<option value="5">Svelte 5</option>
			<option value="4">Svelte 4</option>
			<option value="3">Svelte 3</option>
		</select>
	</label>
	<label>Styling
		<select bind:value={styling}>
			<option value="">Any</option>
			{#each stylingOptions as s (s)}<option value={s}>{s}</option>{/each}
		</select>
	</label>
	<label>License
		<select bind:value={license}>
			<option value="">Any</option>
			{#each licenseOptions as s (s)}<option value={s}>{s}</option>{/each}
		</select>
	</label>
	<label>Build tooling
		<select bind:value={tooling}>
			<option value="">Any</option>
			<option value="none">None needed</option>
			{#each usedToolingKinds as k (k)}<option value={k}>Needs {dependencyKindLabels[k]}</option>{/each}
		</select>
	</label>
	<label>Maintenance
		<select bind:value={maintenance}>
			<option value="">Any</option>
			{#each maintenanceStatuses as s (s)}<option value={s} title={maintenanceInfo[s].description}>{maintenanceInfo[s].label}</option>{/each}
		</select>
	</label>
</div>

<fieldset class="features">
	<legend>Features <a href={url('/guide/features/')} class="ulp-muted">(what these mean)</a></legend>
	{#each usedFeatureTags as f (f)}
		<label class="ulp-chip pick" class:on={features.includes(f)} title={featureInfo[f].description}>
			<input type="checkbox" value={f} bind:group={features} />
			{featureInfo[f].label}
		</label>
	{/each}
</fieldset>

<p class="ulp-muted" aria-live="polite">{filtered.length} of {libraries.length} libraries</p>

<div class="grid">
	{#each filtered as library (library.id)}
		<LibraryCard {library} />
	{:else}
		<p>No library matches these filters.</p>
	{/each}
</div>

<style>
	.features {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		border: 0;
		padding: 0;
		margin: 0 0 1rem;
	}
	.features legend {
		font-size: 0.8rem;
		margin-bottom: 0.4rem;
	}
	.pick {
		cursor: pointer;
		font-size: 0.85rem;
	}
	.pick input {
		margin: 0;
	}
	.pick.on {
		border-color: var(--ulp-accent);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 1rem;
	}
</style>
