<!-- title -->

# @kitschpatrol/create-project

<!-- /title -->

<!-- badges -->

[![NPM Package @kitschpatrol/create-project](https://img.shields.io/npm/v/@kitschpatrol/create-project.svg)](https://www.npmjs.com/package/@kitschpatrol/create-project)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)
[![CI](https://github.com/kitschpatrol/create-project/actions/workflows/ci.yml/badge.svg)](https://github.com/kitschpatrol/create-project/actions/workflows/ci.yml)

<!-- /badges -->

<!-- short-description -->

**Kitschpatrol's TypeScript project templates.**

<!-- /short-description -->

## Overview

This repository contains very basic starter templates for TypeScript projects integrating [@kitschpatrol/shared-config](https://github.com/kitschpatrol/shared-config).

The lint tools and rules that come along with [@kitschpatrol/shared-config](https://github.com/kitschpatrol/shared-config) are opinionated and draconian, and won't be to everyone's taste.

The templates use [tsdown](https://tsdown.dev/) for building TypeScript libraries and Node-based CLI tools, and [Vite](https://vite.dev/) for web projects. [Bingo](https://www.create.bingo/) is used for the project templating system itself.

Ten template types are available:

| Template           | Description                                                                                                                                                                                                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minimal`          | Bare TypeScript scratch project, run with [tsx](https://tsx.hirok.io) — no build step.                                                                                                                                                                                                   |
| `web`              | [Vite](https://vite.dev/) web app with [Vitest](https://vitest.dev/) tests, deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) with the [Cloudflare CLI](https://developers.cloudflare.com/cf/).                                                 |
| `cli`              | Node.js command-line tool using [yargs](https://yargs.js.org/), bundled with [tsdown](https://tsdown.dev/) for publication to npm and a [Homebrew](https://brew.sh/) tap.                                                                                                                |
| `library`          | ESM npm library with type declarations, bundled with [tsdown](https://tsdown.dev/).                                                                                                                                                                                                      |
| `cli+library`      | ESM library built for a neutral platform and npm-installed Node.js CLI, with separate builds and an optional shared Node.js build. The CLI is also published to a [Homebrew](https://brew.sh/) tap.                                                                                      |
| `lit`              | Single [Lit](https://lit.dev/) web component published as an ESM npm package, with a [Vite](https://vite.dev/) development playground.                                                                                                                                                   |
| `electron`         | [Electron](https://www.electronjs.org/) app using [vite-plugin-electron](https://github.com/electron-vite/vite-plugin-electron) and [electron-builder](https://www.electron.build/).                                                                                                     |
| `electron+node`    | [Electron](https://www.electronjs.org/) app with Node-targeted main and preload builds via [electron-vite](https://electron-vite.org) (using the [@kitschpatrol/electron-vite](https://github.com/kitschpatrol/electron-vite) fork) and [electron-builder](https://www.electron.build/). |
| `tweakpane-plugin` | [Tweakpane](https://tweakpane.github.io/docs/) 4 plugin with modern build toolchain and improved treeshaking. Alternative to the [official template](https://github.com/tweakpane/plugin-template).                                                                                      |
| `unplugin`         | Universal bundler plugin via [unplugin](https://unplugin.unjs.io/), targeting Vite, Rollup, Rolldown, webpack, Rspack, Rsbuild, esbuild, Farm, and Bun. Includes an [Astro](https://astro.build/) integration, which is not an official unplugin target.                                 |

## Getting started

<!-- dependencies -->

### Dependencies

- [Node.js](https://nodejs.org/) 24.16.0 or newer (specifically `^24.16.0 || >=26.3.0`)

<!-- /dependencies -->

<!-- development-dependencies -->

### Development dependencies

- [pnpm](https://pnpm.io/) 12.31.0

<!-- /development-dependencies -->

Generated projects declare their runtime requirements in `engines` or
`devEngines`, depending on the template. Check the generated `package.json`
for its requirements.

### Agent skills

`pnpm install` links agent skills from approved dependencies into
`.agents/skills` and `.claude/skills`, as configured by the `permissions` and
`skills` settings in `pnpm-workspace.yaml`. This applies to this repository and
every generated project. Both directories are ignored by Git.

## Usage

### Create a new project

```sh
pnpm create @kitschpatrol/project@latest
```

A newly published version may remain unavailable until it passes pnpm's default
[24-hour release-age check](https://pnpm.io/settings/dependency-resolution#minimumreleaseage).

### CLI options

<!-- cli-help-trimmed -->

```txt
Bingo template options:

  --directory (string): What local directory path to run under
      pnpm create @kitschpatrol/project@latest --directory my-fancy-project

  --help (boolean): Prints help text.
      pnpm create @kitschpatrol/project@latest --help

  --mode ("setup" | "transition"): Which mode to run in.
      pnpm create @kitschpatrol/project@latest --mode setup
      pnpm create @kitschpatrol/project@latest --mode transition

  --offline (boolean): Whether to run in an "offline" mode that skips network requests.
      pnpm create @kitschpatrol/project@latest --offline

  --owner (string): What GitHub organization or user the repository will be under.
      pnpm create @kitschpatrol/project@latest --owner my-org

  --remote (boolean): Whether to create a remote repository on GitHub if one does not already exist.
      pnpm create @kitschpatrol/project@latest --remote

  --repo-visibility ("public" | "private" | "internal"): Whether a newly created remote repository should be public, private, or internal. Requires --remote.
      pnpm create @kitschpatrol/project@latest --repo-visibility private

  --repository (string): What the repository will be named.
      pnpm create @kitschpatrol/project@latest --repository my-fancy-project

  --skip-files (boolean): Whether to skip creating files on disk.
      pnpm create @kitschpatrol/project@latest --skip-files

  --skip-requests (boolean): Whether to skip sending network requests as specified by templates.
      pnpm create @kitschpatrol/project@latest --skip-requests

  --skip-scripts (boolean): Whether to skip running local scripts as specified by templates.
      pnpm create @kitschpatrol/project@latest --skip-scripts

  --version (boolean): Prints package versions.
      pnpm create @kitschpatrol/project@latest --version


Create Kitschpatrol Project options:

  --type ("minimal" | "web" | "cli" | "library" | "cli+library" | "lit" | "electron" | "electron+node" | "unplugin" | "tweakpane-plugin"): The type of project to create.
  --author-name (string): The name of the author.
  --author-email (string): The email of the author.
  --author-url (string): The URL of the author.
  --cli-command-name (string): CLI command name (if applicable).
  --github-owner (string): The owner of the repository.
  --github-repository (string): The name of the repository / package.
  --npm-token-command (string): A shell command that returns a granular token for publishing to the npm registry.
  --npm-otp-command (string): A shell command that returns a one-time password for publishing to the npm registry.
  --homebrew-tap (string): The Homebrew tap that CLI templates publish to, as "owner/name".
  --github-token-command (string): A shell command that returns a token for publishing GitHub releases.
```

<!-- /cli-help-trimmed -->

Pass `--type` as a flag to skip the prompts for options that the template
doesn't use. If you pick the type at the prompt instead, you'll be asked about
every option, because Bingo can't make one prompt depend on another.

### Changelogs

Generated projects start with a `changelog.md` whose `Unreleased` section
records the template the project was created from. Chagent keeps that entry and
moves it into the first release.

Every template's `release` script runs
[chagent](https://github.com/kitschpatrol/chagent) through bumpp's `--execute`
option to update `changelog.md` before the release commit. Chagent drafts
entries with the Codex CLI by default, so install Codex or add
`--agent claude` to the script. Start a release from a clean working tree,
since bumpp's `--all` flag commits every pending change.

### npm Publishing configuration

I publish most of my packages via a local command instead of through CI.

Most template projects include a `release` script for this purpose.

The `release` scripts pass a one-time password to `pnpm publish` and use your
existing pnpm registry authentication.

#### npm token

As of November 2025, [granular access tokens](https://docs.npmjs.com/about-access-tokens#about-granular-access-tokens) are required for publishing packages to npm.

If you keep your [npm access token](https://docs.npmjs.com/about-access-tokens/)
in 1Password, install the [1Password CLI](https://1password.com/downloads/command-line)
and configure pnpm once on the machine you publish from. pnpm expands the
`NPM_TOKEN` environment variable in this trusted user configuration when publishing.

```sh
pnpm config set '//registry.npmjs.org/:_authToken' '${NPM_TOKEN}'
```

Check who pnpm thinks you are to confirm everything works:

```sh
NPM_TOKEN=$(op read 'op://Personal/npm/token') pnpm whoami
```

Supply the same environment variable when running the release script:

```sh
NPM_TOKEN=$(op read 'op://Personal/npm/token') pnpm release
```

#### npm one-time password

As of August 2026, [2fa is required](https://docs.npmjs.com/about-access-tokens#account-identity-actions-require-an-interactive-2fa-challenge) alongside the token for publishing packages to npm.

The default `--npm-otp-command` template value expects you to have the [1Password CLI installed](https://1password.com/downloads/command-line), with your npm OTP configured and stored at a specific path in 1Password.

### Homebrew publishing configuration

The `release` script in the `cli` and `cli+library` templates ends by running
[brewpub](https://github.com/kitschpatrol/brewpub), which creates or updates the
package's formula in a Homebrew tap after the new version is published to npm.

Set the tap with `--homebrew-tap`, in the form `owner/name`. The default is
`kitschpatrol/tap`, so pass your own. The tap's GitHub repository, conventionally
`<owner>/homebrew-<name>`, must already exist.

Brewpub needs a GitHub token with write access to the tap. It uses the
`BREWPUB_TOKEN` or `GITHUB_TOKEN` environment variable if one is set, and
otherwise the token from `gh auth token`.

MDAT finds the tap in the `release` script and adds a Homebrew badge and install
instructions to the generated readme. If you don't want to publish to Homebrew,
remove the `brewpub` command from the script and `brewpub` from
`devDependencies`, then run `pnpm fix`.

### GitHub release configuration

The Electron templates' `release` script publishes the app to GitHub Releases with electron-builder, which reads a token from the `GH_TOKEN` environment variable.

The default `--github-token-command` template value expects you to have the [1Password CLI installed](https://1password.com/downloads/command-line), with a [GitHub personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) that can create releases stored at a specific path in 1Password.

## Development Notes

Build and run the CLI locally:

```sh
pnpm build
./dist/index.js --directory ~/Desktop/test
```

Update dependencies in every template:

```sh
pnpm update-templates
```

Template READMEs keep their MDAT placeholders unexpanded until project generation,
when `pnpm fix` expands them using the generated package metadata. Run `pnpm fix`
after changing that metadata or updating MDAT.

The templates are pnpm workspace members of this repository, so they are linted (with their own `eslint.config.ts` files) by the root `pnpm lint`. Lint rule overrides between `Template-dev-only` markers silence placeholder-value errors during template development and are stripped from generated projects.

## Maintainers

[kitschpatrol](https://github.com/kitschpatrol)

## Acknowledgments

Thanks to [Josh Goldberg](https://www.joshuakgoldberg.com/) for creating the [Bingo](https://www.create.bingo/) template system.

<!-- contributing -->

## Contributing

[Issues](https://github.com/kitschpatrol/create-project/issues) are welcome and appreciated.

Please open an issue to discuss changes before submitting a pull request. Unsolicited PRs are unlikely to be merged.

This repository uses [ksc](https://github.com/kitschpatrol/shared-config) to handle linting and formatting with the usual tools, plus [mdat](https://github.com/kitschpatrol/mdat) for readme placeholder expansion, and [chagent](https://github.com/kitschpatrol/chagent) to maintain the [changelog](changelog.md).

<!-- /contributing -->

<!-- license -->

## License

[MIT](license.txt) © [Eric Mika](https://ericmika.com)

<!-- /license -->
