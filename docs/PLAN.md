# Tech Blog — Plan and Roadmap

**Owner:** Allan
**Status:** The starter repository already contains the code for Phases 1–4 and 8 and the Umami script for Phase 6. You must still create the accounts, set the environment variables and deploy.

**Goal:** A fast technical blog that is easy to write, maintain and publish. It must support SEO, sharing, analytics, a newsletter and income.

---

## 1. Final stack

| Need | Tool | What it does |
|---|---|---|
| Framework | Astro | Converts Markdown posts into static HTML pages at build time |
| Theme | AstroPaper | Gives a ready blog with search, tags, dark mode and good SEO defaults |
| Writing | Markdown files in Git | You write a `.md` file and push it to publish |
| Languages | Astro i18n (internationalization) | English is the default. Brazilian Portuguese (pt-br) is optional per post |
| Hosting | Cloudflare Workers (static assets) | Free hosting on a global CDN (content delivery network). Deploys on each Git push |
| Analytics | Umami on Dokploy | Counts visitors without cookies. You own the data |
| Search metrics | Google Search Console | Shows search clicks, ranking and indexing errors |
| Speed metrics | Lighthouse | Measures page speed, accessibility and SEO score |
| Sharing | Open Graph images | Each post gets a preview picture on LinkedIn, X and Slack |
| Comments | Giscus | Stores comments in GitHub Discussions. No database is necessary |
| Newsletter | Buttondown | Sends new posts by email from your RSS feed |
| Income | EthicalAds, sponsors, affiliate links, own services | See Phase 9 |

---

## 2. Roadmap overview

| Phase | Name | Time | Result |
|---|---|---|---|
| 0 | Decisions and accounts | 1 hour | Domain and accounts are ready |
| 1 | Project setup | 2 hours | Blog runs on your computer |
| 2 | Two languages | 2 hours | English and pt-br routes work |
| 3 | SEO | 2 hours | Sitemap, RSS, meta tags, structured data |
| 4 | Sharing | 1 hour | Preview images and share buttons |
| 5 | Hosting and deploy | 1 hour | Blog is live on your domain |
| 6 | Analytics and metrics | 2 hours | Visitor and search data is available |
| 7 | Content workflow | 1 hour | Writing and publishing routine is set |
| 8 | Newsletter and comments | 1 hour | Readers can subscribe and comment |
| 9 | Income | Ongoing | Ads, sponsors, affiliate links, services page |
| 10 | Maintenance | 30 min per month | Site stays fast and up to date |

**Week 1:** Phases 0–5. The blog is live.
**Week 2:** Phases 6–8. Publish the first 2 posts.
**Month 2 and later:** Phase 9 and a regular writing schedule.

---

## Phase 0 — Decisions and accounts

- [x] Blog address: `blog.allanweber.dev`.
- [ ] Make sure that you have a GitHub account and a Cloudflare account (the domain is already on Cloudflare).
- [ ] Create a Buttondown account.
- [ ] Write a short author bio in English and in pt-br.
- [ ] Prepare a profile photo and a logo (SVG or PNG).

---

## Phase 1 — Project setup

1. Create the project from the AstroPaper template:
   ```bash
   npm create astro@latest -- --template satnaing/astro-paper my-blog
   cd my-blog
   npm install
   npm run dev
   ```
2. Open `http://localhost:4321` and examine the site.
3. Edit `src/config.ts`: set the site URL, title, description, author and social links.
4. Delete the sample posts in `src/content/blog/`.
5. Create a GitHub repository and push the project:
   ```bash
   git init
   git add .
   git commit -m "Initial blog setup"
   git remote add origin git@github.com:<user>/my-blog.git
   git push -u origin main
   ```

- [ ] Blog runs locally
- [ ] Config has your data
- [ ] Code is on GitHub

---

## Phase 2 — Two languages (English and pt-br)

**Status: done in the starter.** This section tells you how it works.

1. Put English posts in `src/content/posts/`. Put Brazilian Portuguese posts in `src/content/posts/pt-br/`:
   ```
   src/content/posts/my-post.md        → /posts/my-post
   src/content/posts/pt-br/my-post.md  → /posts/pt-br/my-post
   ```
2. Set `lang: pt-br` in the frontmatter of each Portuguese post.
3. Give a post and its translation the same `translationKey`. Then the site does these things automatically:
   - It adds `hreflang` tags to the `<head>`. These tags tell Google which language each page uses.
   - It adds a "Read in English" / "Leia em português" link at the end of the post.
   - It sets the correct `<html lang>` value and the `inLanguage` field in the structured data.
