/** Static sketch of Lab 02: what monitoring says next to what arrived. */
const NIGHTS = [
  { status: "Completed", tone: "text-live", arrived: "3 of 3 orders" },
  { status: "Completed", tone: "text-live", arrived: "0 of 3 orders" },
  { status: "Retry", tone: "text-muted-foreground", arrived: "waiting in the queue" },
  { status: "Parked", tone: "text-destructive", arrived: "2 of 3 orders" },
  { status: "No message", tone: "text-dim", arrived: "nothing, and no error" },
];

export default function IflowLabPreview() {
  return (
    <div className="space-y-2 p-5">
      {NIGHTS.map((n, i) => (
        <div key={i} className="flex items-center justify-between gap-3 rounded-md border border-border bg-background px-4 py-2.5">
          <span className={`font-mono text-[13px] ${n.tone}`}>{n.status}</span>
          <span className="label text-right text-[10px] text-dim">{n.arrived}</span>
        </div>
      ))}
    </div>
  );
}
