# SvelteKit Edge OG Image

Open Graph image generation with SvelteKit, Vite, and Cloudflare Workers.

Uses the current stable SvelteKit 3 and Cloudflare adapter 10 setup: SvelteKit
configuration lives in `vite.config.ts`, Worker configuration lives in
`cloudflare.config.ts`, and the Cloudflare CLI (`cf`) deploys the application.

Use Node.js 22.23+, 24.22+, or 26.12+ within those major versions.

## Development

```sh
npm ci
npm run dev
```

## Validation and preview

```sh
npm run check
npm run build
npm run preview
```

## Deployment

Sign in once, then build and deploy:

```sh
npx cf auth login
npm run deploy
```

Validate deployment without publishing:

```sh
npm run deploy -- --dry-run
```

For automatic Git deployment, connect the repository to **Cloudflare Workers
Builds** and set:

| Setting | Value |
| --- | --- |
| Worker name | `sveltekit-edge-og-image` |
| Build command | Leave blank; `cf deploy` builds the app |
| Deploy command | `npm run deploy` |

The adapter writes deployment output to `.cloudflare/output`. It supplies the
Worker entry point and static asset binding automatically. No Wrangler file or
Pages output directory is needed.

See the [SvelteKit Cloudflare adapter documentation](https://svelte.dev/docs/kit/adapter-cloudflare)
and [Cloudflare Vite plugin v2 documentation](https://developers.cloudflare.com/workers/vite-plugin/v2-beta/).
