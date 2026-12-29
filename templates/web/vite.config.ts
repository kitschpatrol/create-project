import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import mkcert from 'vite-plugin-mkcert'

export default defineConfig({
	// The site is served from a subdirectory matching the repository name. Keep in
	// sync with `basePath` in `cloudflare.config.ts`.
	base: '/{{{github-repository}}}/',
	plugins: [cloudflare(), process.env.CI === undefined ? mkcert() : undefined],
	server: {
		open: true,
	},
})
