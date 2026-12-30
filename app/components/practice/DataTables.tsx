import { TABLES } from "@/engine/tables";
import { PRACTICE_DATA } from "@/engine/odata";

const cell = "border-b border-border px-3 py-1.5 whitespace-nowrap";

function Grid({ name, text, head, rows }: { name: string; text?: string; head: { name: string; note?: string; key?: boolean }[]; rows: unknown[][] }) {
  return (
    <section className="mb-7">
      <h3 className="mb-2 font-mono text-[14px] font-medium">
        {name} {text && <span className="font-normal text-dim">{text}</span>}
      </h3>
      <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label={`Table ${name}`}>
        <table className="w-full border-collapse text-left font-mono text-[12px]">
          <thead>
            <tr className="bg-hover">
              {head.map((h) => (
                <th key={h.name} scope="col" title={h.note} className={`${cell} font-medium`}>
                  {h.name}
                  {h.key && <span className="ml-1 font-normal text-brand">key</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="[&:last-child>td]:border-b-0">
                {r.map((v, j) => (
                  <td key={j} className={`${cell} text-prose`}>
                    {v === null ? <i className="text-dim">null</i> : v === "" ? <i className="text-dim">empty</i> : String(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** The rows a challenge runs against, as database tables (ABAP) or as entity sets (OData). */
export default function DataTables({ as }: { as: "tables" | "entities" }) {
  if (as === "tables")
    return TABLES.map((t) => <Grid key={t.name} name={t.name} text={t.text} head={t.columns} rows={t.rows} />);
  return Object.entries(PRACTICE_DATA).map(([name, rows]) => {
    const fields = Object.keys(rows[0]);
    return <Grid key={name} name={name} head={fields.map((f) => ({ name: f }))} rows={rows.map((r) => fields.map((f) => r[f]))} />;
  });
}
