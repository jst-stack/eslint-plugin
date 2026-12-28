import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { ESLint } from 'eslint'
import plugin from '../src/index.mjs'

const PROFILES = ['core', 'react', 'runtime', 'architecture', 'security', 'accessibility']

function eslintFor(code) {
	return new ESLint({ overrideConfig: plugin.configs.recommended, overrideConfigFile: true }).lintText(code, {
		filePath: 'src/features/orders/ui/orders.component.tsx',
	})
}

test('the compatibility bundle enables every quality profile with no extra configuration', async () => {
	const [result] = await eslintFor('export function value() { return 1 }')
	const enabled = new Set(plugin.configs.recommended.flatMap(config => Object.keys(config.rules ?? {})))
	for (const rule of [
		'quality/modal-dialog',
		'quality/no-async-effect-race',
		'quality/no-complex-workflow',
		'quality/no-dangerous-html',
		'quality/no-direct-runtime-effect',
		'quality/no-module-side-effect',
		'quality/no-shared-state-mutation',
	]) {
		assert.ok(enabled.has(rule), `${rule} must be enabled by default`)
	}
	assert.ok(Array.isArray(result.messages))
})

test('an accessibility violation fails through the compatibility bundle', async () => {
	const [result] = await eslintFor('export function SettingsDialog({ title }) {\n\treturn <div aria-label={title}><span /></div>\n}')
	assert.ok(result.messages.some(message => message.ruleId === 'quality/modal-dialog'))
})

test('a defect from each quality class fails with no extra configuration', async () => {
	const defects = [
		['react', 'export function useOrders() { useEffect(async () => { await load() }, []) }'],
		['runtime', 'export function save(value) { window.localStorage.setItem("value", value) }'],
		['security', 'export function Html({ markup }) { return <div dangerouslySetInnerHTML={{ __html: markup }} /> }'],
		['accessibility', 'export function SettingsDialog({ title }) { return <div aria-label={title}><span /></div> }'],
	]
	for (const [label, code] of defects) {
		const eslint = new ESLint({ overrideConfig: plugin.configs.recommended, overrideConfigFile: true })
		const [result] = await eslint.lintText(code, { filePath: `src/features/${label}/ui/${label}.component.tsx` })
		assert.ok(result.messages.some(message => String(message.ruleId).startsWith('quality/')), `${label} must fail`)
	}
})

test('every quality profile is exported by the bundled quality plugin', async () => {
	const quality = (await import('@jst-stack/eslint-plugin-quality')).default
	for (const name of PROFILES) {
		assert.equal(typeof quality.configs[name], 'function', `profile ${name} must be exported`)
	}
})

