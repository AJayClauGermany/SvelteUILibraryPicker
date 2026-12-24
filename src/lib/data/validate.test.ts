/**
 * Data validation — run with `pnpm validate`.
 *
 * These rules encode the project's promises: every entry links back to official docs,
 * licenses are recorded, and library AI boundaries are respected. If a rule blocks a
 * legitimate change, change the rule in the same PR and explain why.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { previews } from '../previews'
import { componentIds, components } from './components'
import { libraries, maintenanceStatus, tools } from './index'
import { nonVisualComponents, previewSkips } from './preview-skips'
import { canonicalProps, conventionInfo, getCanonicalProp, hasCanonicalProps } from './props'
import type { Library, Tool } from './schema'
import { apiStyleInfo, featureInfo } from './schema'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const today = new Date().toISOString().slice(0, 10)

function isHttpsUrl(value: string | undefined) {
	if (!value) return false
	try {
		return new URL(value).protocol === 'https:'
	}
	catch {
		return false
	}
}

/** Shared rules for the `maintenance` field of libraries and tools. */
function checkMaintenance(entry: Library | Tool) {
	const m = entry.maintenance
	expect(m, 'add a maintenance field (node scripts/maintenance-facts.js <id>)').toBeDefined()
	if (!m) return
	expect(m.checked).toMatch(ISO_DATE)
	expect(m.checked <= today, 'maintenance.checked is in the future').toBe(true)
	expect(m.lastRelease || m.lastCommit, 'record lastRelease, lastCommit or both').toBeTruthy()
	if (m.lastRelease) {
		expect(m.lastRelease.version.trim()).not.toBe('')
		expect(m.lastRelease.date).toMatch(ISO_DATE)
		expect(m.lastRelease.date <= m.checked, 'lastRelease is after the check date').toBe(true)
	}
	if (m.lastCommit) {
		expect(m.lastCommit).toMatch(ISO_DATE)
		expect(m.lastCommit <= m.checked, 'lastCommit is after the check date').toBe(true)
	}
	if (m.deprecated) {
		expect(m.deprecated.summary.trim(), 'describe the deprecation in your own words').not.toBe('')
		expect(isHttpsUrl(m.deprecated.source), `deprecated.source: ${m.deprecated.source}`).toBe(true)
	}
	expect(m.sources.length, 'add at least one source URL').toBeGreaterThan(0)
	for (const src of m.sources) expect(isHttpsUrl(src), `maintenance source: ${src}`).toBe(true)
	expect(maintenanceStatus(entry)).toBeDefined()
}

describe('component taxonomy', () => {
	it('uses kebab-case ids', () => {
		for (const id of componentIds) expect(id, id).toMatch(SLUG)
	})
})

