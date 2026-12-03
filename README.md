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

Each optional feature stays off until you set its environment variables. Add the values in the Worker under **Settings → Build → Variables and secrets**, then run the build again. Astro reads the `PUBLIC_*` values at build time.

| Variable                          | Value                                                           |
| --------------------------------- | --------------------------------------------------------------- |
| `PUBLIC_UMAMI_SRC`                | `https://stats.allanweber.dev/script.js`                        |
| `PUBLIC_UMAMI_WEBSITE_ID`         | The Website ID from Umami. See [Umami](#umami).                 |
| `PUBLIC_BUTTONDOWN_USERNAME`      | The username from Buttondown. See [Buttondown](#buttondown).    |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Leave it empty. Use DNS. See [Search Console](#search-console). |

The names of some buttons in Dokploy, Cloudflare, and Buttondown can change.

### Umami

Deploy Umami on Dokploy:

1. In Dokploy, open a project (or make a new one, for example `analytics`).
2. Click **Create Service → Template**.
3. Search for **Umami** and click **Create**. The template includes Umami and its PostgreSQL database.
4. Open the new service. Click **Deploy** and wait until the status shows "running".

Umami has its own Cloudflare tunnel. The connector (`cloudflared`) runs in the Umami Compose file, so you manage it only in Dokploy. The tunnel sends traffic directly to Umami, without Traefik and without the **Domains** tab.

Make the tunnel in Cloudflare:

1. Open https://one.dash.cloudflare.com and go to **Networks → Connectors**.
2. Click **Create a tunnel**, select **Cloudflared**, type the name `umami`, and click **Save tunnel**.
3. Do not run the install command. Copy only the token (the text after `--token`), then click **Next**.
4. Add the route: subdomain `stats`, domain `allanweber.dev`, service type `HTTP`, URL `umami:3000`. Click **Save**.

`umami` is the name of the Umami service in the Compose file. If the name is different, use that name.

Add the connector in Dokploy:

1. Open the Umami service. In the **Environment** tab, add `TUNNEL_TOKEN=<token>` and click **Save**.
2. In the Compose editor, add this service under `services:`, then click **Save**:

   ```yaml
   cloudflared:
     image: cloudflare/cloudflared:latest
     command: tunnel --no-autoupdate run
     environment:
       - TUNNEL_TOKEN=${TUNNEL_TOKEN}
     restart: unless-stopped
     depends_on:
       - umami
   ```

3. Click **Deploy**.
4. In Cloudflare, make sure that the tunnel `umami` shows **Healthy**.
5. Open `https://stats.allanweber.dev`. The Umami login page must show.

Do not put the token in the Compose file. Keep it in the **Environment** tab, because the token connects a server to the domain.

Get the Website ID:

1. Sign in with the default user `admin` and password `umami`.
2. Change the password immediately. Everyone knows the default password.
3. Go to **Settings → Websites → Add website**.
4. Set the name to `blog` and the domain to `blog.allanweber.dev`, then click **Save**.
5. Click **Edit** on the website. Copy the **Website ID** (a UUID) to `PUBLIC_UMAMI_WEBSITE_ID`.

### Buttondown

Get the username:

1. Make an account at https://buttondown.com. The free plan is enough for the start.
2. When you sign up, type a short newsletter username, for example `allanweber`. The newsletter URL is `buttondown.com/<username>`.
3. If you already have an account, find the username in **Settings** or in the newsletter URL.
4. Copy the username to `PUBLIC_BUTTONDOWN_USERNAME`.

Turn on RSS-to-email:

1. In Buttondown, find the RSS feature in the automations part of the settings.
2. Add the feed `https://blog.allanweber.dev/rss.xml`.
3. Select if Buttondown sends each new post immediately or saves it as a draft. A draft is safer at the start.

### Search Console

Do not use `PUBLIC_GOOGLE_SITE_VERIFICATION`. Verify the domain with DNS:

1. Open https://search.google.com/search-console and click **Add property**.
2. Select **Domain** and type `allanweber.dev`. A domain property includes `blog.` and all other subdomains.
3. Copy the TXT record that Google shows.
4. In Cloudflare, go to **DNS → Records → Add record**. Select type **TXT**, name `@`, and paste the value.
5. Go back to Search Console and click **Verify**.
6. Go to **Sitemaps** and submit `https://blog.allanweber.dev/sitemap-index.xml`.

## License

The theme code is MIT-licensed by Sat Naing (see `LICENSE`). The post content is © Allan Weber.
