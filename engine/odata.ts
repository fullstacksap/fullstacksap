/**
 * A small OData V4 reader over HomeCrew's practice data: $filter, $select,
 * $orderby, $top, $skip, $count, $expand, keys, navigation and any()/all().
 * Enough to practise queries, not a server.
 */
import { TABLES } from "./tables";

type Value = string | number | boolean | null | Row | Row[];
export type Row = { [k: string]: Value };
export type Data = { Jobs: Row[]; Technicians: Row[]; Parts: Row[] };

const camel = (s: string) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase()).replace(/Id$/, "ID");
const table = (name: string): Row[] => {
  const t = TABLES.find((x) => x.name === name)!;
  return t.rows.map((r) => Object.fromEntries(t.columns.map((c, i) => [camel(c.name), c.type === "D" ? String(r[i]).replace(/(\d{4})(\d\d)(\d\d)/, "$1-$2-$3") : r[i] === "" ? null : r[i]])));
};

export const PRACTICE_DATA: Data = { Jobs: table("zhc_job"), Technicians: table("zhc_tech"), Parts: table("zhc_part") };

/** Other rows with the same shape: a query that only fits the visible data fails here. */
export const OTHER_DATA: Data = {
  Jobs: [
    { jobID: "000101", trade: "AIRCON", plant: "HCKL", techID: null, hours: 5, status: "NEW", dueDate: "2027-01-06" },
    { jobID: "000102", trade: "PLUMBING", plant: "HCSG", techID: "T03", hours: 1, status: "ASSIGNED", dueDate: "2027-01-04" },
    { jobID: "000103", trade: "CLEANING", plant: "HCKL", techID: "T04", hours: 9, status: "IN_PROGRESS", dueDate: "2027-01-05" },
    { jobID: "000104", trade: "PLUMBING", plant: "HCPG", techID: "T01", hours: 3, status: "DONE", dueDate: "2027-01-02" },
    { jobID: "000105", trade: "AIRCON", plant: "HCJB", techID: "T02", hours: 4, status: "DONE", dueDate: "2027-01-09" },
    { jobID: "000106", trade: "CLEANING", plant: "HCPG", techID: null, hours: 2, status: "NEW", dueDate: "2027-01-03" },
  ],
  Technicians: PRACTICE_DATA.Technicians,
  Parts: [
    { jobID: "000102", item: "001", part: "VALVE", quantity: 2, price: 38 },
    { jobID: "000104", item: "001", part: "PIPE-22MM", quantity: 1, price: 19 },
    { jobID: "000105", item: "001", part: "FILTER", quantity: 1, price: 45 },
    { jobID: "000105", item: "002", part: "TAPE", quantity: 3, price: 4 },
  ],
};

const FIELDS: Record<keyof Data, string[]> = {
  Jobs: Object.keys(PRACTICE_DATA.Jobs[0]),
  Technicians: Object.keys(PRACTICE_DATA.Technicians[0]),
  Parts: Object.keys(PRACTICE_DATA.Parts[0]),
};
const KEYS: Record<keyof Data, string[]> = { Jobs: ["jobID"], Technicians: ["techID"], Parts: ["jobID", "item"] };
const LINKS: Record<keyof Data, Record<string, { set: keyof Data; many: boolean; on: string }>> = {
  Jobs: { technician: { set: "Technicians", many: false, on: "techID" }, parts: { set: "Parts", many: true, on: "jobID" } },
  Technicians: { jobs: { set: "Jobs", many: true, on: "techID" } },
  Parts: { job: { set: "Jobs", many: false, on: "jobID" } },
};
const follow = (data: Data, set: keyof Data, row: Row, link: string): Value => {
  const l = LINKS[set][link];
  const hits = row[l.on] === null ? [] : data[l.set].filter((r) => r[l.on] === row[l.on]);
  return l.many ? hits : (hits[0] ?? null);
};

export class ODataError extends Error {}
const fail = (m: string): never => {
  throw new ODataError(m);
};

/* ---------- $filter ---------- */

