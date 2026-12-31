import { build } from 'astro'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import starter from '../src/astro.ts'

const fixtureDirectory = path.resolve(import.meta.dirname, 'fixtures/astro')

describe('astro', () => {
	let siteDirectory = ''

	beforeEach(async () => {
		// Astro writes generated files into the site root, so build a copy. Vite
		// needs the real path, and the macOS temp directory is a symlink.
		const temporaryDirectory = await fs.realpath(os.tmpdir())
		siteDirectory = await fs.mkdtemp(path.join(temporaryDirectory, 'astro-test-'))
		await fs.cp(fixtureDirectory, siteDirectory, { recursive: true })
	})

	afterEach(async () => {
		await fs.rm(siteDirectory, { force: true, recursive: true })
	})

	it('should run the plugin in a site build', { timeout: 60_000 }, async () => {
		await build({
			configFile: false,
			integrations: [starter()],
			logLevel: 'silent',
			root: siteDirectory,
		})

		const message = await fs.readFile(path.join(siteDirectory, 'dist/message.txt'), 'utf8')
		expect(message).toContain('Hello from')
	})
})
