import { eslintConfig } from '@kitschpatrol/eslint-config'

export default eslintConfig(
	{
		ignores: ['test/fixtures/**'],
		// Template-dev-only-start (stripped at generation)
		json: {
			overrides: {
				'json-package/valid-author': 'off',
				'json-package/valid-name': 'off',
				'json-package/valid-repository': 'off',
			},
		},
		md: {
			overrides: {
				'mdx/remark': 'off',
			},
		},
		// Template-dev-only-end
		ts: {
			overrides: {
				// Vite's native config loader and Node.js can't load extensionless relative imports
				'import/extensions': [
					'error',
					'always',
					{
						checkTypeImports: true,
						fix: true,
						// Skip packages and virtual modules
						pathGroupOverrides: [{ action: 'ignore', pattern: '[!.]*/**' }],
					},
				],
			},
		},
		type: 'lib',
	},
	{
		files: ['playground/package.json'],
		rules: {
			'json-package/require-author': 'off',
			'json-package/require-keywords': 'off',
			'json-package/require-version': 'off',
		},
	},
	// Template-dev-only-start (stripped at generation)
	{
		// Markdown code blocks contain the package-name placeholder before generation.
		files: ['**/*.md/*.{js,ts,jsx,tsx}'],
		rules: {
			'import/no-unresolved': ['error', { ignore: ['^[{]{3}github-repository[}]{3}/'] }],
		},
	},
	// Template-dev-only-end
)
