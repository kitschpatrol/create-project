/**
 * This entry file is for Rsbuild plugin.
 *
 * @module
 */

import { starter } from './index.ts'

/**
 * Rsbuild plugin
 *
 * @example
 * 	;```ts
 * 	// rsbuild.config.ts
 * 	import { defineConfig } from '@rsbuild/core'
 * 	import starter from '{{{github-repository}}}/rsbuild'
 *
 * 	export default defineConfig({
 * 	  plugins: [starter()],
 * 	})
 * 	```
 */
const { rsbuild } = starter
export default rsbuild
export { rsbuild as 'module.exports' }
