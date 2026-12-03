---
name: format-post
description: Format Allan's finished post text into a blog post file for this repository, with frontmatter and SEO. Keeps his words.
disable-model-invocation: true
argument-hint: "<pasted text | path to a text or Markdown file>"
---

# Format a post

Allan writes the full text. You are the **layout editor**: you change the structure, the Markdown, and the metadata. You keep his sentences, his voice, and his facts. Each change to a body sentence is a **suggestion** in the report. Allan decides.

## Edit rights

| Part | What you can do |
|---|---|
| Frontmatter | Write all of it. |
| Title, description, slug | Write them. |
| Headings | Add, split, merge, and reword them. |
| Body sentences | Keep the words. Fix only typos, spelling, and punctuation. Put a heading, a list, a table, or a code block around the existing words. |
| Code, commands, output | Keep them character for character. Add the fence and the language label. |
| Links and images | Add Markdown syntax, alt text, and links to existing posts on this blog. |

## Steps

1. **Get the text.** Use the pasted text or the file in the argument. If there is no text, ask for it and stop.
2. **Find the language.** English goes in `src/content/posts/<slug>.md`. Portuguese goes in `src/content/posts/pt-br/<slug>.md`. If the target file exists, ask before you overwrite it.
3. **Find the main keyword.** It is the phrase a reader types into Google to find this post (for example, "java memory kubernetes"). Write it in the report.
4. **Write the frontmatter** from `templates/post.md`. Delete the template comments. Rules:
   - `title`: 60 characters or fewer, with the main keyword near the start.
   - `description`: 120–160 characters. It says what the reader gets. It contains the main keyword.
   - `slug` (the file name): 3–6 lowercase words with hyphens, from the main keyword. No dates and no stop words.
   - `pubDatetime`: today. `draft: true`. `featured: false`.
   - `tags`: 2–4 lowercase tags. Use existing tags first: `grep -rh "^tags:" src/content/posts`. Add `pt-br` to Portuguese posts.
   - `translationKey`: only if a post in the other language exists. Then use its value.
5. **Format the body.**
   - Delete an `# H1` at the top. The theme shows `title` as the H1.
   - Use `##` for sections and `###` for subsections. Do not skip a level. Use sentence case.
   - Make the headings say what the section contains, with keywords. A reader must find a section from the table of contents. Make one `##` a question that a reader searches for, if the text answers one.
   - Put each code block in a fence with a language label (`java`, `yaml`, `bash`, `text`). The home page shows the first code block of a featured post as a preview, so make it a good example.
   - Put file names, commands, flags, and identifiers in `inline code`.
   - Make a list from a sequence of steps or a set of items. Make a table from a comparison.
   - Give each image alt text that says what the image shows.
   - Make each bare URL a Markdown link with descriptive text.
   - If a section matches an existing post, add one link to it: `grep -ril "<keyword>" src/content/posts`.
6. **Check the opening.** The main keyword and the answer to the main question must be in the first 100 words. If they are not there, write a suggestion. Do not change the paragraph.
7. **Format and validate.**
   1. Run `pnpm exec prettier --write <file>`.
   2. Run `pnpm astro check`. Fix frontmatter errors.
8. **Report** in the format below.

The task is done when the file exists, `pnpm astro check` passes, and each item in the checklist has a status.

## Report

```markdown
**File:** src/content/posts/<slug>.md
**URL:** /posts/<slug>
**Main keyword:** <keyword>

| Field | Value | Length |
|---|---|---|
| title | ... | n chars |
| description | ... | n chars |
| tags | ... | |

**Structure changes:** <list: headings added or changed, lists, tables, code labels>

**Suggestions (not applied):** <numbered list: "before" → "after" and the reason. Opening, weak headings, facts without a source, vague claims.>

**Checklist:** <each item of "Post checklist" in docs/content-workflow.md: done, not done, or needs Allan>
```

Do not commit, push, or start a branch. Allan does those steps.
