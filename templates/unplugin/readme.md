<!-- title -->

<!-- badges -->

<!-- short-description -->

## Overview

## Getting started

<!-- dependencies -->

<!-- development-dependencies -->

<!-- install -->

## Usage

Import the entry point for your bundler and add it to the plugin list.

<details>
<summary>Vite</summary>

In `vite.config.ts`:

```ts
import starter from '{{{github-repository}}}/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [starter()],
})
```

</details>

<details>
<summary>Rollup</summary>

In `rollup.config.js`:

```js
import starter from '{{{github-repository}}}/rollup'

export default {
  plugins: [starter()],
}
```

</details>

<details>
<summary>Rolldown</summary>

In `rolldown.config.ts`:

```ts
import starter from '{{{github-repository}}}/rolldown'
import { defineConfig } from 'rolldown'

export default defineConfig({
  plugins: [starter()],
})
```

</details>

<details>
<summary>webpack</summary>

In `webpack.config.js`:

```js
import starter from '{{{github-repository}}}/webpack'

export default {
  plugins: [starter()],
}
```

</details>

<details>
<summary>Rspack</summary>

In `rspack.config.js`:

```js
import starter from '{{{github-repository}}}/rspack'

export default {
  plugins: [starter()],
}
```

</details>

<details>
<summary>Rsbuild</summary>

In `rsbuild.config.ts`:

```ts
import starter from '{{{github-repository}}}/rsbuild'
import { defineConfig } from '@rsbuild/core'

export default defineConfig({
  plugins: [starter()],
})
```

</details>

<details>
<summary>esbuild</summary>

```js
import starter from '{{{github-repository}}}/esbuild'
import { build } from 'esbuild'

await build({
  plugins: [starter()],
})
```

</details>

<details>
<summary>Farm</summary>

In `farm.config.ts`:

```ts
import starter from '{{{github-repository}}}/farm'
import { defineConfig } from '@farmfe/core'

export default defineConfig({
  plugins: [starter()],
})
```

</details>

<details>
<summary>Bun</summary>

```ts
import starter from '{{{github-repository}}}/bun'

await Bun.build({
  entrypoints: ['./src/index.ts'],
  outdir: './dist',
  plugins: [starter()],
})
```

</details>

<details>
<summary>Astro</summary>

Astro is not an [official unplugin target](https://unplugin.unjs.io/guide/), but it builds with Vite. The `/astro` entry point is an Astro integration that registers the Vite plugin. It supports Astro 4 through 7.

In `astro.config.ts`:

```ts
import starter from '{{{github-repository}}}/astro'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [starter()],
})
```

The plugin skips `.astro` files by default. To transform them as well, set `include`:

```ts
starter({ include: [/\.astro$/v, /\.[cm]?[jt]sx?$/v] })
```

`astro add` does not support entry points below the package root, so add the integration to the config by hand.

</details>

## Development notes

### Agent skills

`pnpm install` links agent skills from `@kitschpatrol/shared-config` into
`.agents/skills` and `.claude/skills`, as configured by the `permissions` and
`skills` settings in `pnpm-workspace.yaml`. Both directories are ignored by Git.

### Benchmarks

Run `pnpm bench` to measure the example in `test/index.bench.ts`. Run
`pnpm bench:baseline` to save or replace `test/benchmarks/baseline.json`;
subsequent `pnpm bench` runs compare against it without overwriting it.
Use a separate result file for each benchmark you add, and generate baselines
in a consistent environment. Vitest 4 benchmark JSON files must be regenerated
with Vitest 5.

## Maintainers

_List maintainer(s) for a repository, along with one way of contacting them (e.g. GitHub link or email)._

## Acknowledgments

_State anyone or anything that significantly helped with the development of your project. State public contact hyper-links if applicable._

<!-- contributing -->

<!-- license -->
