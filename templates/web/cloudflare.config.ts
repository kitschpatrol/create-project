import { defineConfig } from 'cf/config'

export default defineConfig({
	worker: {
		assets: {
			// Keep in sync with `base` in `vite.config.ts`.
			basePath: '/{{{github-repository}}}',
			htmlHandling: 'auto-trailing-slash',
			notFoundHandling: 'none',
		},
		compatibilityDate: '{{{date}}}',
		name: '{{{github-repository}}}',
		workersDev: true,
	},
})
