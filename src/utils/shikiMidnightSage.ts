// Muted code theme for the Midnight sage design: sage for keys and
// keywords, light gray for values, muted gray for comments.
export default {
  name: "midnight-sage",
  type: "dark" as const,
  colors: { "editor.background": "#141716", "editor.foreground": "#c8d0cb" },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#6b7570", fontStyle: "italic" },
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
      settings: { foreground: "#7fb08f" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "entity.name.type",
        "entity.name.class",
      ],
      settings: { foreground: "#a9c9b3" },
    },
    {
      scope: [
        "string",
        "string.unquoted",
        "constant",
        "constant.numeric",
        "constant.language",
      ],
      settings: { foreground: "#c8d0cb" },
    },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator"],
      settings: { foreground: "#87918c" },
    },
    {
      scope: ["variable", "variable.parameter"],
      settings: { foreground: "#e1e6e3" },
    },
  ],
};
