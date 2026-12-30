<!-- docs:generated:package-rule-projection -->
# jst/import-contract

Enforce exact layer direction and slice isolation.

- Identifier: jst/import-contract
- Prohibition: An import that breaks the layer direction in imports.layers, crosses slice boundaries without the public API suffix, or imports a state package where it is forbidden.
- Repair command: npm run lint:architecture
- Canonical entry: https://github.com/jst-stack/jst/blob/main/docs/reference/architecture-rules.md#jstimport-contract
- Owning package: @jst-stack/eslint-plugin

This page is generated from js-template/docs/reference/rules.catalog.json. Edit the catalog and run npm run docs:generate in the template repository.
