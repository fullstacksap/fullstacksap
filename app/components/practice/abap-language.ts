import { StreamLanguage, type StreamParser } from "@codemirror/language";

/** ABAP for CodeMirror: enough to colour keywords, text, comments, types and fields. */
const KEYWORDS = new Set(
  `abstract add aliases all and any append appending as ascending assign assigned assigning at authority-check avg base begin between binary bound break-point by call case cast catch changing check class class-data class-methods class-events clear cleanup co collect commit comparing components concatenate cond condense constants constructor continue controls conv convert corresponding count cp create cs data data(a) date default define definition delete deferred descending describe distinct div do duplicates duration each else elseif empty end end-of-definition end-of-selection endat endcase endclass enddo endform endfunction endif endinterface endloop endmethod endmodule endon endselect endtry endwhile entries eq events exact exception exceptions exists exit export exporting extract fetch field field-symbol field-symbols fields filter final find first for form format friends from function ge generate get global group gt handler hashed having header if implementation import importing in include index inheriting init initial inner input insert instance instances interface interfaces into is join key last le leave left length let like line lines load local loop lower lt message method methods mod modify module move move-corresponding namespace ne new next no no-gaps not null number object obligatory occurrences occurs of off on open optional or order others otherwise outer output overlap parameter parameters perform position preferred private program protected public raise raising ranges read read-only receiving redefinition reduce ref reference refresh regex reject replace report request required reserve respecting result resumable resume return returning right rollback rows section segment select select-options selection-screen separated set shift single sort sorted source space split standard start-of-selection static step structure subkey submit subtract sum supplied supply suppress switch syntax-check syntax-trace table tables target text then throw times title-lines to transfer translate transporting trailing trim try type type-pool type-pools types ty unassign union unique unit until up update upper using value values via wait when where while with without work write xsdbool xor zone`.split(/\s+/)
);
const BUILTINS = new Set("strlen lines substring condense concat_lines_of nmax nmin abs ceil floor to_upper to_lower replace reverse contains find count line_exists line_index abap_true abap_false abap_bool sy-subrc sy-tabix sy-index sy-datum sy-uzeit string xstring me super".split(" "));

type State = { template: number; hole: boolean };

const abap: StreamParser<State> = {
  name: "abap",
  startState: () => ({ template: 0, hole: false }),
  token(stream, state) {
    if (state.template && !state.hole) {
      if (stream.eat("|")) {
        state.template = 0;
        return "string";
      }
      if (stream.eat("{")) {
        state.hole = true;
        return "brace";
      }
      while (!stream.eol()) {
        const c = stream.peek();
        if (c === "|" || c === "{") break;
        stream.next();
        if (c === "\\") stream.next();
      }
      return "string";
    }
    if (stream.sol() && stream.peek() === "*") {
      stream.skipToEnd();
      return "comment";
    }
    if (stream.eatSpace()) return null;
    const c = stream.next()!;
    if (c === '"') {
      stream.skipToEnd();
      return "comment";
    }
    if (c === "'" || c === "`") {
      while (!stream.eol()) if (stream.next() === c && !stream.eat(c)) break;
      return "string";
    }
    if (c === "|") {
      state.template = 1;
      return "string";
    }
    if (state.hole && c === "}") {
      state.hole = false;
      return "brace";
    }
    if (/\d/.test(c)) {
      stream.eatWhile(/\d/);
      return "number";
    }
    if (c === "<" && stream.match(/^[a-z_]\w*>/i)) return "variableName.special";
    if (/[a-z_@/]/i.test(c)) {
      stream.eatWhile(/[\w/]/);
      let word = stream.current().toLowerCase();
      // Words like CLASS-METHODS or START-OF-SELECTION, but not struct-field.
      const more = stream.match(/^-[a-z][\w-]*/i, false);
      if (Array.isArray(more) && (KEYWORDS.has(word + more[0].toLowerCase()) || BUILTINS.has(word + more[0].toLowerCase()))) {
        stream.match(more[0]);
        word += more[0].toLowerCase();
      }
      if (stream.string[stream.start - 1] === "-" || stream.string[stream.start - 1] === "~") return "propertyName";
      if (BUILTINS.has(word)) return "atom";
      if (KEYWORDS.has(word.replace(/^@/, ""))) return "keyword";
      if (/^(z|y)?(cl|cx|if|lcl|lif)_/.test(word)) return "typeName";
      if (/^@/.test(word)) return "variableName";
      return "variableName";
    }
    return /[=<>+*/&?-]/.test(c) ? "operator" : "punctuation";
  },
  languageData: { commentTokens: { line: '"' }, closeBrackets: { brackets: ["(", "[", "'", "`", "|", "{"] } },
};

export const abapLanguage = StreamLanguage.define(abap);
