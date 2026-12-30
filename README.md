# @jst-stack/eslint-plugin

[![npm](https://img.shields.io/npm/v/@jst-stack/eslint-plugin?style=flat-square)](https://www.npmjs.com/package/@jst-stack/eslint-plugin)

Compatibility bundle re-exporting the two independent JST linting packages:

- [`@jst-stack/eslint-plugin-quality`](https://github.com/jst-stack/eslint-plugin-quality) enforces framework-independent TypeScript and React quality;
- [`@jst-stack/eslint-plugin-architecture`](https://github.com/jst-stack/eslint-plugin-architecture) enforces dependency direction, slice isolation, effects, DI, files, styles, budgets, and workspace contracts.

## Install

```bash
npm install --save-dev @jst-stack/eslint-plugin
```

```js
import jst from '@jst-stack/eslint-plugin'

export default [
	...jst.configs.recommended,
]
```

## Supported versions

- Node.js `>=22.18.0`
- ESLint `^9.5.0 || ^10.0.0`
- TypeScript `>=5.0.0 <6.1.0`

## Exported API

| Export | Shape |
| --- | --- |
| `.` | default plugin with `configs.recommended`, `createConfig(policy)`, `createRulesConfig(policy)`, `defaultPolicy`, `meta`, `rules` |
| `./diagnostics` | frozen `diagnosticCodes` list |
| `./schema` | `schema/jst-policy.schema.json` |

New non-JST projects can install the quality package alone, or the architecture and quality packages directly for a custom split.

## Documentation

- [Architecture rules](https://github.com/jst-stack/jst/blob/main/docs/reference/architecture-rules.md)
- [Quality rules](https://github.com/jst-stack/jst/blob/main/docs/reference/quality-rules.md)
- [Configuration reference](https://github.com/jst-stack/jst/blob/main/docs/reference/configuration.md)
- [Diagnostics index](https://github.com/jst-stack/jst/blob/main/docs/reference/diagnostics.md)
- [Choosing package composition](https://github.com/jst-stack/jst/blob/main/docs/decisions/choosing-package-composition.md)
