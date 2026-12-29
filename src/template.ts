import { createTemplate } from 'bingo'
import { intakeDirectory } from 'bingo-fs'
import path from 'node:path'
import { z } from 'zod'
import { renderTemplateFile } from './render-template-file'

export const TEMPLATE_TYPES = [
	'minimal',
	'web',
	'cli',
	'library',
	'cli+library',
	'lit',
	'electron',
	'electron+node',
	'unplugin',
	'tweakpane-plugin',
] as const

type TemplateType = (typeof TEMPLATE_TYPES)[number]

// Same form that brewpub accepts for `--tap`
const HOMEBREW_TAP_REGEX = /^[\w.\-]+\/[\w.\-]+$/v

const templateOptions = {
	/* eslint-disable perfectionist/sort-objects */
	// Bingo's `--help` lists the members of a union of literals, but shows an
	// enum only as "enum", so `--type` is modeled this way to document its values.
	type: z
		.union(TEMPLATE_TYPES.map((type) => z.literal(type)))
		.default('minimal')
		.describe('The type of project to create'),
	'author-name': z.string().default('Eric Mika').describe('The name of the author'),
	'author-email': z.string().default('eric@ericmika.com').describe('The email of the author'),
	'author-url': z.string().default('https://ericmika.com').describe('The URL of the author'),
	'cli-command-name': z
		.string()
		.default('new-project')
		.describe('CLI command name (if applicable)'),
	'github-owner': z.string().default('kitschpatrol').describe('The owner of the repository'),
	'github-repository': z
		.string()
		.default(`new-project`)
		.describe('The name of the repository / package'),
	'npm-token-command': z
		.string()
		.default("op read 'op://Personal/npm/token'")
		.describe('A shell command that returns a granular token for publishing to the npm registry'),
	'npm-otp-command': z
		.string()
		.default('op item get npm --otp')
		.describe(
			'A shell command that returns a one-time password for publishing to the npm registry',
		),
	'homebrew-tap': z
		.string()
		.regex(HOMEBREW_TAP_REGEX, 'Expected a tap in the form "owner/name", e.g. "kitschpatrol/tap"')
		.default('kitschpatrol/tap')
		.describe('The Homebrew tap that CLI templates publish to, as "owner/name"'),
	'github-token-command': z
		.string()
		.default("op read 'op://Personal/GitHub Mika/PERSONAL_ACCESS_TOKEN'")
		.describe('A shell command that returns a token for publishing GitHub releases'),
	/* eslint-enable perfectionist/sort-objects */
}

type TypeSpecificOption =
	'cli-command-name' | 'github-token-command' | 'homebrew-tap' | 'npm-otp-command'

/** Options that only some templates use, with the templates that use them. */
const typeSpecificOptions = new Map<TypeSpecificOption, readonly TemplateType[]>([
	['cli-command-name', ['cli', 'cli+library']],
	['github-token-command', ['electron', 'electron+node']],
	['homebrew-tap', ['cli', 'cli+library']],
	['npm-otp-command', ['cli', 'library', 'cli+library', 'lit', 'unplugin', 'tweakpane-plugin']],
])

const LOCAL_FILES_REGEX = /node_modules|pnpm-lock\.yaml|skills-lock\.json|\.agents|\.claude/v

/**
 * Removes line ranges delimited by `Template-dev-only-start` and
 * `Template-dev-only-end` comments, inclusive of the marker lines.
 */
function stripTemplateDevOnlyBlocks(source: string): string {
	return source.replaceAll(
		/^[ \t]*\/\/ Template-dev-only-start.*?Template-dev-only-end[^\n]*\n/gmsv,
		'',
	)
}

// Bingo's factory defines the template; it does not generate a project on import.

