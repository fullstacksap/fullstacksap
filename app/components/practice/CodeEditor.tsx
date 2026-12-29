"use client";

import { useEffect, useRef } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView, drawSelection, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers, placeholder } from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { HighlightStyle, bracketMatching, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { lintGutter, setDiagnostics } from "@codemirror/lint";
import { tags as t } from "@lezer/highlight";
import type { Problem } from "@/engine/abap";
import { abapLanguage } from "./abap-language";

const colours = HighlightStyle.define([
  { tag: t.keyword, color: "var(--code-keyword)" },
  { tag: [t.string, t.special(t.string)], color: "var(--code-string)" },
  { tag: t.comment, color: "var(--dim)", fontStyle: "italic" },
  { tag: t.number, color: "var(--code-number)" },
  { tag: t.atom, color: "var(--code-number)" },
  { tag: t.typeName, color: "var(--code-type)" },
  { tag: t.propertyName, color: "var(--foreground)" },
]);

const theme = EditorView.theme({
  "&": { height: "100%", fontSize: "13.5px", backgroundColor: "transparent", color: "var(--prose)" },
  ".cm-scroller": { fontFamily: "var(--font-mono)", lineHeight: "1.65", overflow: "auto" },
  ".cm-content": { padding: "12px 0", caretColor: "var(--foreground)" },
  ".cm-gutters": { backgroundColor: "transparent", border: "none", color: "var(--dim)" },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 10px 0 14px", minWidth: "2.6rem" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "var(--hover)" },
  "&.cm-focused": { outline: "none" },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground": { backgroundColor: "color-mix(in srgb, var(--primary) 32%, transparent)" },
  ".cm-cursor": { borderLeftColor: "var(--foreground)" },
  ".cm-tooltip": { backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--foreground)", fontSize: "13px" },
  ".cm-diagnostic": { padding: "6px 10px", borderLeft: "3px solid var(--destructive)" },
  ".cm-lintRange-error": { backgroundImage: "none", textDecoration: "underline wavy var(--destructive)", textUnderlineOffset: "3px" },
  ".cm-placeholder": { color: "var(--dim)" },
});

type Props = {
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
  problems?: Problem[];
  label: string;
  /** Off for OData and XPath, which are one-liners. */
  abap?: boolean;
  hint?: string;
};

export default function CodeEditor({ value, onChange, onRun, problems = [], label, abap = true, hint }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const handlers = useRef({ onChange, onRun });
  useEffect(() => {
    handlers.current = { onChange, onRun };
  });

  useEffect(() => {
    const editor = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          keymap.of([{ key: "Mod-Enter", run: () => (handlers.current.onRun(), true) }, indentWithTab, ...defaultKeymap, ...historyKeymap]),
          history(),
          drawSelection(),
          bracketMatching(),
          indentUnit.of("  "),
          ...(abap ? [lineNumbers(), highlightActiveLineGutter(), highlightActiveLine(), abapLanguage, syntaxHighlighting(colours), lintGutter()] : [EditorView.lineWrapping]),
          ...(hint ? [placeholder(hint)] : []),
          theme,
          EditorView.contentAttributes.of({ "aria-label": label, autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) handlers.current.onChange(u.state.doc.toString());
          }),
        ],
      }),
    });
    view.current = editor;
    return () => editor.destroy();
    // The editor owns its text. Changes from outside come through the next effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abap, label]);

  useEffect(() => {
    const v = view.current;
    if (v && v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [value]);

  useEffect(() => {
    const v = view.current;
    if (!v) return;
    const doc = v.state.doc;
    const at = (line: number, column: number) => {
      const l = doc.line(Math.min(Math.max(line, 1), doc.lines));
      return Math.min(l.from + Math.max(column - 1, 0), l.to);
    };
    v.dispatch(
      setDiagnostics(
        v.state,
        problems.map((p) => {
          const from = at(p.line, p.column);
          const to = Math.max(at(p.endLine, p.endColumn), from);
          return { from, to: to === from ? Math.min(from + 1, doc.length) : to, severity: "error" as const, message: p.message };
        })
      )
    );
  }, [problems]);

  return <div ref={host} className="h-full min-h-0" />;
}
