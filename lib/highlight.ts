import { bundledLanguages, createHighlighter, type Highlighter } from "shiki";
import { cdsGrammar } from "./cds-grammar";

const LANGS = ["abap", "bash", "csv", "groovy", "html", "javascript", "json", "markdown", "properties", "python", "typescript", "xml", "yaml"] as const;

let shared: Promise<Highlighter> | null = null;

/** Colours code on the server, for both themes at once: globals.css shows the right one. */
export async function highlight(code: string, lang: string): Promise<string> {
  shared ??= createHighlighter({ themes: ["github-light-default", "github-dark-default"], langs: [...LANGS.map((l) => bundledLanguages[l]), cdsGrammar] });
  const highlighter = await shared;
  const known = highlighter.getLoadedLanguages().includes(lang);
  return highlighter.codeToHtml(code, { lang: known ? lang : "text", themes: { light: "github-light-default", dark: "github-dark-default" }, defaultColor: false });
}
