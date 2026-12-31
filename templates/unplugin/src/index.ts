import type { UnpluginInstance } from 'unplugin'
import { createUnplugin } from 'unplugin'
import type { Options } from './core/options.ts'
import { resolveOptions } from './core/options.ts'

const PLACEHOLDER = '__UNPLUGIN__'

/**
 * A starter unplugin template. Replaces `__UNPLUGIN__` in matching modules with
 * a greeting.
 */
export const starter: UnpluginInstance<Options | undefined, false> = createUnplugin(
	(rawOptions = {}) => {
		const options = resolveOptions(rawOptions)

		const name = '{{{github-repository}}}'
		return {
			enforce: options.enforce,
			name,
			transform: {
				filter: {
					code: PLACEHOLDER,
					id: {
						exclude: options.exclude,
						include: options.include,
					},
				},
				handler(code) {
					return code.replaceAll(PLACEHOLDER, 'Hello from {{{github-repository}}}')
				},
			},
		}
	},
)
