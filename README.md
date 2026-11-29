# blog.allanweber.dev

Technical blog about Java, Kubernetes, cloud-native architecture and self-hosting.
Built with [Astro](https://astro.build) and the [AstroPaper](https://github.com/satnaing/astro-paper) theme.

The full plan and roadmap is in [`docs/PLAN.md`](docs/PLAN.md).

## What is done

| Feature                                                        | Status                | Where                                               |
| -------------------------------------------------------------- | --------------------- | --------------------------------------------------- |
| Site config (URL, author, timezone, socials)                   | Done                  | `astro-paper.config.ts`                             |
| English + Brazilian Portuguese posts                           | Done                  | `src/content/posts/` and `src/content/posts/pt-br/` |
| `hreflang` tags and translation link                           | Done                  | `src/custom/Head.astro`, `src/custom/PostEnd.astro` |
| SEO: sitemap, RSS, robots.txt, canonical URLs, structured data | Done                  | Theme + `src/layouts/PostLayout.astro`              |
| Share images (generated for each post)                         | Done                  | `src/pages/posts/[...slug]/index.png.ts`            |
| Share links: LinkedIn, X, Bluesky, Reddit, Hacker News, email  | Done                  | `astro-paper.config.ts`                             |
| Umami analytics + event tracking                               | Done (needs env vars) | `src/custom/Head.astro`, `src/custom/BodyEnd.astro` |
| Newsletter form (Buttondown)                                   | Done (needs env vars) | `src/custom/PostEnd.astro`                          |
| Comments (Giscus)                                              | Done (needs env vars) | `src/custom/PostEnd.astro`                          |
| Search (Pagefind)                                              | Done                  | Theme                                               |
| Fonts bundled from npm (no Google Fonts download at build)     | Done                  | `astro.config.ts`                                   |
| CI build + link check                                          | Done                  | `.github/workflows/ci.yml`                          |
| Monthly dependency updates                                     | Done                  | `.github/dependabot.yml`                            |
| Docker image for Dokploy (backup)                              | Done                  | `Dockerfile`, `nginx.conf`                          |

Each optional feature stays off until you set its environment variables.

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
2. English post: put it in `src/content/posts/my-post.md` → `/posts/my-post`.
3. Portuguese post: put it in `src/content/posts/pt-br/my-post.md` → `/posts/pt-br/my-post`. Set `lang: pt-br`.
4. To link a post and its translation, give both the same `translationKey`.
5. Keep `draft: true` while you write. Set `draft: false` to publish.
6. Push a branch, open a pull request, examine the preview URL, then merge to `main`.

Affiliate links: add `rel="sponsored noopener"`. Umami then counts each click as `affiliate-click`.

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: `pnpm run build`. Output directory: `dist`.
4. Add the variables from `.env.example` under **Settings → Variables and Secrets**.
5. Add the custom domain `blog.allanweber.dev`.

## Deploy to Dokploy (backup)

Create an application from this repository with the **Dockerfile** build type. Set the `PUBLIC_*` values as build arguments. The container serves the site on port 80.

## Set up the services

| Service        | Steps                                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------- |
| Umami          | Deploy on Dokploy, publish at `stats.allanweber.dev`, create a website, copy the ID to `PUBLIC_UMAMI_WEBSITE_ID`     |
| Buttondown     | Create an account, set `PUBLIC_BUTTONDOWN_USERNAME`, turn on RSS-to-email with `https://blog.allanweber.dev/rss.xml` |
| Giscus         | Make the repo public, turn on Discussions, install the Giscus app, copy the values from giscus.app                   |
| Search Console | Add the domain, verify with DNS, submit `https://blog.allanweber.dev/sitemap-index.xml`                              |

## TODO before launch

- [ ] Check the GitHub and LinkedIn URLs in `astro-paper.config.ts`
- [ ] Change the "edit post" repository URL in `astro-paper.config.ts`
- [ ] Add your contact link to `src/content/pages/about.md`
- [ ] Replace `public/favicon.svg` with your own icon
- [ ] Optional: add `public/og.jpg` (1200×630) as the default share image
- [ ] Delete the example post `src/content/posts/kubernetes-network-policies.md`, or set `draft: true`

## Known limits

- The menu and page labels are in English only.
- English and Portuguese posts show in the same lists. Tag Portuguese posts with `pt-br`.

## License

The theme code is MIT-licensed by Sat Naing (see `LICENSE`). The post content is © Allan Weber.
