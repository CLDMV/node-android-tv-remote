/**
 *
 *	@Project: @cldmv/node-android-tv-remote
 *	@Filename: scripts/build.mjs
 *	@Date: 2026-11-28T10:30:00-08:00 (1795890600)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-11-28T10:30:00-08:00 (1795890600)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * @fileoverview Builds dist/ from src/: one minified file per source module, in the same layout.
 *
 * esbuild minifies each `src/**\/*.mjs` file on its own (`bundle: false`), keeping names for stack traces and writing
 * source maps next to the output. Nothing is bundled, so every module exists once and the files import each other by
 * their plain relative paths. The JSON data tables under src/data/ are loaded with `import ... with { type: "json" }`,
 * so they are copied to the same relative paths in dist/. The hand-written CommonJS entry (src/index.cjs) is copied
 * verbatim.
 */
import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = path.join(root, "src");
const dist = path.join(root, "dist");

rmSync(dist, { recursive: true, force: true });

const files = readdirSync(src, { recursive: true }).map(String);

await build({
	entryPoints: files.filter((file) => file.endsWith(".mjs")).map((file) => path.join(src, file)),
	outdir: dist,
	outbase: src,
	outExtension: { ".js": ".mjs" },
	bundle: false,
	format: "esm",
	platform: "node",
	target: "node22",
	minify: true,
	keepNames: true,
	sourcemap: true,
	logLevel: "warning"
});

for (const file of files.filter((name) => name.endsWith(".json"))) {
	mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
	copyFileSync(path.join(src, file), path.join(dist, file));
}

copyFileSync(path.join(src, "index.cjs"), path.join(dist, "index.cjs"));
