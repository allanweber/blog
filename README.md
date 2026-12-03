# blog.allanweber.dev

Technical blog about Java, Kubernetes, cloud-native architecture and self-hosting.
Built with [Astro](https://astro.build) and the [AstroPaper](https://github.com/satnaing/astro-paper) theme.

The full plan and roadmap is in [`docs/PLAN.md`](docs/PLAN.md).

## Design: Neon terminal

Dark only. Green prompt color, cyan as the second color.

| Token                | Color     | Use                                          |
| -------------------- | --------- | -------------------------------------------- |
| `--background`       | `#07090d` | Page                                         |
| `--card`             | `#0e1319` | Cards, code blocks, newsletter box           |
| `--foreground`       | `#d7e2ea` | Text                                         |
| `--muted-foreground` | `#7d8b98` | Dates, labels, descriptions                  |
| `--border`           | `#1b2530` | Borders                                      |
| `--accent`           | `#39ff88` | Logo, links, main button, first tag          |
| `--accent-2`         | `#22d3ee` | Top line, Join button, second tag, code keys |
| `--code-value`       | `#fbbf24` | Code values                                  |

- Colors: `src/styles/theme.css`
- Code colors: `src/utils/shikiMidnightSage.ts`
- Featured post card with code preview: `src/components/FeaturedPost.astro` (uses the first post with `featured: true`)
- Home page hero: `src/pages/index.astro`

## Run locally

```bash
corepack enable
pnpm install
cp .env.example .env   # fill in the values you have
pnpm dev               # http://localhost:4321
```

Other commands:

| Command        | What it does                                           |
| -------------- | ------------------------------------------------------ |
| `pnpm build`   | Type check, build to `dist/` and make the search index |
| `pnpm preview` | Serve the built site                                   |
| `pnpm lint`    | Run ESLint                                             |
| `pnpm format`  | Format all files with Prettier                         |

## Write a post

1. Copy `templates/post.md`.
2. Put it in `src/content/posts/my-post.md`. The URL is `/posts/my-post`.
3. Keep `draft: true` while you write. Set `draft: false` to publish.
4. Push a branch and open a pull request. `main` is protected, and the CI must pass before a merge.
5. Examine the preview URL, then merge to `main`.

Affiliate links: add `rel="sponsored noopener"`. Umami then counts each click as `affiliate-click`.

## Deploy to Cloudflare Workers

The site is a Worker with static assets only. `wrangler.jsonc` tells Wrangler to upload `dist/`. No code runs on the server.

1. In Cloudflare, go to **Workers & Pages → Create application → Import a repository**.
2. Select the repository `allanweber/blog`. The Worker name must be `blog`, the same as `name` in `wrangler.jsonc`.
3. Build command: `pnpm run build`. Deploy command: `npx wrangler deploy`.
4. Add the variables from `.env.example` under **Settings → Build → Variables and secrets**. Astro reads the `PUBLIC_*` values at build time, so they must be build variables.
5. Turn on **Settings → Build → Builds for non-production branches** to get a preview URL for each pull request.
6. Add the custom domain `blog.allanweber.dev` under **Settings → Domains & Routes**.

## Deploy to Dokploy (backup)

Create an application from this repository with the **Dockerfile** build type. Set the `PUBLIC_*` values as build arguments. The container serves the site on port 80.

## Set up the services

Each optional feature stays off until you set its environment variables.

| Service        | Steps                                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------- |
| Umami          | Deploy on Dokploy, publish at `stats.allanweber.dev`, create a website, copy the ID to `PUBLIC_UMAMI_WEBSITE_ID`     |
| Buttondown     | Create an account, set `PUBLIC_BUTTONDOWN_USERNAME`, turn on RSS-to-email with `https://blog.allanweber.dev/rss.xml` |
| Giscus         | Turn on Discussions, install the Giscus app, copy the values from giscus.app                                         |
| Search Console | Add the domain, verify with DNS, submit `https://blog.allanweber.dev/sitemap-index.xml`                              |

## License

The theme code is MIT-licensed by Sat Naing (see `LICENSE`). The post content is © Allan Weber.
