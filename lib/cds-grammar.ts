import type { LanguageRegistration } from "shiki/core";

/**
 * Minimal TextMate grammar for SAP CDS (CAP CDL and ABAP CDS view entities).
 * Shiki has no CDS grammar; this covers keywords, built-in types, annotations,
 * strings, numbers and comments, which is enough for short code samples.
 */
export const cdsGrammar: LanguageRegistration = {
  name: "cds",
  scopeName: "source.cds",
  patterns: [
    { include: "#comments" },
    { include: "#strings" },
    { include: "#annotations" },
    { include: "#keywords" },
    { include: "#types" },
    { include: "#numbers" },
  ],
  repository: {
    comments: {
      patterns: [
        { name: "comment.line.double-slash.cds", match: "//.*$" },
        { name: "comment.block.cds", begin: "/\\*", end: "\\*/" },
      ],
    },
    strings: {
      patterns: [{ name: "string.quoted.single.cds", begin: "'", end: "'" }],
    },
    annotations: {
      patterns: [{ name: "entity.name.function.decorator.cds", match: "@[A-Za-z_][\\w.]*" }],
    },
    keywords: {
      patterns: [
        {
          name: "keyword.control.cds",
          match:
            "\\b(namespace|using|from|as|entity|service|aspect|type|key|projection|on|annotate|with|define|root|view|select|association|composition|to|many|one|of|extend|action|function|returns|where|virtual|default|not|null)\\b",
        },
      ],
    },
    types: {
      patterns: [
        {
          name: "support.type.cds",
          match:
            "\\b(String|Integer|Int16|Int32|Int64|Decimal|Double|Boolean|Date|Time|DateTime|Timestamp|UUID|LargeString|Binary|cuid|managed)\\b",
        },
      ],
    },
    numbers: {
      patterns: [{ name: "constant.numeric.cds", match: "\\b\\d+(\\.\\d+)?\\b" }],
    },
  },
};
