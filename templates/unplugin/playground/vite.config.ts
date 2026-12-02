import { defineConfig } from 'vite'
import inspect from 'vite-plugin-inspect'
import mkcert from 'vite-plugin-mkcert'

export default defineConfig({
	plugins: [process.env.CI === undefined ? mkcert() : undefined, inspect()],
	server: {
		open: true,
		ws: {
			host: 'localhost',
			protocol: 'wss',
		},
	},
})
