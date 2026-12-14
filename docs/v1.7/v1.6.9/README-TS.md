# Ver1.6.9 — TypeScript migration

- Runtime: existing GitHub Pages browser JS and HTML, no runtime TS compiler.
- Source of truth: src/*.ts (strict data boundaries), src/legacy/*.ts and src/legacy/inline/*.ts (transitional JS-compatible TS), templates/*.html.
- npm install; npm run check; npm run build; npm test. Build regenerates JS and all six HTML pages, preserving base URLs and inline script order. Do not edit generated runtime directly after migration.
- Initial runtime is the existing release with only version/reference changes. Scenario validator was compiled with TypeScript 5.8.3 locally; the full compiler build and browser validation are pending. Direction, travel and scenario JSON validation are strict; legacy modules carry @ts-nocheck until individually refactored. Bundled legacy modules and shared dependencies in older directories remain JS.
- Prior v1.6.8 remains unchanged and checkpoint branch is checkpoint-v1.6.8-media2-20261215.