describe('libraries', () => {
	const files = readdirSync(join(__dirname, 'libraries')).filter(f => f.endsWith('.ts'))

	it('has at least one library', () => {
		expect(libraries.length).toBeGreaterThan(0)
	})

	it('has unique ids that match their file names', () => {
		const ids = libraries.map(l => l.id)
		expect(new Set(ids).size).toBe(ids.length)
		expect(ids.sort()).toEqual(files.map(f => basename(f, '.ts')).sort())
	})

	for (const lib of libraries) {
		describe(lib.id, () => {
			it('has no TODO left from `pnpm new`', () => {
				// Reads the source, so a TODO left in a comment next to a valid-looking value counts too.
				const src = readFileSync(join(__dirname, 'libraries', `${lib.id}.ts`), 'utf8')
				expect(src.match(/^.*\bTODO\b.*$/m)?.[0]?.trim(), 'replace or remove every TODO from the scaffold').toBeUndefined()
			})

			it('has a valid slug and basic fields', () => {
				expect(lib.id).toMatch(SLUG)
				expect(lib.name.trim()).not.toBe('')
				expect(lib.description.trim()).not.toBe('')
				expect(lib.description.length, 'keep descriptions to one short sentence').toBeLessThanOrEqual(200)
				expect(lib.packages.length).toBeGreaterThan(0)
				expect(lib.version.trim()).not.toBe('')
			})

			it('links to official docs, repo and license (https)', () => {
				expect(isHttpsUrl(lib.docs), `docs: ${lib.docs}`).toBe(true)
				expect(isHttpsUrl(lib.repository), `repository: ${lib.repository}`).toBe(true)
				expect(isHttpsUrl(lib.license.url), `license.url: ${lib.license.url}`).toBe(true)
				expect(lib.license.spdx.trim()).not.toBe('')
				if (lib.license.spdx.startsWith('LicenseRef-')) expect(lib.license.notes, 'explain a license without an SPDX id in license.notes').toBeTruthy()
			})

			it('declares Svelte support', () => {
				expect(lib.svelte.supported.length).toBeGreaterThan(0)
			})

			it('records maintenance facts', () => checkMaintenance(lib))

			it('has a valid lastVerified date', () => {
				expect(lib.lastVerified).toMatch(ISO_DATE)
				expect(lib.lastVerified <= today, 'lastVerified is in the future').toBe(true)
			})

			it('backs its AI policy with sources (unless unreviewed)', () => {
				expect(lib.ai.summary.trim()).not.toBe('')
				if (lib.ai.status !== 'unreviewed')
					expect(lib.ai.sources.length, 'add at least one source URL').toBeGreaterThan(0)
				for (const src of lib.ai.sources) expect(isHttpsUrl(src), src).toBe(true)
				if (lib.ai.llmsTxt) expect(isHttpsUrl(lib.ai.llmsTxt)).toBe(true)
			})

			it('lists project dependencies with a source and consistent styling', () => {
				const seen = new Set<string>()
				for (const d of lib.dependencies) {
					expect(d.package.trim(), 'dependency package name').not.toBe('')
					expect(seen.has(d.package), `duplicate dependency "${d.package}"`).toBe(false)
					seen.add(d.package)
					expect(lib.packages, `"${d.package}" is already one of the library's packages`).not.toContain(d.package)
					expect(d.package, 'svelte itself is implied').not.toBe('svelte')
					expect(isHttpsUrl(d.source), `${d.package} source: ${d.source}`).toBe(true)
				}
				// Tailwind-styled libraries must say which Tailwind they need, and vice versa.
				const needsTailwind = lib.dependencies.some(d => d.kind === 'tailwind' && d.required)
				expect(needsTailwind, 'styling "tailwind" needs a required tailwind dependency (and the reverse)')
					.toBe(lib.styling.includes('tailwind'))
			})

			it('uses known feature tags once each', () => {
				for (const f of lib.features) expect(f in featureInfo, `unknown feature "${f}"`).toBe(true)
				expect(new Set(lib.features).size, 'duplicate feature tag').toBe(lib.features.length)
			})

			it('maps components to canonical ids, each with a docs link', () => {
				const seen = new Set<string>()
				for (const c of lib.components) {
					expect(c.id in components, `unknown component id "${c.id}" — add it to components.ts`).toBe(true)
					expect(seen.has(c.id), `duplicate component id "${c.id}"`).toBe(false)
					seen.add(c.id)
					expect(isHttpsUrl(c.docs), `${c.id} docs: ${c.docs}`).toBe(true)
				}
			})

			it('maps component props to canonical props, with a source', () => {
				for (const c of lib.components) {
					if (!c.api) continue
					expect(hasCanonicalProps(c.id), `${c.id}: no canonical props in props.ts, so drop "api" or add them`).toBe(true)
					expect(c.api.style in apiStyleInfo, `${c.id}: unknown api.style "${c.api.style}"`).toBe(true)
					expect(c.api.parts.length, `${c.id}: list the parts you write`).toBeGreaterThan(0)
					expect(isHttpsUrl(c.api.source), `${c.id} api.source: ${c.api.source}`).toBe(true)
					for (const [prop, m] of Object.entries(c.api.props)) {
						expect(getCanonicalProp(c.id, prop), `${c.id}: unknown canonical prop "${prop}"`).toBeDefined()
						if (m === null) continue
						expect(m.name.trim(), `${c.id}.${prop}: empty name`).not.toBe('')
						if (m.values) expect(m.values.length, `${c.id}.${prop}: empty values`).toBeGreaterThan(0)
					}
				}
			})

			it('backs each convention with a source', () => {
				for (const [id, conv] of Object.entries(lib.conventions ?? {})) {
					expect(id in conventionInfo, `unknown convention "${id}"`).toBe(true)
					expect(conv!.value.trim(), `${id}: empty value`).not.toBe('')
					expect(isHttpsUrl(conv!.source), `${id} source: ${conv!.source}`).toBe(true)
				}
			})
		})
	}
})

