---
name: format-instagram
description: Format Allan's Instagram carousel text into docs/social/<slug>/instagram.md for the slide script. Keeps his words.
disable-model-invocation: true
argument-hint: "[slug] <pasted text | path to a file>"
---

# Format an Instagram carousel

This skill is `format-social` for the Instagram channel, with the rules of the slide script. Read `.claude/skills/format-social/SKILL.md` first. Its role (**layout editor**), edit rights, steps, and report apply here. This file adds the Instagram rules and replaces the steps that differ.

The slide format and the design are in `docs/content-workflow.md`, section "Instagram slides". The script `scripts/slides.ts` is the source of truth for the limits (`LIMITS` at the top of the file). If the doc and the script are different, obey the script and tell Allan.

## How the script reads a slide

| Rule | What it means for the file |
|---|---|
| A slide starts at a `### Slide N` heading. | Use `### Slide N (<label>)`. Use Allan's label, for example `(hook)` or `(the problem)`. |
| The script reads only `Title:`, `Text:`, and one code block. | Each slide has a `Title:`. Each other label of Allan (`Sub:`, `Sub-text:`, `Body:`, `CTA:`) goes into `Text:`. |
| A line without a label joins the last field with a space. | A list becomes one paragraph. Write each list item as a sentence that ends with a period. |
| `Visual:` is a note for Allan. The script ignores it. | Put Allan's visual notes here. |
| The fonts have no emoji. An emoji shows as an empty box. | Remove each emoji from `Title:` and `Text:`. Put it in `Visual:`, so Allan keeps it. |
| The script adds the post URL and `// link in bio` to the last slide. | Do not write the post URL on a slide. |
| A word is a group of characters between spaces. | `=` and `+` are words. Count the same way as the script. |

## Map Allan's slide text

Allan writes a large line and a small line for each slide. Map them like this:

1. The large line (often his `Text:`) → `Title:`.
2. The small lines (`Sub:`, `Body:`, `CTA:`, list items) → `Text:`, in his order.
3. If a slide has no large line, use the slide name from his heading as `Title:`. List it under "Structure changes".

## Steps that differ from format-social

- **Step 4 (write).** Use the "Instagram carousel" section of `templates/social.md`. Make one `### Slide N` section for each slide of Allan. Put the caption and the hashtags after the slides.
- **Hashtags.** If Allan did not write hashtags, add 3–5 at the end of the caption.
- **Step 5 (measure).** Count the words of each `Title:` and each `Text:`, the lines and characters of each code block, and the words of the caption. Then run `pnpm slides <slug>`. The script stops at the first slide that is too long. Do the measure again until the script makes all the PNG files.
- **Step 6 (facts).** Check the slides and the caption.

The task is done when `pnpm slides <slug>` makes all the slides without an error, and the report has a row for each slide and for the caption.

## Report rows

Use the report of `format-social`, with these rows:

| Part | Count | Limit | Status |
|---|---|---|---|
| Slides | n | 5–8 | |
| Slide N Title | n words | 10 | |
| Slide N Text | n words | 30 | |
| Slide N code | n lines, longest n characters | 12 lines, 40 characters | |
| Caption | n words | 150–200 | |
| Hashtags | n | 3–5 | |

Add a line for the result of `pnpm slides <slug>`: the number of PNG files, or the error.
