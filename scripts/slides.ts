// Makes the Instagram carousel slides (1080x1350 PNG) from
// docs/social/<slug>/instagram.md, in the Neon terminal design.
//
// Usage:
//   pnpm slides <slug>
//   pnpm slides <path/to/instagram.md>
//
// The slide format and the limits are in docs/content-workflow.md,
// section "Instagram slides".

import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";
import { bundledLanguages, createHighlighter } from "shiki";
import type { BundledLanguage } from "shiki";
import neonTheme from "../src/utils/shikiMidnightSage.ts";

const SITE = "blog.allanweber.dev";
const WIDTH = 1080;
const HEIGHT = 1350;

const LIMITS = {
  minSlides: 5,
  maxSlides: 8,
  titleWords: 10,
  textWords: 30,
  codeLines: 12,
  codeLineChars: 40,
};

const COLORS = {
  background: "#07090d",
  card: "#0e1319",
  foreground: "#d7e2ea",
  muted: "#7d8b98",
  border: "#1b2530",
  accent: "#39ff88",
  accent2: "#22d3ee",
};

type Code = { lang: string; lines: string[] };
type Slide = { number: number; title: string; text: string; code?: Code };
type Node = {
  type: string;
  key?: null;
  props: { style?: Record<string, unknown>; children?: unknown };
};

const fail = (message: string): never => {
  process.stderr.write(`slides: ${message}\n`);
  process.exit(1);
};

const countWords = (s: string) => s.split(/\s+/).filter(Boolean).length;

// ---------- Input ----------

function resolveInput(arg: string | undefined) {
  if (!arg) fail("give a slug or a path to instagram.md.");
  const file = arg!.endsWith(".md")
    ? path.resolve(arg!)
    : path.resolve("docs/social", arg!, "instagram.md");
  if (!existsSync(file)) fail(`the file ${file} does not exist.`);
  return file;
}

function readPostPath(markdown: string, file: string) {
  const match = markdown.match(/^post:\s*["']?([^"'\n]+)["']?\s*$/m);
  if (match) return match[1].trim();
  return `/posts/${path.basename(path.dirname(file))}`;
}

function parseSlides(markdown: string): Slide[] {
  const lines = markdown.split("\n");
  const slides: Slide[] = [];
  let current: (Slide & { field?: "title" | "text" | "visual" }) | null = null;
  let fence: Code | null = null;

  for (const line of lines) {
    if (fence) {
      if (/^\s*```\s*$/.test(line)) {
        current!.code = fence;
        fence = null;
      } else {
        fence.lines.push(line);
      }
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const slide = heading[2].match(/^Slide\s+(\d+)/i);
      if (heading[1] === "###" && slide) {
        current = { number: Number(slide[1]), title: "", text: "" };
        slides.push(current);
      } else {
        current = null;
      }
      continue;
    }
    if (!current) continue;

    const open = line.match(/^\s*```\s*(\S*)\s*$/);
    if (open) {
      fence = { lang: open[1], lines: [] };
      continue;
    }

    const label = line.match(/^\s*\**(Title|Text|Visual):\**\s*(.*)$/i);
    if (label) {
      current.field = label[1].toLowerCase() as "title" | "text" | "visual";
      if (current.field !== "visual") current[current.field] = label[2].trim();
      continue;
    }

    // A line without a label continues the last field.
    if (line.trim() && current.field && current.field !== "visual") {
      const field = current.field;
      current[field] = `${current[field]} ${line.trim()}`.trim();
    }
  }

  if (fence) fail("a code block has no closing ```.");
  return slides.map(({ number, title, text, code }) => ({
    number,
    title,
    text,
    code,
  }));
}

function validate(slides: Slide[]) {
  const errors: string[] = [];
  const n = slides.length;
  if (n < LIMITS.minSlides || n > LIMITS.maxSlides) {
    errors.push(
      `the file has ${n} slides. Use ${LIMITS.minSlides}–${LIMITS.maxSlides}.`
    );
  }
  slides.forEach((s, i) => {
    const id = `slide ${s.number}`;
    if (s.number !== i + 1) {
      errors.push(`${id}: the number must be ${i + 1}.`);
    }
    if (!s.title) errors.push(`${id}: the title is empty.`);
    if (countWords(s.title) > LIMITS.titleWords) {
      errors.push(
        `${id}: the title has ${countWords(s.title)} words. The limit is ${LIMITS.titleWords}.`
      );
    }
    if (countWords(s.text) > LIMITS.textWords) {
      errors.push(
        `${id}: the text has ${countWords(s.text)} words. The limit is ${LIMITS.textWords}.`
      );
    }
    if (s.code) {
      if (!s.code.lang) {
        errors.push(`${id}: the code block has no language.`);
      } else if (!(s.code.lang in bundledLanguages)) {
        errors.push(`${id}: the language "${s.code.lang}" is not known.`);
      }
      if (s.code.lines.length > LIMITS.codeLines) {
        errors.push(
          `${id}: the code has ${s.code.lines.length} lines. The limit is ${LIMITS.codeLines}.`
        );
      }
      s.code.lines.forEach((l, j) => {
        if (l.length > LIMITS.codeLineChars) {
          errors.push(
            `${id}: code line ${j + 1} has ${l.length} characters. The limit is ${LIMITS.codeLineChars}.`
          );
        }
      });
    }
  });
  if (errors.length) fail(`\n  - ${errors.join("\n  - ")}`);
}

// ---------- Render ----------

const el = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown
): Node => ({ type, key: null, props: { style, children } });