describe('canonical props', () => {
	it('only cover known components, with camelCase prop ids', () => {
		for (const [id, props] of Object.entries(canonicalProps)) {
			expect(id in components, `unknown component "${id}"`).toBe(true)
			for (const prop of Object.keys(props)) expect(prop).toMatch(/^[a-z][a-zA-Z]*$/)
		}
	})
})

describe('tools', () => {
	const files = readdirSync(join(__dirname, 'tools')).filter(f => f.endsWith('.ts'))

	it('has unique ids that match their file names', () => {
		const ids = tools.map(t => t.id)
		expect(new Set(ids).size).toBe(ids.length)
		expect(ids.sort()).toEqual(files.map(f => basename(f, '.ts')).sort())
	})

	for (const tool of tools) {
		describe(tool.id, () => {
			it('has no TODO left from `pnpm new`', () => {
				// Reads the source, so a TODO left in a comment next to a valid-looking value counts too.
				const src = readFileSync(join(__dirname, 'tools', `${tool.id}.ts`), 'utf8')
				expect(src.match(/^.*\bTODO\b.*$/m)?.[0]?.trim(), 'replace or remove every TODO from the scaffold').toBeUndefined()
			})

			it('has a valid slug and basic fields', () => {
				expect(tool.id).toMatch(SLUG)
				expect(tool.name.trim()).not.toBe('')
				expect(tool.description.trim()).not.toBe('')
				expect(tool.description.length, 'keep descriptions to one short sentence').toBeLessThanOrEqual(200)
				expect(tool.packages.length).toBeGreaterThan(0)
				expect(tool.version.trim()).not.toBe('')
				if (tool.svelte) expect(tool.svelte.supported.length).toBeGreaterThan(0)
			})

			it('links to official docs, repo and license (https)', () => {
				expect(isHttpsUrl(tool.docs), `docs: ${tool.docs}`).toBe(true)
				expect(isHttpsUrl(tool.repository), `repository: ${tool.repository}`).toBe(true)
				expect(isHttpsUrl(tool.license.url), `license.url: ${tool.license.url}`).toBe(true)
				expect(tool.license.spdx.trim()).not.toBe('')
				if (tool.license.spdx.startsWith('LicenseRef-')) expect(tool.license.notes, 'explain a license without an SPDX id in license.notes').toBeTruthy()
			})

			it('records maintenance facts', () => checkMaintenance(tool))

			it('has a valid lastVerified date', () => {
				expect(tool.lastVerified).toMatch(ISO_DATE)
				expect(tool.lastVerified <= today, 'lastVerified is in the future').toBe(true)
			})

			it('backs its AI policy with sources (unless unreviewed)', () => {
				expect(tool.ai.summary.trim()).not.toBe('')
				if (tool.ai.status !== 'unreviewed')
					expect(tool.ai.sources.length, 'add at least one source URL').toBeGreaterThan(0)
				for (const src of tool.ai.sources) expect(isHttpsUrl(src), src).toBe(true)
				if (tool.ai.llmsTxt) expect(isHttpsUrl(tool.ai.llmsTxt)).toBe(true)
			})

			// Tools map to canonical components (a tracked library doesn't have to provide them).
			// Only general helpers (`utility`) may map to none.
			it('maps to canonical components', () => {
				if (tool.kind !== 'utility')
					expect(tool.components.length, 'list at least one canonical component').toBeGreaterThan(0)
				expect(new Set(tool.components).size, 'duplicate component id').toBe(tool.components.length)
				for (const id of tool.components)
					expect(id in components, `unknown component id "${id}"`).toBe(true)
			})

			it('names tracked libraries in usedBy, each with a source', () => {
				const seen = new Set<string>()
				for (const u of tool.usedBy) {
					expect(libraries.some(l => l.id === u.library), `unknown library "${u.library}"`).toBe(true)
					expect(seen.has(u.library), `duplicate usedBy "${u.library}"`).toBe(false)
					seen.add(u.library)
					expect(u.how.trim()).not.toBe('')
					expect(isHttpsUrl(u.source), `${u.library} source: ${u.source}`).toBe(true)
				}
			})
		})
	}

	// The same fact can live in two places: a library's `dependencies` and a tool's `usedBy`.
	// If a library tells users to install a tool's package, the tool must list that library.
	it('agree with library dependencies', () => {
		for (const lib of libraries) {
			for (const d of lib.dependencies) {
				const tool = tools.find(t => t.packages.includes(d.package))
				if (!tool) continue
				expect(
					tool.usedBy.some(u => u.library === lib.id),
					`${lib.id} lists "${d.package}" as a dependency, so tools/${tool.id}.ts should list "${lib.id}" in usedBy`,
				).toBe(true)
			}
		}
	})
})