type Token = { t: "str" | "num" | "word" | "sym" | "date"; v: string };
function tokens(s: string): Token[] {
  const out: Token[] = [];
  const re = /\s+|'((?:[^']|'')*)'|(\d{4}-\d\d-\d\d)|(-?\d+(?:\.\d+)?)|([A-Za-z_$][\w$]*)|([(),/:])/y;
  let at = 0;
  while (at < s.length) {
    re.lastIndex = at;
    const m = re.exec(s);
    if (!m) fail(s[at] === '"' ? "Text goes in single quotes: 'NEW', not \"NEW\"." : /[=<>!]/.test(s[at]) ? `OData has no "${s[at]}". Use eq, ne, gt, ge, lt or le.` : `I can't read "${s.slice(at, at + 12)}".`);
    at = re.lastIndex;
    if (m![1] !== undefined) out.push({ t: "str", v: m![1].replaceAll("''", "'") });
    else if (m![2]) out.push({ t: "date", v: m![2] });
    else if (m![3]) out.push({ t: "num", v: m![3] });
    else if (m![4]) out.push({ t: "word", v: m![4] });
    else if (m![5]) out.push({ t: "sym", v: m![5] });
  }
  return out;
}

type Scope = { data: Data; vars: Record<string, { set: keyof Data; row: Row }>; set: keyof Data; row: Row };
type Expr = (s: Scope) => Value;

const COMPARE: Record<string, (a: Value, b: Value) => boolean> = {
  eq: (a, b) => a === b,
  ne: (a, b) => a !== b,
  gt: (a, b) => a !== null && b !== null && a > b,
  ge: (a, b) => a !== null && b !== null && a >= b,
  lt: (a, b) => a !== null && b !== null && a < b,
  le: (a, b) => a !== null && b !== null && a <= b,
};
const text = (v: Value) => (v === null ? "" : String(v));
const FUNCTIONS: Record<string, (...a: Value[]) => Value> = {
  contains: (a, b) => text(a).includes(text(b)),
  startswith: (a, b) => text(a).startsWith(text(b)),
  endswith: (a, b) => text(a).endsWith(text(b)),
  tolower: (a) => text(a).toLowerCase(),
  toupper: (a) => text(a).toUpperCase(),
  length: (a) => text(a).length,
  year: (a) => Number(text(a).slice(0, 4)),
  month: (a) => Number(text(a).slice(5, 7)),
  day: (a) => Number(text(a).slice(8, 10)),
};

