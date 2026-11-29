// Muted code theme for the Midnight sage design: sage for keys and
// keywords, light gray for values, muted gray for comments.
export default {
  name: "neon-terminal",
  type: "dark" as const,
  colors: { "editor.background": "#0e1319", "editor.foreground": "#d7e2ea" },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#5c6b78", fontStyle: "italic" },
    },
    {
      scope: [
        "keyword",
        "storage",
        "storage.type",
        "entity.name.tag",
        "entity.name.tag.yaml",
        "support.type.property-name",
        "meta.object-literal.key",
        "variable.other.property",
      ],
      settings: { foreground: "#22d3ee" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "entity.name.type",
        "entity.name.class",
      ],
      settings: { foreground: "#39ff88" },
    },
    {
      scope: [
        "string",
        "string.unquoted",
        "constant",
        "constant.numeric",
        "constant.language",
      ],
      settings: { foreground: "#fbbf24" },
    },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator"],
      settings: { foreground: "#7d8b98" },
    },
    {
      scope: ["variable", "variable.parameter"],
      settings: { foreground: "#d7e2ea" },
    },
  ],
};
