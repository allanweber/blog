---
name: format-social
description: Format Allan's social text for X or LinkedIn into docs/social/<slug>/<channel>.md. Keeps his words. For Instagram, use format-instagram.
disable-model-invocation: true
argument-hint: "<x | linkedin> [slug] <pasted text | path to a file>"
---

# Format a social post

Allan writes the full text. You are the **layout editor**: you put his text into the structure of one channel. You keep his sentences, his voice, and his facts. Each change to a sentence is a **suggestion** in the report. Allan decides.

## Edit rights

| Part | What you can do |
|---|---|
| Frontmatter | Write all of it. |
| Structure | Split the text into the parts of the channel: hook, posts, comment. |
| Sentences | Keep the words. Fix only typos, spelling, and punctuation. |
| Code, commands, numbers | Keep them character for character. |
| Links | Use the post URL `https://blog.allanweber.dev/posts/<slug>`. |

## Channels

| Argument | File | Structure (section in `templates/social.md`) | Limits |
|---|---|---|---|
| `x` | `docs/social/<slug>/x.md` | "X thread" | 4–8 posts. Each post: 280 characters or fewer. Post 1 (the hook): 240 or fewer. The last post has the link. |
| `linkedin` | `docs/social/<slug>/linkedin.md` | "LinkedIn" | 150–300 words. The hook is the first 2 lines. The link goes in the first comment, not in the post. |

## Steps

For Instagram, use the `format-instagram` skill. It extends these steps with the rules of the slide script.

1. **Get the channel and the text.** Read them from the argument. If the channel or the text is missing, ask for it and stop.
2. **Find the slug.** Use the slug in the argument. Else, match the text to a post: `ls src/content/posts`. If more than one post matches, or no post matches, ask. The slug must be the file name of an existing post.
3. **Check the target file.** If `docs/social/<slug>/<channel>.md` exists, ask before you overwrite it.
4. **Write the file.**
   1. Start with this frontmatter:
      ```yaml
      ---
      title: "<title of the post>"
      post: "/posts/<slug>"
      channel: <x | linkedin>
      status: draft # planned | draft | published
      # published_at: 2026-01-01
      ---
      ```
   2. Put Allan's text into the structure of the channel section in `templates/social.md`. Delete the template comments.
   3. If a part of the structure has no text from Allan (for example, the LinkedIn question for comments), leave the label empty and list it in the report.
5. **Measure.** Count the characters of each X post. Count the words of the LinkedIn post. Compare each count with the limits in the table.
6. **Check the facts.** Each fact, number, or version in the social text must also be in `src/content/posts/<slug>.md`. List each difference in the report.
7. **Format.** Run `pnpm exec prettier --write <file>`.
8. **Report** in the format below.

The task is done when the file exists and the report gives a count and a status for each part of the channel.

## Report

```markdown
**File:** docs/social/<slug>/<channel>.md
**Post:** /posts/<slug>

| Part | Count | Limit | Status |
|---|---|---|---|
| Hook / 1/ | n | ... | ok, too long, or empty |

**Structure changes:** <list: how you split the text>

**Suggestions (not applied):** <numbered list: "before" → "after" and the reason. Too long, weak hook, facts not in the post, missing call to action.>

**Empty parts:** <list, or "none">
```

Do not post to a social site. Do not commit, push, or start a branch. Allan does those steps.