function parseFilter(source: string, set: keyof Data): Expr {
  const list = tokens(source);
  let i = 0;
  const peek = () => list[i];
  const isSym = (v: string) => peek()?.t === "sym" && peek().v === v;
  const isWord = (v: string) => peek()?.t === "word" && peek().v === v;
  const need = (v: string) => (isSym(v) ? i++ : fail(`Something is missing: I expected "${v}"${peek() ? ` before "${peek().v}"` : " at the end"}.`));

  const or = (vars: Record<string, keyof Data>): Expr => {
    let left = and(vars);
    while (isWord("or")) {
      i++;
      const a = left, b = and(vars);
      left = (s) => Boolean(a(s)) || Boolean(b(s));
    }
    return left;
  };
  const and = (vars: Record<string, keyof Data>): Expr => {
    let left = not(vars);
    while (isWord("and")) {
      i++;
      const a = left, b = not(vars);
      left = (s) => Boolean(a(s)) && Boolean(b(s));
    }
    return left;
  };
  const not = (vars: Record<string, keyof Data>): Expr => {
    if (isWord("not")) {
      i++;
      const a = not(vars);
      return (s) => !a(s);
    }
    return comparison(vars);
  };
  const comparison = (vars: Record<string, keyof Data>): Expr => {
    const a = operand(vars);
    if (peek()?.t === "word" && peek().v in COMPARE) {
      const op = COMPARE[list[i++].v];
      const b = operand(vars);
      return (s) => op(a(s), b(s));
    }
    if (isWord("in")) {
      i++;
      need("(");
      const values = [operand(vars)];
      while (isSym(",")) {
        i++;
        values.push(operand(vars));
      }
      need(")");
      return (s) => values.some((v) => v(s) === a(s));
    }
    return a;
  };
  const operand = (vars: Record<string, keyof Data>): Expr => {
    const tok = list[i++] ?? fail("The filter stops too early.");
    if (tok.t === "sym" && tok.v === "(") {
      const e = or(vars);
      need(")");
      return e;
    }
    if (tok.t === "str" || tok.t === "date") return () => tok.v;
    if (tok.t === "num") return () => Number(tok.v);
    if (tok.t !== "word") fail(`I didn't expect "${tok.v}" here.`);
    if (tok.v === "null") return () => null;
    if (tok.v === "true" || tok.v === "false") return () => tok.v === "true";
    if (isSym("(")) {
      const fn = FUNCTIONS[tok.v] ?? fail(`I don't know the function ${tok.v}().`);
      i++;
      const args = [or(vars)];
      while (isSym(",")) {
        i++;
        args.push(or(vars));
      }
      need(")");
      return (s) => fn(...args.map((a) => a(s)));
    }
    return path(tok.v, vars);
  };
  const path = (first: string, vars: Record<string, keyof Data>): Expr => {
    let here: keyof Data = set;
    let get: (s: Scope) => Value = (s) => s.row;
    let name = first;
    if (first in vars) {
      here = vars[first];
      get = (s) => s.vars[first].row;
      need("/");
      name = (list[i++] ?? fail(`What comes after "${first}/"?`)).v;
    }
    for (;;) {
      const link = LINKS[here][name];
      if (!link) {
        const field = name;
        if (!FIELDS[here].includes(field)) fail(`${here} has no property "${field}". It has: ${FIELDS[here].join(", ")}.`);
        const from = get;
        return (s) => ((from(s) as Row | null)?.[field] as Value) ?? null;
      }
      const from = get, at = here, by = name;
      get = (s) => {
        const row = from(s) as Row | null;
        return row ? follow(s.data, at, row, by) : null;
      };
      here = link.set;
      need("/");
      const next = list[i++] ?? fail(`What comes after "${by}/"?`);
      if (link.many) {
        if (next.v !== "any" && next.v !== "all") fail(`"${by}" is a list. Use ${by}/any(x:x/…) or ${by}/all(x:x/…).`);
        need("(");
        const v = list[i++].v;
        need(":");
        const inner = or({ ...vars, [v]: here });
        need(")");
        const rows = get, inSet = here;
        return (s) => {
          const all = (rows(s) as Row[]) ?? [];
          const hit = (row: Row) => Boolean(inner({ ...s, vars: { ...s.vars, [v]: { set: inSet, row } } }));
          return next.v === "any" ? all.some(hit) : all.every(hit);
        };
      }
      name = next.v;
    }
  };

  const e = or({});
  if (i < list.length) fail(`I didn't expect "${list[i].v}" here. Is an "and" or "or" missing?`);
  return e;
}

/* ---------- the rest of the query ---------- */

function splitTop(s: string, by: string): string[] {
  const out: string[] = [];
  let depth = 0, quoted = false, part = "";
  for (const c of s) {
    if (c === "'") quoted = !quoted;
    if (!quoted && c === "(") depth++;
    if (!quoted && c === ")") depth--;
    if (c === by && !depth && !quoted) {
      out.push(part);
      part = "";
    } else part += c;
  }
  return [...out, part].map((x) => x.trim()).filter(Boolean);
}

const KNOWN = ["$filter", "$select", "$orderby", "$top", "$skip", "$count", "$expand"];

