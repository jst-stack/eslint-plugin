import architecturePlugin, { defineArchitecture } from '@jst-stack/eslint-plugin-architecture'
import qualityPlugin, { defineQuality } from '@jst-stack/eslint-plugin-quality'

const ARCHITECTURE_LIMITS = Object.keys(architecturePlugin.defaultPolicy.limits)
const ARCHITECTURE_UI = Object.keys(architecturePlugin.defaultPolicy.ui)
const QUALITY_LIMITS = Object.keys(qualityPlugin.defaultPolicy.limits)
const QUALITY_REACT = Object.keys(qualityPlugin.defaultPolicy.react)

export function normalizePolicy(overrides = {}) {
	assertPlainObject(overrides, 'policy')
	const { architecture, quality } = splitOverrides(overrides)
	const base = defineArchitecture(architecture)
	const qualityPolicy = defineQuality(quality)
	return deepFreeze({
		...base,
		limits: { ...base.limits, ...qualityPolicy.limits },
		ui: { ...base.ui, ...qualityPolicy.react },
	})
}

function splitOverrides(overrides) {
	const { limits = {}, ui = {}, ...rest } = overrides
	assertPlainObject(limits, 'limits')
	assertPlainObject(ui, 'ui')
	assertKnownKeys(limits, [...ARCHITECTURE_LIMITS, ...QUALITY_LIMITS], 'limits')
	assertKnownKeys(ui, [...ARCHITECTURE_UI, ...QUALITY_REACT], 'ui')
	return {
		architecture: { ...rest, limits: pick(limits, ARCHITECTURE_LIMITS), ui: pick(ui, ARCHITECTURE_UI) },
		quality: { limits: pick(limits, QUALITY_LIMITS), react: pick(ui, QUALITY_REACT) },
	}
}

function assertKnownKeys(value, allowed, parent) {
	const known = new Set(allowed)
	for (const key of Object.keys(value)) {
		if (!known.has(key)) {
			throw new TypeError(`Unknown JST policy key: ${parent}.${key}`)
		}
	}
}

function pick(value, keys) {
	return Object.fromEntries(keys.filter(key => key in value).map(key => [key, value[key]]))
}

function deepFreeze(value) {
	for (const entry of Object.values(value)) {
		if (entry && typeof entry === 'object') {
			deepFreeze(entry)
		}
	}
	return Object.freeze(value)
}

function assertPlainObject(value, path) {
	if (!isPlainObject(value)) {
		throw new TypeError(`${path} must be an object.`)
	}
}

function isPlainObject(value) {
	if (value === null || typeof value !== 'object') {
		return false
	}
	const prototype = Object.getPrototypeOf(value)
	return prototype === Object.prototype || prototype === null
}