async function renderCode(code: Code) {
  const lang = code.lang as BundledLanguage;
  const highlighter = await createHighlighter({
    themes: [neonTheme],
    langs: [lang],
  });
  const { tokens } = highlighter.codeToTokens(code.lines.join("\n"), {
    lang,
    theme: neonTheme.name,
  });
  highlighter.dispose();

  const rows = tokens.map(line =>
    el(
      "div",
      { display: "flex", minHeight: 46, whiteSpace: "pre" },
      line.map(t =>
        el(
          "span",
          {
            color: t.color ?? COLORS.foreground,
            fontStyle: t.fontStyle === 1 ? "italic" : "normal",
          },
          t.content
        )
      )
    )
  );

  return el(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      marginTop: 56,
      padding: "40px 44px",
      background: COLORS.card,
      border: `2px solid ${COLORS.border}`,
      borderRadius: 16,
      fontFamily: "Google Sans Code",
      fontSize: 32,
      color: COLORS.foreground,
    },
    rows
  );
}

async function renderSlide(slide: Slide, total: number, postPath: string) {
  const isFirst = slide.number === 1;
  const isLast = slide.number === total;

  const body: Node[] = [
    el(
      "div",
      {
        display: "flex",
        fontSize: isFirst ? 88 : 68,
        fontWeight: 700,
        lineHeight: 1.12,
        color: COLORS.foreground,
      },
      slide.title
    ),
  ];
  if (slide.text) {
    body.push(
      el(
        "div",
        {
          display: "flex",
          marginTop: 40,
          fontSize: 40,
          lineHeight: 1.4,
          color: COLORS.muted,
        },
        slide.text
      )
    );
  }
  if (slide.code) body.push(await renderCode(slide.code));
  if (isLast) {
    body.push(
      el(
        "div",
        {
          display: "flex",
          flexDirection: "column",
          marginTop: 64,
          fontFamily: "Google Sans Code",
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.4,
          color: COLORS.accent,
        },
        [el("span", {}, SITE), el("span", {}, postPath)]
      )
    );
  }

  const header = el(
    "div",
    {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: "Google Sans Code",
    },
    [
      el(
        "div",
        {
          display: "flex",
          alignItems: "center",
          fontSize: 36,
          fontWeight: 700,
          color: COLORS.accent,
        },
        [
          el("span", {}, "allan@weber:~$"),
          el("div", {
            width: 20,
            height: 40,
            marginLeft: 6,
            background: COLORS.accent,
          }),
        ]
      ),
      el(
        "div",
        { display: "flex", fontSize: 30, color: COLORS.muted },
        `${slide.number}/${total}`
      ),
    ]
  );

  const footer = el(
    "div",
    {
      display: "flex",
      justifyContent: "space-between",
      fontFamily: "Google Sans Code",
      fontSize: 28,
      color: COLORS.muted,
    },
    [
      el("span", {}, SITE),
      el(
        "span",
        { color: isLast ? COLORS.muted : COLORS.accent2 },
        isLast ? "// link in bio" : "swipe >"
      ),
    ]
  );

  return el(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      width: WIDTH,
      height: HEIGHT,
      background: COLORS.background,
      fontFamily: "Inter",
      boxSizing: "border-box",
      borderTop: `8px solid ${COLORS.accent2}`,
      padding: "72px 80px",
    },
    [
      header,
      el(
        "div",
        {
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flexGrow: 1,
        },
        body
      ),
      footer,
    ]
  );
}

async function loadFonts() {
  const file = (pkg: string, name: string) =>
    readFile(path.resolve("node_modules/@fontsource", pkg, "files", name));
  const [inter400, inter700, mono400, mono700] = await Promise.all([
    file("inter", "inter-latin-400-normal.woff"),
    file("inter", "inter-latin-700-normal.woff"),
    file("google-sans-code", "google-sans-code-latin-400-normal.woff"),
    file("google-sans-code", "google-sans-code-latin-700-normal.woff"),
  ]);
  return [
    { name: "Inter", data: inter400, weight: 400 as const },
    { name: "Inter", data: inter700, weight: 700 as const },
    { name: "Google Sans Code", data: mono400, weight: 400 as const },
    { name: "Google Sans Code", data: mono700, weight: 700 as const },
  ].map(f => ({ ...f, style: "normal" as const }));
}

// ---------- Main ----------

const file = resolveInput(process.argv[2]);
const markdown = await readFile(file, "utf8");
const slides = parseSlides(markdown);
validate(slides);

const postPath = readPostPath(markdown, file);
const outDir = path.join(path.dirname(file), "instagram");
await mkdir(outDir, { recursive: true });
for (const old of await readdir(outDir)) {
  if (old.endsWith(".png")) await rm(path.join(outDir, old));
}

const fonts = await loadFonts();
for (const slide of slides) {
  const tree = await renderSlide(slide, slides.length, postPath);
  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts,
  });
  const out = path.join(
    outDir,
    `${String(slide.number).padStart(2, "0")}.png`
  );
  await writeFile(out, await sharp(Buffer.from(svg)).png().toBuffer());
  process.stdout.write(`${path.relative(process.cwd(), out)}\n`);
}
