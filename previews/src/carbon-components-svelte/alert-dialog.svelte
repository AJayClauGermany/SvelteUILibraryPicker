<!--
  Carbon ships its own CSS; all.css bundles its themes and the `theme` attribute on <html>
  picks one: "white" (its default) or "g100" in dark mode (set by previews/theme.svelte.ts).
  No styles of ours.
  Docs: https://svelte.carbondesignsystem.com/components/ConfirmModal
-->
<script lang="ts">
	import 'carbon-components-svelte/css/all.css'
	import { Button, ConfirmModal } from 'carbon-components-svelte'

	let open = $state(true)
</script>

<Button kind="danger" on:click={() => (open = true)}>Delete project</Button>

<ConfirmModal bind:open title="Delete this project?" confirmText="Delete">
	<p>All of its files will be removed for good.</p>
</ConfirmModal>