describe('previews', () => {
	it('registry is readable', () => {
		expect(Array.isArray(previews)).toBe(true)
	})

	// Preview folders are keyed by entry id, so a tool and a library must never share one.
	it('library and tool ids never collide', () => {
		const toolIds = new Set(tools.map(t => t.id))
		for (const lib of libraries)
			expect(toolIds.has(lib.id), `"${lib.id}" is both a library and a tool`).toBe(false)
	})

	for (const p of previews) {
		it(`${p.library}/${p.component}`, () => {
			// A preview folder belongs to a library or a tool (previews/src/<id>/).
			const lib = libraries.find(l => l.id === p.library)
			const tool = tools.find(t => t.id === p.library)
			const owner = lib ?? tool
			expect(owner, `no library or tool "${p.library}"`).toBeDefined()
			const listed = lib
				? lib.components.some(c => c.id === p.component)
				: (tool!.components as string[]).includes(p.component)
			expect(listed, `"${p.library}" has no "${p.component}" component entry`).toBe(true)
			// Respect library boundaries: no previews for libraries that restrict AI use
			// or whose stance nobody has checked yet. See CONTRIBUTING.md#ai-policy.
			expect(
				['welcomes', 'no-statement'],
				`previews are not allowed while ai.status is "${owner!.ai.status}"`,
			).toContain(owner!.ai.status)
		})
	}
})

// The skip list explains why a listed component has no preview (see `pnpm coverage`). Keep it honest:
// a skip must point at a real gap, so it can't outlive the gap it explains.
describe('preview skips', () => {
	const has = new Set(previews.map(p => `${p.library}/${p.component}`))
	for (const [id, skips] of Object.entries(previewSkips)) {
		it(id, () => {
			const entry = libraries.find(l => l.id === id) ?? tools.find(t => t.id === id)
			expect(entry, `preview-skips.ts names "${id}", which is no library or tool`).toBeDefined()
			if (!entry) return
			expect(['restricted', 'unreviewed'], `"${id}" is ${entry.ai.status}: no previews are allowed anyway, drop the skip`).not.toContain(entry.ai.status)
			const listed = entry.components.map(c => (typeof c === 'string' ? c : c.id)) as string[]
			for (const [component, reason] of Object.entries(skips)) {
				expect(reason?.trim(), `${id}/${component}: give a reason`).toBeTruthy()
				if (component === '*') {
					expect(listed.some(c => !has.has(`${id}/${c}`)), `${id}: every component has a preview, drop the '*' skip`).toBe(true)
					continue
				}
				expect(listed, `${id} doesn't list "${component}"`).toContain(component)
				expect(has.has(`${id}/${component}`), `${id}/${component} has a preview now, drop its skip`).toBe(false)
				expect(nonVisualComponents as string[], `${id}/${component} is non-visual already`).not.toContain(component)
			}
		})
	}
})
