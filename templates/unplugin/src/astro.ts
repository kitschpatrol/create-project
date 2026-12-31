/**
 * This entry file is for Astro integration.
 *
 * Astro is not an official unplugin target, so there is no `starter.astro`.
 * Astro builds with Vite, and this integration registers the Vite plugin.
 *
 * The package omits the `astro-integration` keyword because `astro add` imports
 * integrations from the package root, not from `/astro`.
 *
 * @module
 */

import type { AstroIntegration } from 'astro'
import type { Options } from './core/options.ts'
import { starter } from './index.ts'

/**
 * Astro integration
 *
 * The default `include` option skips `.astro` files. If you add them, the
 * default `enforce: 'pre'` passes the plugin their source before Astro compiles
 * it.
 *
 * @example
 * 	;```ts
 * 	// astro.config.ts
 * 	import { defineConfig } from 'astro/config'
 * 	import starter from '{{{github-repository}}}/astro'
 *
 * 	export default defineConfig({
 * 	  integrations: [starter()],
 * 	})
 * 	```
 */
export default function astro(options?: Options): AstroIntegration {
	return {
		hooks: {
			'astro:config:setup'({ updateConfig }) {
				updateConfig({ vite: { plugins: [starter.vite(options)] } })
			},

			// Other available hooks, in the order they run. Uncomment as needed.
			// https://docs.astro.build/en/reference/integrations-reference/

			// All commands
			// 'astro:route:setup'({ logger, route }) {},
			// 'astro:routes:resolved'({ logger, routes }) {},
			// 'astro:config:done'({ buildOutput, config, injectTypes, logger, setAdapter }) {},

			// Development server
			// 'astro:server:setup'({ logger, refreshContent, server, toolbar }) {},
			// 'astro:server:start'({ address, logger }) {},
			// 'astro:server:done'({ logger }) {},

			// Production build
			// 'astro:build:start'({ logger, setPrerenderer }) {},
			// 'astro:build:setup'({ logger, pages, target, updateConfig, vite }) {},
			// 'astro:build:ssr'({ logger, manifest, middlewareEntryPoint }) {},
			// 'astro:build:generated'({ dir, logger, routeToHeaders }) {},
			// 'astro:build:done'({ assets, collections, dir, logger, pages }) {},

			// Requires `experimental.collectionMetadata`, runs before the server or build starts
			// 'astro:collections:resolved'({ collections, logger }) {},
		},
		name: '{{{github-repository}}}',
	}
}

export { astro as 'module.exports' }
