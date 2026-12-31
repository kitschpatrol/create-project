import { defineConfig } from 'vite'
import inspect from 'vite-plugin-inspect'
import mkcert from 'vite-plugin-mkcert'
import starter from '../src/vite.ts'

export default defineConfig({
	plugins: [process.env.CI === undefined ? mkcert() : undefined, inspect(), starter()],
	server: {
		open: true,
		ws: {
			host: 'localhost',
			protocol: 'wss',
		},
	},
})
