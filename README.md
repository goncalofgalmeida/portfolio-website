# Portfolio website

Personal website of Gonçalo Almeida, live at [goncaloalmeida.pt](https://goncaloalmeida.pt/).

Built with [Astro](https://astro.build/) on the [Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo) theme. The career timeline is based on [Structural](https://github.com/arpitflex/astro-structural). Both licences are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Development

You need Node 22.23.4 or later and pnpm.

```bash
pnpm install
pnpm dev
```

Before you push, run `pnpm check` and `pnpm test`.

## Where things are

- `src/config.ts`: name, links, menu and page titles
- `src/data/home.ts`: home page tiles. App and technology icons use the names on [simpleicons.org](https://simpleicons.org/).
- `src/data/career.ts`: jobs and courses in the career timeline
- `src/data/about.ts`: About page
- `src/content/blog/`: blog posts. The blog appears in the menu once there is a published post.
- `packages/ui/styles.css`: colours.

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and deploys it to GitHub Pages.

## Previews

Cloudflare Workers Builds builds every branch except `main` and posts a preview link on its pull request. The link stays the same as you push more commits. Previews are public, but search engines are told not to index them. The settings are in [`wrangler.jsonc`](wrangler.jsonc).
