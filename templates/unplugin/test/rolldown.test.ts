import { globSync } from 'node:fs'
import path from 'node:path'
import { rolldown } from 'rolldown'
import { describe, expect, it } from 'vitest'
import starter from '../src/rolldown.ts'

const fixturesDirectory = path.resolve(import.meta.dirname, 'fixtures')
const fixtures = globSync('*.js', { cwd: fixturesDirectory })

describe('rolldown', () => {
	for (const fixture of fixtures) {
		it(fixture, async () => {
			const bundle = await rolldown({
				input: path.join(fixturesDirectory, fixture),
				plugins: [starter()],
			})
			try {
				const { output } = await bundle.generate({ format: 'es' })
				const snapshot = output
					.map((file) => {
						const content = file.type === 'chunk' ? file.code : '[BINARY]'
						return `// ${file.fileName}\n${content}`
					})
					.toSorted()
					.join('\n')
				expect(snapshot).toMatchSnapshot()
			} finally {
				await bundle.close()
			}
		})
	}
})