export default createTemplate({
	about: {
		description:
			"Create a new TypeScript library, CLI, or web project with Kitschpatrol's shared configuration.",
		name: 'Create Kitschpatrol Project',
		// Show template origin in GitHub... don't want this right now
		// repository: {
		// 	owner: 'kitschpatrol',
		// 	repository: 'https://github.com/kitschpatrol/create-project',
		// },
	},
	options: templateOptions,
	/**
	 * Bingo can't make one prompt depend on the answer to another, but it does
	 * skip the prompt for any option that already has a value. When `--type` is
	 * passed as a flag, fill in the options that template doesn't use.
	 */
	prepare({ options: { type } }) {
		if (type === undefined) {
			return {}
		}

		const unusedDefaults: Partial<Record<TypeSpecificOption, string>> = {}
		for (const [option, types] of typeSpecificOptions) {
			if (!types.includes(type)) {
				unusedDefaults[option] = templateOptions[option].def.defaultValue
			}
		}

		return unusedDefaults
	},
	async produce({ options }) {
		// Add some calculated options to the template
		const now = new Date()
		const extraOptions = {
			...options,
			// ISO calendar date, e.g. for Cloudflare's `compatibilityDate`
			date: now.toISOString().slice(0, 10),
			year: now.getFullYear(),
		}

		async function handlebarsHelper(...paths: string[]) {
			const result: Record<string, Awaited<ReturnType<typeof renderTemplateFile>>> = {}
			for (const filePath of paths) {
				result[filePath] = await renderTemplateFile(
					path.join(import.meta.dirname, `../templates/${options.type}/${filePath}`),
					extraOptions,
				)
			}

			return result
		}

		const templateFiles = await intakeDirectory(
			path.join(import.meta.dirname, `../templates/${options.type}`),
			{ exclude: LOCAL_FILES_REGEX },
		)

		// `npm-packlist` hardcodes `.gitignore` to be excluded from published
		// packages, so the source files are stored as `_gitignore` and renamed back
		// here.
		if (templateFiles._gitignore) {
			templateFiles['.gitignore'] = templateFiles._gitignore
			delete templateFiles._gitignore
		}

		// Lint rule overrides between `Template-dev-only` markers silence
		// placeholder-value errors when the templates are linted inside this repo,
		// and must not ship in generated projects.
		const eslintConfigEntry = templateFiles['eslint.config.ts']
		if (Array.isArray(eslintConfigEntry) && typeof eslintConfigEntry[0] === 'string') {
			eslintConfigEntry[0] = stripTemplateDevOnlyBlocks(eslintConfigEntry[0])
		}

		return {
			files: {
				...templateFiles,
				...(await handlebarsHelper(
					'changelog.md',
					'license.txt',
					'package.json',
					// Per-template handlebars file expansion. Add any file that
					// contains {{{...}}} placeholders here.
					...(['electron', 'electron+node', 'lit', 'web'].includes(options.type)
						? ['index.html']
						: []),
					...(options.type === 'tweakpane-plugin'
						? ['demo/index.html', 'readme.md', 'src/index.ts', 'tsdown.config.ts']
						: []),
					...(options.type === 'web' ? ['cloudflare.config.ts', 'vite.config.ts'] : []),
					...(options.type === 'unplugin'
						? [
								'playground/index.html',
								'playground/package.json',
								'readme.md',
								'src/astro.ts',
								'src/bun.ts',
								'src/esbuild.ts',
								'src/farm.ts',
								'src/index.ts',
								'src/rolldown.ts',
								'src/rollup.ts',
								'src/rsbuild.ts',
								'src/rspack.ts',
								'src/vite.ts',
								'src/webpack.ts',
								'test/__snapshots__/rolldown.test.ts.snap',
								'test/__snapshots__/rollup.test.ts.snap',
							]
						: []),
				)),
			},
			scripts: [
				{
					commands:
						options.type === 'electron' || options.type === 'electron+node'
							? ['pnpm install', 'pnpm run fix']
							: ['pnpm install', 'pnpm run build', 'pnpm run fix'],
					phase: 0,
					silent: true,
				},
				// TODO: This runs before initial commit, needs to run after...
				// {
				// 	commands: ["git commit --amend -m 'Initial commit.'"],
				// 	phase: 1,
				// },
			],
			suggestions: ["git commit --amend -m 'Initial commit.'"],
		}
	},
})
