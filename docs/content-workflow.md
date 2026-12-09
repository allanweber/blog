# Content workflow

## Workflow

Do these steps for each post. You write all the text. The skills format the text and check it.

1. **Start a branch.** Run `git switch -c post/<slug>`.
2. **Get the facts.** Run `/research <question>`.
3. **Write the post.** Write your text. Then run `/format-post <text or file>`.
4. **Check the facts.** Run `/blog-factcheck src/content/posts/<slug>.md`. Fix each claim below 0.7 and each `UNVERIFIED` claim.
5. **Review the text.** Run `/copy-editing src/content/posts/<slug>.md`. Apply the suggestions that you agree with.
6. **Review the SEO.** Run `/unslop-seo src/content/posts/<slug>.md report only, do not edit the file`. Apply the suggestions that you agree with.
7. **Preview the post.** Run `pnpm dev` and open `http://localhost:4321/posts/<slug>`. Do the [post checklist](#post-checklist).
8. **Write the social text.** Write your text for each channel. Then run:
   - `/format-social x <slug> <text>`
   - `/format-social linkedin <slug> <text>`
   - `/format-instagram <slug> <text>`. This skill also makes the slides.
9. **Review the social text.** Run `/linkedin-content review this post, do not rewrite it`. Then run `/social-content review this thread and the carousel, do not rewrite them`.
10. **Examine the slides.** Open the PNG files in `docs/social/<slug>/instagram/`. If a slide is not correct, change `instagram.md` and run `pnpm slides <slug>`.
11. **Make the video (optional).** Run `/remotion-create` in `~/developer/blog-videos/<slug>`. Then run `/remotion-render` at 1080×1920.
12. **Publish the post.** Set `draft: false` and `pubDatetime`. Run `pnpm build`. Push the branch and open a pull request. Examine the preview URL from Cloudflare. Merge the pull request.
13. **Publish on social.** Post on LinkedIn, X, and Instagram, in this order. In each social file, set `status: published` and `published_at`.

The share image, the newsletter email, and the deploy are automatic.

## Reference

### Files for one post

Use the same slug for all files. The blog post is the source of truth. If you change a fact in the post, change it in the social files too.

| File | Content | Made by |
|---|---|---|
| `src/content/posts/<slug>.md` | The blog post | `/format-post` (template: `templates/post.md`) |
| `docs/social/<slug>/x.md`, `linkedin.md` | The X thread, the LinkedIn post | `/format-social` (template: `templates/social.md`) |
| `docs/social/<slug>/instagram.md` | The carousel text and the caption | `/format-instagram` |
| `docs/social/<slug>/instagram/01.png`, ... | The slides. Do not edit or commit them. | `pnpm slides <slug>` |

### Status of a file

| Status | Meaning |
|---|---|
| `planned` | The idea and the outline exist. The text is not ready. |
| `draft` | The text is ready to review or to publish. |
| `published` | The post is live. Each social file has a `published_at` date. |

### Channels

| Channel | Format | Length | Rule |
|---|---|---|---|
| Blog | Article in Markdown | 800–1,500 words | All other channels link to it. |
| LinkedIn | Text post | 150–300 words | Put the link in the first comment, not in the post. |
| X | Thread | 4–8 posts | Post 1 is the hook. The last post has the link. |
| Instagram | Carousel and caption | 5–8 slides, 150–200 words | Upload the PNG files in number order. Paste the caption from `instagram.md`. |
| Newsletter | Buttondown email | Automatic | Buttondown sends the post from the RSS feed. |
| Short video | Vertical video | 30–90 seconds | Use the Neon terminal colors from `src/styles/theme.css`. |
| dev.to, Medium | Cross-post | Same as the blog | Set `canonicalURL` to the blog post. |

### Skills

The skills are in `.claude/skills/` in this repository. The `research` skill and the `remotion-*` skills are in `~/.claude/skills/`.

| Skill | Use it for | Edits files? | Note |
|---|---|---|---|
| `research` | Collect facts from official docs | Writes a notes file | |
| `format-post` | Make your text into a post file: frontmatter, headings, code blocks, SEO | Yes, the post file | Keeps your sentences. |
| `blog-factcheck` | Check that each cited source says what the post says | No | It cannot prove that a source is correct. Check versions and commands yourself. |
| `copy-editing` | Line-by-line "before" and "after" suggestions | No | |
| `unslop-seo` | Find filler, vague claims, and weak headings | Yes, unless you say "report only" | If it edits the file, examine `git diff`. |
| `format-social` | Put your X or LinkedIn text into `docs/social/<slug>/<channel>.md` | Yes, one social file | Keeps your sentences and counts the limits. |
| `format-instagram` | Put your carousel text into `instagram.md` and make the slides | Yes, `instagram.md` and the PNG files | Extends `format-social`. |
| `linkedin-content` | Review the hook and the format of a LinkedIn post | It can write | Ask for a review only. |
| `social-content` | Review X threads and Instagram carousels | It can write | Ask for a review only. Do not let it post. Publish each social post yourself. |
| `newsletter` | Subject lines, the intro, newsletter growth | It can write | Ask for a review only. |
| `remotion-*` (14 skills) | Make the short video from code | Yes, in a Remotion project | Use a folder outside this repository. |

Sources: `blog-factcheck` from [AgriciDaniel/claude-blog](https://github.com/AgriciDaniel/claude-blog/tree/main/skills/blog-factcheck), `unslop-seo` from [Illyism/seo-skills](https://github.com/Illyism/seo-skills/tree/main/content/unslop-seo), `copy-editing`, `linkedin-content`, `social-content`, and `newsletter` from [OpenClaudia/openclaudia-skills](https://github.com/OpenClaudia/openclaudia-skills), `remotion-*` from [remotion-dev/skills](https://github.com/remotion-dev/skills).

### Instagram slides

The script `scripts/slides.ts` makes the slides from `instagram.md` with Satori. The limits and the colors are constants at the top of the script.

Each slide has its own heading. The script reads only these parts:

````markdown
### Slide 1 (hook)

Title: Your service catalog is lying to you

Text: One or two short sentences.

```yaml
apiVersion: v1
kind: Service
```
````

| Part | Required | Limit |
|---|---|---|
| `### Slide N` | Yes | 5–8 slides |
| `Title:` | Yes | 10 words or fewer |
| `Text:` | No | 30 words or fewer |
| Code block | No | 12 lines or fewer, 40 characters or fewer for each line, with a language label |
| `Visual:` | No | A note for you. The script ignores it. |

If a slide is longer than a limit, the script stops and shows the slide number.

Do not use emoji on a slide. The fonts do not have emoji, so an emoji shows as an empty box.

| Item | Value |
|---|---|
| Size | 1080×1350 pixels (portrait, 4:5) |
| Background | `--background` `#07090d` |
| Title | `--foreground` `#d7e2ea`, bold |
| Text | `--muted-foreground` `#7d8b98` |
| Code | `--card` `#0e1319` box, with the code colors of the blog |
| Top | Cyan line (`--accent-2`) and the green `allan@weber:~$` logo |
| Bottom | Slide number (for example, `3/7`) |
| Footer | `blog.allanweber.dev` on the left. `swipe >` in cyan on the right, or `// link in bio` on the last slide. |
| Last slide | The script adds `blog.allanweber.dev/posts/<slug>` in green (`--accent`). |

### Post checklist

- [ ] The title has the main keyword.
- [ ] The description has 120–160 characters.
- [ ] The tags are set.
- [ ] Each image has alt text.
- [ ] Each code block has a language label.
- [ ] Each fact, number, or version has a link to a primary source.
- [ ] `blog-factcheck` shows no claim below 0.7 that you did not fix.
- [ ] All links work.
- [ ] The preview looks correct.
