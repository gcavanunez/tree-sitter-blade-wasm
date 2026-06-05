# @gcavanunez/tree-sitter-blade-wasm

Prebuilt WebAssembly build of the [tree-sitter-blade](https://github.com/EmranMR/tree-sitter-blade)
grammar, for use with [web-tree-sitter](https://www.npmjs.com/package/web-tree-sitter).

This package exists so consumers (e.g. `blade-lsp`) can depend on a compiled
`.wasm` grammar without pulling in the grammar's source, the tree-sitter CLI, or
an Emscripten toolchain. The grammar is pinned to a specific upstream commit and
compiled in CI; bumping it is a deliberate, reviewable change.

## What it ships

- `tree-sitter-blade.wasm` — the compiled grammar
- `index.js` / `index.d.ts` — exports `wasmPath`, the absolute path to the wasm

## Usage

```js
import { Language } from 'web-tree-sitter';
import { wasmPath } from '@gcavanunez/tree-sitter-blade-wasm';

const language = await Language.load(wasmPath);
```

Or just copy the file during a build step:

```
cp node_modules/@gcavanunez/tree-sitter-blade-wasm/tree-sitter-blade.wasm dist/
```

## Grammar version

Built from `EmranMR/tree-sitter-blade` at the commit recorded in
`package.json` under `treeSitterBlade.commit`
(currently `5dbdcb0`, i.e. `main` past the `v0.12.3` tag).

The npm version of this package is independent of the grammar's own version; it
tracks "the grammar state we ship." See `treeSitterBlade.commit` for the exact
source.

## Building locally

Requires the [tree-sitter CLI](https://github.com/tree-sitter/tree-sitter) on
`PATH` (v0.26+). tree-sitter 0.26 compiles the wasm with wasi-sdk (clang), which
the CLI downloads automatically on first run (~110MB, cached under
`~/.cache/tree-sitter`). No Emscripten or Docker required.

```
npm install --ignore-scripts   # skip the grammar's native node-gyp build
npm run build                  # -> tree-sitter-blade.wasm
```

> Note: the grammar's generated `parser.c` is large (~18MB at the pinned
> commit), so the clang compile is memory-hungry. Build on a machine/runner
> with several GB of free RAM.

## Releasing

1. Bump `version` in `package.json`.
2. Tag and push: `git tag vX.Y.Z && git push --tags`.
3. The `Release` workflow builds the wasm, publishes to npm with provenance, and
   attaches the wasm to a GitHub release.

Requires a repository secret `NPM_TOKEN` with publish rights to the
`@gcavanunez` scope.

## Bumping the grammar

1. Update `treeSitterBlade.commit` and the `tree-sitter-blade` git ref in
   `package.json` to the new upstream commit.
2. `npm install --ignore-scripts && npm run build` and sanity-check the output.
3. Bump `version`, then tag and push to release.
