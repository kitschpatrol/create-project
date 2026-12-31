/**
 * This entry file is for Bun plugin.
 *
 * @module
 */

import type { UnpluginInstance } from 'unplugin'
import type { Options } from './core/options.ts'
import { starter } from './index.ts'

/**
 * Bun plugin
 *
 * @example
 * 	;```ts
 * 	// Build with Bun
 * 	import starter from '{{{github-repository}}}/bun'
 *
 * 	Bun.build({ plugins: [starter()] })
 * 	```
 */
// eslint-disable-next-line prefer-destructuring -- The inferred type isn't importable from the declaration file
const bun: UnpluginInstance<Options | undefined, false>['bun'] = starter.bun
export default bun
export { bun as 'module.exports' }
