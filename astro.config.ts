import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeTableWrapper } from "./src/utils/rehypeTableWrapper";
import {
  inlineTocDeprecation,
  rehypeInlineToc,
} from "./src/utils/rehypeInlineToc";
import config from "./astro-paper.config";
import midnightSage from "./src/utils/shikiMidnightSage";

export default defineConfig({
  site: config.site.url,
  integrations: [
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !/\/archives\/?$/.test(page),
    }),
    inlineTocDeprecation(),
  ],
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Deprecated: the theme no longer uses remark-toc or remark-collapse. They
    // stay in package.json so a customised config importing them still builds,
    // and are removed in v8.
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeInlineToc,
        rehypeCallouts,
        rehypeTableWrapper,
      ],
    }),
    shikiConfig: {
      themes: { light: midnightSage, dark: midnightSage },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // Fonts come from the @fontsource npm package, so the build does not
  // download anything from Google Fonts. The .woff files are for the
  // share image generator (Satori cannot read .woff2).
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.local(),
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: [
              "./node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2",
              "./node_modules/@fontsource/inter/files/inter-latin-400-normal.woff",
            ],
          },
          {
            weight: 500,
            style: "normal",
            src: [
              "./node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2",
              "./node_modules/@fontsource/inter/files/inter-latin-500-normal.woff",
            ],
          },
          {
            weight: 600,
            style: "normal",
            src: [
              "./node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2",
              "./node_modules/@fontsource/inter/files/inter-latin-600-normal.woff",
            ],
          },
          {
            weight: 700,
            style: "normal",
            src: [
              "./node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2",
              "./node_modules/@fontsource/inter/files/inter-latin-700-normal.woff",
            ],
          },
        ],
      },
    },
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      provider: fontProviders.local(),
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            weight: 300,
            style: "normal",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-300-normal.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-300-normal.woff",
            ],
          },
          {
            weight: 300,
            style: "italic",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-300-italic.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-300-italic.woff",
            ],
          },
          {
            weight: 400,
            style: "normal",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-400-normal.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-400-normal.woff",
            ],
          },
          {
            weight: 400,
            style: "italic",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-400-italic.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-400-italic.woff",
            ],
          },
          {
            weight: 500,
            style: "normal",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-500-normal.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-500-normal.woff",
            ],
          },
          {
            weight: 500,
            style: "italic",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-500-italic.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-500-italic.woff",
            ],
          },
          {
            weight: 600,
            style: "normal",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-600-normal.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-600-normal.woff",
            ],
          },
          {
            weight: 600,
            style: "italic",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-600-italic.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-600-italic.woff",
            ],
          },
          {
            weight: 700,
            style: "normal",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-700-normal.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-700-normal.woff",
            ],
          },
          {
            weight: 700,
            style: "italic",
            src: [
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-700-italic.woff2",
              "./node_modules/@fontsource/google-sans-code/files/google-sans-code-latin-700-italic.woff",
            ],
          },
        ],
      },
    },
  ],
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      // Umami analytics (self-hosted on Dokploy)
      PUBLIC_UMAMI_SRC: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      // Buttondown newsletter
      PUBLIC_BUTTONDOWN_USERNAME: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      // Giscus comments (values from https://giscus.app)
      PUBLIC_GISCUS_REPO: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_GISCUS_REPO_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_GISCUS_CATEGORY: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_GISCUS_CATEGORY_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