4. A translation is optional. A post without `translationKey` is a normal post.
5. The newsletter form and the comments use the language of the post.

**Limits:** The menu and the page labels are in English only. Posts of both languages show in the same lists. Tag Portuguese posts with `pt-br` so readers can filter them.

- [x] Both routes work
- [x] Translation link works
- [x] `hreflang` tags are on each translated post

---

## Phase 3 — SEO (search engine optimization)

1. Install the sitemap integration. A sitemap is a list of all pages for search engines:
   ```bash
   npx astro add sitemap
   ```
   Add language support:
   ```js
   sitemap({
     i18n: { defaultLocale: "en", locales: { en: "en-US", "pt-br": "pt-BR" } },
   })
   ```
2. Make sure that the RSS feed works at `/rss.xml`. Make one feed for each language if you publish in pt-br often.
3. Give each post these frontmatter fields (the data block at the top of the Markdown file):
   ```yaml
   ---
   title: "Kubernetes Network Policies Explained"
   description: "A practical guide to network policies, with examples." # 120–160 characters
   pubDatetime: 2026-12-05
   tags: ["kubernetes", "security"]
   ogImage: ""      # empty = auto-generated
   canonicalURL: "" # use only when you also publish the post on another site
   ---
   ```
4. Add JSON-LD structured data of type `BlogPosting`. This data helps Google show rich results (author, date, image).
5. Make sure that `robots.txt` allows crawling and links to the sitemap.
6. Use one `<h1>` for each page. Use clear URLs (`/blog/kubernetes-network-policies`).
7. Add alt text to all images. Use compressed images (Astro `<Image />` makes WebP files automatically).

- [ ] Sitemap at `/sitemap-index.xml`
- [ ] RSS feed at `/rss.xml`
- [ ] Each post has a title and a description
- [ ] Structured data is valid (test with Google Rich Results Test)

---

## Phase 4 — Sharing

1. Make sure that AstroPaper generates Open Graph images automatically (it uses Satori). Open Graph images are the preview pictures that social networks show.
2. Make sure that each page has these meta tags: `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`.
3. Add share links at the end of each post: LinkedIn, X, Bluesky, Reddit, Hacker News, copy link. Use plain links, not third-party scripts.
4. Test the previews:
   - LinkedIn Post Inspector
   - opengraph.xyz

- [ ] Preview image shows correctly on LinkedIn
- [ ] Share links work

---

## Phase 5 — Hosting and deploy

Cloudflare calls Pages legacy, so the site uses a Worker with static assets. `wrangler.jsonc` tells Wrangler to upload `dist/`.

1. In Cloudflare, go to **Workers & Pages → Create application → Import a repository**.
2. Select the GitHub repository.
3. Set the build settings:
   - Build command: `pnpm run build`
   - Deploy command: `npx wrangler deploy`
4. Add your custom domain under **Settings → Domains & Routes**.
5. Turn on **Always Use HTTPS**.
6. Make sure that each push to `main` deploys the site. Turn on **Builds for non-production branches** to get a preview URL for each pull request.

