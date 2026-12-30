<!-- docs:generated:package-rule-projection -->
# jst/effect-lifecycle

Require every acquired browser resource to be released on every exit path.

- Identifier: jst/effect-lifecycle
- Prohibition: An acquired resource whose release is missing, conditional or unrelated to the acquisition.
- Repair command: npm run lint:architecture
- Canonical entry: https://github.com/jst-stack/jst/blob/main/docs/reference/architecture-rules.md#jsteffect-lifecycle
- Owning package: @jst-stack/eslint-plugin

This page is generated from js-template/docs/reference/rules.catalog.json. Edit the catalog and run npm run docs:generate in the template repository.
