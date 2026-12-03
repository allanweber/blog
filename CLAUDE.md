# CLAUDE.md — blog.allanweber.dev

Context for Claude Code. Read this first, then `README.md` and `docs/PLAN.md`.

## What this is

Allan Weber's technical blog at `https://blog.allanweber.dev`.
Topics: Java, Kubernetes (CKA/CKS path), cloud-native architecture, self-hosting (Dokploy + Cloudflare tunnels).
Goals: easy to write (Markdown in Git), good SEO and sharing, analytics, a newsletter, and income later.

## Stack

- Astro + AstroPaper theme (MIT, Sat Naing). Package manager: pnpm.
- Content: Markdown. English posts in `src/content/posts/` (URL `/posts/<slug>`). Portuguese (pt-br) posts in `src/content/posts/pt-br/` (URL `/posts/pt-br/<slug>`).
- Hosting: Cloudflare Workers with static assets (main). Config: `wrangler.jsonc`. Cloudflare calls Pages legacy, so do not use Pages. Dokploy Docker image (`Dockerfile` + `nginx.conf`) as backup.
- Analytics: Umami, self-hosted on Dokploy at `stats.allanweber.dev`.
- Newsletter: Buttondown (RSS-to-email). No comments: Allan removed Giscus. Do not add comments again without asking.
- CI: `.github/workflows/ci.yml` (format check, lint, build, link check). Dependabot monthly, one PR at a time. `main` is protected: pull request and a passing `build` check are necessary.

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type check + build + search index
pnpm lint
pnpm format
```

Environment variables: see `.env.example`. Each optional feature (Umami, Buttondown) stays off while its variables are empty.

## Key decisions (do not undo without asking)

| Decision | Detail |
|---|---|
| Domain | `blog.allanweber.dev` (subdomain, not root) |
| Languages | English default. pt-br optional per post. Same `translationKey` on a post and its translation links them (hreflang + "read in" link). |
| Post URLs | English: `/posts/<slug>` (no language prefix). pt-br: `/posts/pt-br/<slug>`. Allan plans to post in English only. Do not add an `/en/` prefix or a language filter. |
| Dependabot | Monthly. All updates in one pull request, and a maximum of one open pull request (`.github/dependabot.yml`). |
| Fonts | Bundled from npm (`@fontsource/*`), not downloaded from Google Fonts at build time. Share-image generator (Satori) needs the `.woff` files. |
| Design | **Neon terminal** (current, on `main`). Dark only. See below. |
| No Google AdSense | Needs a cookie banner in the EU and slows pages. Use EthicalAds/Carbon, sponsors, affiliate links. |
| Affiliate links | `rel="sponsored noopener"`. Umami tracks clicks as `affiliate-click` (`src/custom/BodyEnd.astro`). |

## Design: Neon terminal

Approved by Allan after many rounds. Colors in `src/styles/theme.css`:

| Token | Color | Use |
|---|---|---|
| `--background` | `#07090d` | Page |
| `--card` | `#0e1319` | Cards, code blocks, newsletter box |
| `--foreground` | `#d7e2ea` | Text |
| `--muted-foreground` | `#7d8b98` | Dates, labels |
| `--border` | `#1b2530` | Borders |
| `--accent` | `#39ff88` | Logo, links, main button, first tag |
| `--accent-2` | `#22d3ee` | Top line, Join button, second tag, code keys |
| `--code-value` | `#fbbf24` | Code values |

Parts: green `allan@weber:~$` logo with a blinking cursor (`src/components/Header.astro`), hero with a cyan `// java · kubernetes · cloud-native` line (`src/pages/index.astro`), featured post card with a code preview from the post's first code block (`src/components/FeaturedPost.astro`), green and cyan tag chips, newsletter box with a cyan Join button (`src/components/Newsletter.astro`). Code colors: `src/utils/shikiMidnightSage.ts` (the name is old; the colors are Neon).

### Design history (what Allan rejected)

Do not propose these again:
- AstroPaper default colors (Ocean) and other light/dark palettes: "did not like".
- Colorful dark palettes (Synthwave, Cloud-native cyan): too colorful at first, but he later chose Neon terminal.
- Midnight sage (muted gray + soft green, rounded cards): "looks like any shadcn out there".
- Command output (whole site as `kubectl get posts`, mono, reverse video) — branch `design-command`: rejected.
- Cluster blueprint (ink-blue grid paper, posts as pods in namespaces) — branch `design-blueprint`: rejected.
- He liked the Terrazzo theme (https://astro.build/themes/details/terrazzo/, bento-grid portfolio + blog, MIT). Not adopted yet. Possible next step: a bento-grid portfolio home page in Neon terminal colors. Ask him first.

## Where things are

| Feature | File |
|---|---|
| Site config (URL, author, socials, share links) | `astro-paper.config.ts` |
| Content schema (`lang`, `translationKey`) | `src/content.config.ts` |
| hreflang + Umami script | `src/custom/Head.astro` |
| Translation link, newsletter | `src/custom/PostEnd.astro` |
| Translation lookup | `src/utils/getTranslations.ts` |
| Age helper (`5d`, `3w`) | `src/utils/getAge.ts` |
| Post template | `templates/post.md` |
| Content workflow (post, social, Instagram slides) | `docs/content-workflow.md` |
| Social template | `templates/social.md` |
| Instagram slide script (`pnpm slides <slug>`) | `scripts/slides.ts` |
| Plan and roadmap | `docs/PLAN.md` |

## Branches

- `main` = `design-neon` (current design)
- `design-command`, `design-blueprint` = rejected designs, kept for reference

## Before launch (open TODOs)

- [ ] Check GitHub and LinkedIn URLs in `astro-paper.config.ts`; change the "edit post" repo URL.
- [ ] Add a contact link to `src/content/pages/about.md`.
- [ ] Replace `public/favicon.svg`.
- [ ] Create the GitHub repo, push, connect the Cloudflare Worker, add env vars.
- [ ] Deploy Umami on Dokploy; set up Buttondown; add Search Console.

## Known limits

- Menu and page labels are English only.
- English and pt-br posts share the same lists (tag pt-br posts with `pt-br`).

## How Allan works

- Brief and direct. Wants concrete outputs: tables, exact steps, working code.
- Explain jargon and abbreviations in plain words.
- He corrects with few words and expects a full change of direction, not small tweaks.
- For design work: show real rendered pages (screenshots or a running preview), not descriptions.
