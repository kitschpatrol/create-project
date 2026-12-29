import { prepareOptions } from 'bingo'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import template, { TEMPLATE_TYPES } from '../src/template'

const CREATE_COMMAND = 'pnpm create @kitschpatrol/project@latest'
const BINGO_COMMAND_REGEX = /(?:bunx|npx|pnpm dlx|yarn dlx) @kitschpatrol\/create-project/v

// Everything the minimal template asks for. Any other option must not be prompted
// for, since a prompt would hang the test.
const MINIMAL_OPTIONS = {
	'author-email': 'test@example.com',
	'author-name': 'Test Author',
	'author-url': 'https://example.com',
	'github-owner': 'test-owner',
	'github-repository': 'test-project',
	'npm-token-command': 'echo auth',
	owner: 'test-owner',
	repository: 'test-project',
}

describe('CLI', () => {
	const originalArgv = process.argv
	const originalExitCode = process.exitCode
	const originalWrite = process.stdout.write.bind(process.stdout)
	let directory: string

	beforeEach(async () => {
		directory = await fs.mkdtemp(path.join(os.tmpdir(), 'cli-'))
	})

	afterEach(async () => {
		process.argv = originalArgv
		process.exitCode = originalExitCode
		process.stdout.write = originalWrite
		vi.unstubAllEnvs()
		vi.resetModules()
		await fs.rm(directory, { force: true, recursive: true })
	})

	/** Runs the CLI in-process and returns everything it wrote to stdout. */
	async function runCli(...args: string[]): Promise<string> {
		let output = ''
		process.stdout.write = (chunk: string | Uint8Array) => {
			output += String(chunk)
			return true
		}

		process.argv = [process.execPath, 'index.js', ...args]
		await import('../src/index')
		return output
	}

	/** Runs setup mode without network requests or scripts. */
	async function runSetup(options: Record<string, string>): Promise<string> {
		return runCli(
			...Object.entries({
				directory: path.join(directory, 'project'),
				mode: 'setup',
				...options,
			}).flatMap(([key, value]) => [`--${key}`, value]),
			'--offline',
			'--skip-requests',
			'--skip-scripts',
		)
	}

	it('shows the pnpm create command in every help example', async () => {
		const output = await runCli('--help')
		expect(output).toContain(`${CREATE_COMMAND} --directory my-fancy-project`)
		expect(output).toContain(`${CREATE_COMMAND} --version`)
		expect(output).not.toMatch(BINGO_COMMAND_REGEX)
	})

	it.each([
		['npm', 'npm/11.0.0 node/v24.16.0'],
		['pnpm', 'pnpm/12.31.0 npm/? node/v24.16.0'],
		['yarn', 'yarn/4.0.0 npm/? node/v24.16.0'],
		['bun', 'bun/1.3.0 npm/? node/v24.16.0'],
	])('shows the pnpm create command after setup under %s', async (_name, userAgent) => {
		vi.stubEnv('npm_config_user_agent', userAgent)
		const output = await runSetup({ ...MINIMAL_OPTIONS, type: 'minimal' })
		expect(output).toContain(`${CREATE_COMMAND} --remote`)
		expect(output).not.toMatch(BINGO_COMMAND_REGEX)
	})

	it('publishes to the tap passed as a flag', async () => {
		await runSetup({
			...MINIMAL_OPTIONS,
			'cli-command-name': 'test-cli',
			'homebrew-tap': 'test-owner/tap',
			'npm-otp-command': 'echo otp',
			type: 'cli',
		})
		const packageJson = await fs.readFile(path.join(directory, 'project/package.json'), 'utf8')
		expect(packageJson).toContain('&& brewpub --tap test-owner/tap"')
	})

	it.each(['', 'tap', 'https://github.com/test-owner/homebrew-tap', 'test-owner/tap && echo'])(
		'rejects %j as a Homebrew tap before writing any files',
		async (tap) => {
			const output = await runSetup({ ...MINIMAL_OPTIONS, 'homebrew-tap': tap, type: 'cli' })
			expect(output).toContain('Expected a tap in the form "owner/name"')
			await expect(fs.access(path.join(directory, 'project'))).rejects.toThrow()
		},
	)

	it.each(TEMPLATE_TYPES)('only skips prompts the %s template has no use for', async (type) => {
		const skippedOptions = Object.keys(
			await prepareOptions(template, { directory, existing: { type }, offline: true }),
		).filter((option) => option !== 'type')
		expect(skippedOptions).not.toEqual([])

		const templateDirectory = path.join(import.meta.dirname, '../templates', type)
		const files = fs.glob('**/*.{html,json,md,snap,ts,txt}', {
			cwd: templateDirectory,
			exclude: ['**/node_modules/**', '**/dist/**'],
		})
		for await (const file of files) {
			const contents = await fs.readFile(path.join(templateDirectory, file), 'utf8')
			for (const option of skippedOptions) {
				expect(contents, `${file} uses --${option}`).not.toContain(`{{{${option}}}}`)
			}
		}
	})
})
