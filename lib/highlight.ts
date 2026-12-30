import { bundledLanguages, createCssVariablesTheme, createHighlighter, type Highlighter } from "shiki";
import { cdsGrammar } from "./cds-grammar";

const LANGS = ["abap", "bash", "csv", "groovy", "html", "javascript", "json", "markdown", "properties", "python", "typescript", "xml", "yaml"] as const;

/** Colours are the --code-* tokens in globals.css, so code follows the theme and matches the editor. */
const theme = createCssVariablesTheme({ name: "site", variablePrefix: "--shiki-", fontStyle: false });

let shared: Promise<Highlighter> | null = null;

/** Colours code on the server. */
export async function highlight(code: string, lang: string): Promise<string> {
  shared ??= createHighlighter({ themes: [theme], langs: [...LANGS.map((l) => bundledLanguages[l]), cdsGrammar] });
  const highlighter = await shared;
  const known = highlighter.getLoadedLanguages().includes(lang);
  return highlighter.codeToHtml(code, { lang: known ? lang : "text", theme: "site", tabindex: false });
}
