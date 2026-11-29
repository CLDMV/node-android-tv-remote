/**
 *
 *	@Project: @cldmv/node-android-tv-remote
 *	@Filename: src/index.cjs
 *	@Date: 2025-10-15T10:29:19-07:00 (1760549359)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-11-28T09:59:04-08:00 (1795888744)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * CommonJS entry point for @cldmv/node-android-tv-remote
 *
 * The generic CLDMV shim: a thin, synchronous wrapper around the ESM entry that loads the sibling index.mjs through
 * Node's require(esm). The ESM entry exports two distinct values (createRemote, also the default, and createAndroidTVRemote),
 * so require() returns the module object: `{ __esModule, default: createRemote, createRemote, createAndroidTVRemote }`.
 *
 * scripts/build.mjs copies this file verbatim to dist/index.cjs, so it is never transformed.
 * Its `require("./index.mjs")` resolves to src/index.mjs in a checkout and to dist/index.mjs.
 *
 * @module @cldmv/node-android-tv-remote
 */
"use strict";

if (!process.features?.require_module) {
	const error = new Error(
		`@cldmv/node-android-tv-remote: require() needs Node.js >=22.15.0 (this is ${process.version}). On older Node.js, load the package with import() instead.`
	);
	error.code = "ERR_REQUIRE_ESM";
	throw error;
}

// Same exports as `import`, in the usual CommonJS shape. When every export is one function or object
// (a default plus a named alias, or a single named export), require(x) is that value, so require(x)(...)
// works, and it carries .default and every exported name. Anything else is the module object
// ({ default, ...named }).
const esm = require("./index.mjs");
const keys = Object.keys(esm).filter((key) => key !== "__esModule");
const values = new Set(keys.map((key) => esm[key]));
let entry = esm;
if (values.size === 1) {
	const value = esm[keys[0]];
	if (value !== null && (typeof value === "function" || typeof value === "object")) {
		for (const key of new Set(["default", ...keys])) {
			if (!(key in value)) value[key] = value;
		}
		entry = value;
	}
}
module.exports = entry;
