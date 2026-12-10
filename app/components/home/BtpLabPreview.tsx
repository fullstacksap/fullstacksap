/** Static sketch of the planned BTP lab: the layers of a BTP landscape, top to bottom. */
const LAYERS = [
  { name: "Global account", note: "contract, entitlements" },
  { name: "Subaccount", note: "region, Cloud Foundry org" },
  { name: "Space", note: "where the app runs" },
  { name: "CAP app", note: "your code, bound to services" },
  { name: "Destination", note: "how BTP finds the backend" },
  { name: "S/4HANA", note: "via Cloud Connector" },
];

export default function BtpLabPreview() {
  return (
    <div className="space-y-2 p-5">
      {LAYERS.map((l, i) => (
        <div
          key={l.name}
          className="flex items-center justify-between rounded-md border border-border bg-background px-4 py-2.5"
          style={{ marginLeft: `${Math.min(i, 3) * 18}px` }}
        >
          <span className="font-mono text-[13px]">{l.name}</span>
          <span className="label text-[10px] text-dim">{l.note}</span>
        </div>
      ))}
    </div>
  );
}
