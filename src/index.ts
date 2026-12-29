#!/usr/bin/env node

import { runTemplateCli } from 'bingo'
import { name, version } from '../package.json' with { type: 'json' }
import template from './template'

// Bingo suggests commands as `<package runner> @kitschpatrol/create-project` and
// has no option to change them, so show the readme's `pnpm create` form instead.
const BINGO_COMMAND_REGEX = /(?:bunx|npx|pnpm dlx|yarn dlx) @kitschpatrol\/create-project/gv
const originalWrite = process.stdout.write.bind(process.stdout)
process.stdout.write = ((...args: Parameters<typeof process.stdout.write>) => {
	if (typeof args[0] === 'string') {
		args[0] = args[0].replaceAll(BINGO_COMMAND_REGEX, 'pnpm create @kitschpatrol/project@latest')
	}

	return originalWrite(...args)
}) as typeof process.stdout.write

// Without explicit package data, Bingo looks for package.json relative to its
// caller's stack frame, which throws under Vitest on Windows (`D:/…` isn't a URL).
process.exitCode = await runTemplateCli(template, { name, version })
