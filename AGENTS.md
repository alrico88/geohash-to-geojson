# AGENTS.md

Single-package TS library. Converts geohash strings to GeoJSON.

## Commands (use `bun`)

| Command            | What                                           |
| ------------------ | ---------------------------------------------- |
| `bun run check`    | `vp check` (lint, format, typecheck)           |
| `bun run fix`      | `vp check --fix`                               |
| `bun run test`     | `vp test run` (single pass, no watch)          |
| `bun run coverage` | `vp test run --coverage` (v8 + lcov)           |
| `bun run build`    | `vp pack` → `dist/index.{mjs,cjs,d.mts,d.cts}` |
| `bun run dev`      | `vp pack --watch`                              |

Order: `bun run check` → `bun run coverage` → `bun run build`.

## Structure

```
src/
  index.ts            ← public API (all exports live here)
  helpers/
    geohash.ts        ← ngeohash wrappers (decode, decode_bbox)
    geojson.ts        ← GeoJSON object constructors
    utils.ts          ← cheap-ruler distance + circle generation
tests/
  index.test.ts       ← all tests
```

## Notes

- Dual ESM + CJS output configured in `vite.config.ts` (`pack.format: ['esm', 'cjs']`, `dts: { generator: 'tsgo' }`).
- Uses `moduleResolution: "nodenext"` and `allowImportingTsExtensions: true` — use `.ts` extensions on relative imports.
- `sideEffects: false` in `package.json` — tree-shakeable.
- `dist/` and `coverage/` are in `.gitignore` — build/coverage output is not committed.
- Node `>=22` required.
