/** HomeCrew's practice tables. Real ABAP SQL runs against them, in SQLite, in the browser. */
export type Column = { name: string; type: string; key?: boolean; note?: string };
export type PracticeTable = { name: string; text: string; columns: Column[]; rows: (string | number)[][] };

export const TABLES: PracticeTable[] = [
  {
    name: "zhc_job",
    text: "Jobs",
    columns: [
      { name: "job_id", type: "N6", key: true },
      { name: "trade", type: "C10" },
      { name: "plant", type: "C4", note: "branch" },
      { name: "tech_id", type: "C4", note: "empty when nobody is assigned" },
      { name: "hours", type: "I" },
      { name: "status", type: "C12", note: "NEW, ASSIGNED, IN_PROGRESS or DONE" },
      { name: "due_date", type: "D" },
    ],
    rows: [
      ["000001", "PLUMBING", "HCPG", "T01", 2, "DONE", "20270104"],
      ["000002", "AIRCON", "HCKL", "T02", 3, "ASSIGNED", "20270105"],
      ["000003", "AIRCON", "HCKL", "", 6, "NEW", "20270105"],
      ["000004", "CLEANING", "HCSG", "T01", 4, "ASSIGNED", "20270106"],
      ["000005", "PLUMBING", "HCKL", "T03", 1, "DONE", "20270104"],
      ["000006", "CLEANING", "HCJB", "", 8, "NEW", "20270108"],
      ["000007", "AIRCON", "HCPG", "T02", 2, "IN_PROGRESS", "20270104"],
      ["000008", "PLUMBING", "HCSG", "T03", 5, "ASSIGNED", "20270107"],
    ],
  },
  {
    name: "zhc_tech",
    text: "Technicians",
    columns: [
      { name: "tech_id", type: "C4", key: true },
      { name: "name", type: "C40" },
      { name: "trade", type: "C10" },
      { name: "plant", type: "C4" },
    ],
    rows: [
      ["T01", "Faizal", "PLUMBING", "HCPG"],
      ["T02", "Kumar", "AIRCON", "HCKL"],
      ["T03", "Mei Ling", "PLUMBING", "HCSG"],
      ["T04", "Hafiz", "CLEANING", "HCJB"],
    ],
  },
  {
    name: "zhc_part",
    text: "Spare parts used on a job",
    columns: [
      { name: "job_id", type: "N6", key: true },
      { name: "item", type: "N3", key: true },
      { name: "part", type: "C18" },
      { name: "quantity", type: "I" },
      { name: "price", type: "I", note: "MYR for one" },
    ],
    rows: [
      ["000001", "001", "PIPE-15MM", 2, 12],
      ["000001", "002", "TAPE", 1, 4],
      ["000002", "001", "FILTER", 1, 45],
      ["000007", "001", "FILTER", 2, 45],
      ["000007", "002", "GAS-R32", 1, 160],
      ["000008", "001", "PIPE-15MM", 4, 12],
      ["000008", "002", "VALVE", 1, 38],
    ],
  },
];

const ddic = (type: string) => {
  const length = Number(type.slice(1)) || 0;
  if (type === "I") return { datatype: "INT4", inttype: "X", leng: 10, intlen: 4 };
  if (type === "D") return { datatype: "DATS", inttype: "D", leng: 8, intlen: 16 };
  if (type[0] === "N") return { datatype: "NUMC", inttype: "N", leng: length, intlen: length * 2 };
  return { datatype: "CHAR", inttype: "C", leng: length, intlen: length * 2 };
};
const pad = (n: number, size: number) => String(n).padStart(size, "0");

/** The table as abapGit XML, so the ABAP checker knows its fields. */
export function tableXml(t: PracticeTable): string {
  const fields = t.columns
    .map((c) => {
      const d = ddic(c.type);
      return `<DD03P><FIELDNAME>${c.name.toUpperCase()}</FIELDNAME>${c.key ? "<KEYFLAG>X</KEYFLAG>" : ""}<ADMINFIELD>0</ADMINFIELD><INTTYPE>${d.inttype}</INTTYPE><INTLEN>${pad(d.intlen, 6)}</INTLEN>${c.key ? "<NOTNULL>X</NOTNULL>" : ""}<DATATYPE>${d.datatype}</DATATYPE><LENG>${pad(d.leng, 6)}</LENG><MASK>  ${d.datatype}</MASK></DD03P>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="utf-8"?><abapGit version="v1.0.0" serializer="LCL_OBJECT_TABL" serializer_version="v1.0.0"><asx:abap xmlns:asx="http://www.sap.com/abapxml" version="1.0"><asx:values><DD02V><TABNAME>${t.name.toUpperCase()}</TABNAME><DDLANGUAGE>E</DDLANGUAGE><TABCLASS>TRANSP</TABCLASS><DDTEXT>${t.text}</DDTEXT><CONTFLAG>A</CONTFLAG></DD02V><DD09L><TABNAME>${t.name.toUpperCase()}</TABNAME><AS4LOCAL>A</AS4LOCAL><TABKAT>0</TABKAT><TABART>APPL1</TABART><BUFALLOW>N</BUFALLOW></DD09L><DD03P_TABLE>${fields}</DD03P_TABLE></asx:values></asx:abap></abapGit>`;
}

const quote = (v: string | number) => (typeof v === "number" ? String(v) : `'${v.replaceAll("'", "''")}'`);
export const insertSql = (t: PracticeTable) =>
  t.rows.map((r) => `INSERT INTO '${t.name}' (${t.columns.map((c) => `'${c.name}'`).join(", ")}) VALUES (${r.map(quote).join(", ")});`);
