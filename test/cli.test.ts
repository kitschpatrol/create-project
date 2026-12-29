import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const CREATE_COMMAND = 'pnpm create @kitschpatrol/project@latest'
const BINGO_COMMAND_REGEX = /(?:bunx|npx|pnpm dlx|yarn dlx) @kitschpatrol\/create-project/v

describe('CLI command suggestions', () => {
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
		const options = {
			'author-email': 'test@example.com',
			'author-name': 'Test Author',
			'author-url': 'https://example.com',
			'cli-command-name': 'test-cli',
			directory: path.join(directory, 'project'),
			'github-owner': 'test-owner',
			'github-repository': 'test-project',
			'github-token-command': 'echo token',
			mode: 'setup',
			'npm-otp-command': 'echo otp',
			'npm-token-command': 'echo auth',
			owner: 'test-owner',
			repository: 'test-project',
			type: 'minimal',
		}
		const output = await runCli(
			...Object.entries(options).flatMap(([key, value]) => [`--${key}`, value]),
			'--offline',
			'--skip-requests',
			'--skip-scripts',
		)
		expect(output).toContain(`${CREATE_COMMAND} --remote`)
		expect(output).not.toMatch(BINGO_COMMAND_REGEX)
	})
})