function apply(data: Data, set: keyof Data, rows: Row[], options: string[]): { rows: Row[]; count?: number } {
  const o: Record<string, string> = {};
  for (const part of options) {
    const eq = part.indexOf("=");
    const key = part.slice(0, eq < 0 ? undefined : eq).trim();
    if (!KNOWN.includes(key)) fail(KNOWN.includes(`$${key}`) ? `Options start with a dollar sign: $${key}.` : `I don't know the option "${key}".`);
    o[key] = part.slice(eq + 1).trim();
  }
  if (o.$filter !== undefined) {
    const f = parseFilter(o.$filter, set);
    rows = rows.filter((row) => Boolean(f({ data, set, row, vars: {} })));
  }
  const count = o.$count === "true" ? rows.length : undefined;
  if (o.$orderby !== undefined) {
    const keys = splitTop(o.$orderby, ",").map((k) => {
      const [expr, dir = "asc"] = k.split(/\s+(?=asc$|desc$)/);
      return { get: parseFilter(expr, set), sign: dir === "desc" ? -1 : 1 };
    });
    rows = [...rows].sort((a, b) => {
      for (const { get, sign } of keys) {
        const x = get({ data, set, row: a, vars: {} }), y = get({ data, set, row: b, vars: {} });
        if (x === y) continue;
        if (x === null) return -sign;
        if (y === null) return sign;
        return (x < y ? -1 : 1) * sign;
      }
      return 0;
    });
  }
  const whole = (k: string) => (/^\d+$/.test(o[k]) ? Number(o[k]) : fail(`${k} needs a whole number.`));
  if (o.$skip !== undefined) rows = rows.slice(whole("$skip"));
  if (o.$top !== undefined) rows = rows.slice(0, whole("$top"));

  const expands = o.$expand === undefined ? [] : splitTop(o.$expand, ",").map((e) => {
    const m = /^(\w+)(?:\((.*)\))?$/.exec(e) ?? fail(`I can't read $expand=${e}.`);
    const link = LINKS[set][m![1]] ?? fail(`${set} has no navigation "${m![1]}". It has: ${Object.keys(LINKS[set]).join(", ")}.`);
    return { name: m![1], link, options: m![2] ? splitTop(m![2], ";") : [] };
  });
  const select = o.$select === undefined ? null : splitTop(o.$select, ",");
  select?.forEach((f) => FIELDS[set].includes(f) || fail(`${set} has no property "${f}". It has: ${FIELDS[set].join(", ")}.`));

  return {
    count,
    rows: rows.map((row) => {
      const shown: Row = Object.fromEntries((select ?? FIELDS[set]).map((f) => [f, row[f]]));
      for (const e of expands) {
        const target = follow(data, set, row, e.name);
        shown[e.name] = Array.isArray(target) ? apply(data, e.link.set, target, e.options).rows : target ? apply(data, e.link.set, [target as Row], e.options).rows[0] : null;
      }
      return shown;
    }),
  };
}

export function query(input: string, data: Data = PRACTICE_DATA): unknown {
  const url = decodeURIComponent(input.trim().replace(/^GET\s+/i, "").replace(/^\//, "")).replace(/\s*\n\s*/g, "");
  if (!url) fail("Write a query, for example: Jobs?$top=2");
  const cut = url.indexOf("?");
  const path = cut < 0 ? url : url.slice(0, cut);
  const options = cut < 0 ? [] : splitTop(url.slice(cut + 1), "&");
  const [head, ...rest] = path.split("/");
  const m = /^(\w+)(?:\((.*)\))?$/.exec(head) ?? fail(`I can't read "${head}".`);
  const name = m![1];
  if (!(name in data)) fail(`There's no entity set "${name}". Try Jobs, Technicians or Parts. Upper and lower case count.`);
  let set = name as keyof Data;
  let rows = data[set];
  let single = false;
  if (m![2] !== undefined) {
    const given = Object.fromEntries(splitTop(m![2], ",").map((p) => (/^\w+=/.test(p) ? p.split("=") : [KEYS[set][0], p])));
    if (KEYS[set].some((k) => given[k] === undefined)) fail(`The key of ${set} needs: ${KEYS[set].join(" and ")}.`);
    rows = rows.filter((r) => KEYS[set].every((k) => `'${r[k]}'` === given[k]));
    if (!rows.length) fail("404: there's no entry with this key. Is the key in single quotes?");
    single = true;
  }
  for (const [i, step] of rest.entries()) {
    if (step === "$count" && i === rest.length - 1) return apply(data, set, rows, options).rows.length;
    const link = LINKS[set][step];
    if (!link) {
      if (single && FIELDS[set].includes(step)) return { value: rows[0][step] };
      fail(`${set} has no navigation "${step}". It has: ${Object.keys(LINKS[set]).join(", ")}.`);
    }
    if (!single) fail(`"${step}" needs one entry before it, such as ${set}('…')/${step}.`);
    const target = follow(data, set, rows[0], step);
    rows = Array.isArray(target) ? target : target ? [target as Row] : [];
    single = !link.many;
    set = link.set;
  }
  const r = apply(data, set, rows, options);
  if (single) return r.rows[0];
  return r.count === undefined ? { value: r.rows } : { "@odata.count": r.count, value: r.rows };
}
