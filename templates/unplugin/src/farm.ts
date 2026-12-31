/**
 * This entry file is for Farm plugin.
 *
 * @module
 */

import { starter } from './index.ts'

/**
 * Farm plugin
 *
 * @example
 * 	;```ts
 * 	// farm.config.js
 * 	import starter from '{{{github-repository}}}/farm'
 *
 * 	export default {
 * 	  plugins: [starter()],
 * 	}
 * 	```
 */
const { farm } = starter
export default farm
export { farm as 'module.exports' }
