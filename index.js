'use strict';

const path = require('node:path');

/**
 * Absolute path to the prebuilt tree-sitter-blade WebAssembly grammar.
 * Load it with web-tree-sitter, e.g. `await Language.load(wasmPath)`.
 * @type {string}
 */
const wasmPath = path.join(__dirname, 'tree-sitter-blade.wasm');

module.exports = { wasmPath };