**Optional backup on Dokploy:** add a `Dockerfile` so you can move the site in a few minutes.
```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

- [ ] Site is live on your domain
- [ ] Auto deploy works

---

## Phase 6 — Analytics and metrics

### Umami (visitor analytics)
1. Deploy Umami on Dokploy (Docker Compose with PostgreSQL).
2. Publish it through your Cloudflare tunnel, for example `stats.allanweber.dev`.
3. Create a website in Umami and copy the website ID.
4. Add the script to the main layout:
   ```html
   <script defer src="https://stats.allanweber.dev/script.js"
           data-website-id="YOUR-ID"></script>
   ```
5. Track events: newsletter subscribe, share link clicks, affiliate link clicks. Use `data-umami-event="name"` on the element.

### Google Search Console (search data)
1. Add the domain property. Verify it with a DNS record in Cloudflare.
2. Submit `/sitemap-index.xml`.
3. Examine the reports each week: clicks, impressions, average position, indexing errors.

### Bing Webmaster Tools
1. Import the site from Google Search Console. This takes 2 minutes.

### Lighthouse (speed)
1. Run Lighthouse in Chrome DevTools on the home page and on one post.
2. Target: 95 or more in all 4 categories.
3. Optional: add Lighthouse CI to GitHub Actions. Then each pull request shows a score.

- [ ] Umami counts visits
- [ ] Search Console is verified and has the sitemap
- [ ] Lighthouse score is 95 or more

### Metrics to watch
| Metric | Tool | Why |
|---|---|---|
| Visitors and page views | Umami | Shows growth |
| Top posts | Umami | Shows the topics readers like |
| Referrers (traffic sources) | Umami | Shows where readers come from |
| Search clicks and position | Search Console | Shows SEO results |
| Newsletter subscribers | Buttondown | Shows loyal readers |
| Affiliate clicks | Umami events | Shows income potential |

---

## Phase 7 — Content workflow

The full steps for each post are in [content-workflow.md](content-workflow.md). This section is a summary.

1. Write posts in Obsidian or VS Code. Use a template file for the frontmatter.
2. Keep drafts with `draft: true` in the frontmatter. Drafts do not publish.
3. Use a Git branch for each post. Open a pull request to see the preview URL.
4. Merge to `main` to publish.
5. After you publish:
   - Share on LinkedIn with your own comment, not only the link.
   - Post a thread on X.
   - Post a carousel on Instagram. Run `/format-instagram <slug> <text>`, then `pnpm slides <slug>`. Upload the PNG files from `docs/social/<slug>/instagram/`.
   - Post on Reddit or Hacker News if the topic fits.
   - Cross-post to dev.to or Medium. Set the **canonical URL** to your blog. This tells Google that your blog is the original source.

### Post checklist
- [ ] Title has the main keyword
- [ ] Description has 120–160 characters
- [ ] Tags are set
- [ ] Images have alt text
- [ ] Code blocks have a language label
- [ ] Links work
- [ ] Preview looks correct

### First post ideas
- Your CKA study path and lessons
- Kubernetes security basics (CKS topics)
- Self-hosting with Dokploy and Cloudflare tunnels
- Java on Kubernetes: memory, JVM settings and health checks

---

## Phase 8 — Newsletter and comments

### Newsletter (Buttondown)
1. Connect the RSS feed in Buttondown (**RSS-to-email**). Each new post goes out automatically.
2. Add a subscribe form at the end of each post and on the home page.
3. Add a "Newsletter" page with past issues.
4. Track the subscribe click with Umami.
5. Change to Listmonk on Dokploy later if you want full control.

### Comments (Giscus)
1. Make the GitHub repository public and turn on **Discussions**.
2. Install the Giscus GitHub app.
3. Generate the script at giscus.app.
4. Add the Giscus component to the end of each post.
5. Set the mapping to `pathname` so that each post has its own thread.

- [ ] Subscribe form works
- [ ] RSS-to-email works
- [ ] Comments show on posts

---

## Phase 9 — Income

Start this phase when you have regular traffic (about 1,000 visits per month).

| Option | When to start | Notes |
|---|---|---|
| Own services page | Now | "Work with me" page that links to your contractor services and consulting calls |
| Affiliate links | Now | Courses, books, tools you use. Mark the links as affiliate links |
| GitHub Sponsors / Ko-fi | Now | Easy to add. Usually small income |
| EthicalAds or Carbon Ads | About 10,000 page views per month | Ads for developers. No tracking cookies |
| Newsletter sponsors | About 1,000 subscribers | One sponsor line in each email |
| Paid content | Later | Guides, templates, workshops |

**Rules:**
- Do not use Google AdSense. It needs a cookie banner in the EU and it makes pages slower.
- Add `rel="sponsored"` to affiliate and sponsor links. Google requires this.
- Write an affiliate disclosure on the posts that use affiliate links.
- Record blog income in your eenmanszaak bookkeeping.

- [ ] Services page is live
- [ ] Affiliate disclosure is on the site
- [ ] Ad network application is sent (at the correct traffic level)

---

## Phase 10 — Maintenance

### Monthly (30 minutes)
- [ ] Update dependencies: `npm outdated`, then `npm update`. Or turn on Renovate or Dependabot in GitHub.
- [ ] Examine the Search Console errors.
- [ ] Examine the top posts in Umami.
- [ ] Update the Umami container on Dokploy.

### Quarterly
- [ ] Run Lighthouse again.
- [ ] Find broken links (for example with `lychee` in GitHub Actions).
- [ ] Update old posts that still get traffic.

### Yearly
- [ ] Update to the next major version of Astro.
- [ ] Renew the domain.

---

## 3. Success targets

| Time | Target |
|---|---|
| Month 1 | Blog is live, 4 posts |
| Month 3 | 10 posts, 1,000 visits per month, 100 subscribers |
| Month 6 | 20 posts, 5,000 visits per month, first affiliate income |
| Month 12 | 40 posts, 10,000+ visits per month, ads or sponsors |

Publish 1 post each week. A regular schedule is more important than long posts.
