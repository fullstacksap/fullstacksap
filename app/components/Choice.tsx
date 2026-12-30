"use client";

type Props<T extends string> = { label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void };

/** One of a few, side by side. */
export default function Choice<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex w-fit rounded-[10px] bg-hover p-0.5">
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className="h-8 rounded-[8px] px-2.5 text-[13.5px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-[0_0_0_1px_var(--border),0_1px_2px_var(--shade)] sm:px-3 pointer-coarse:h-10"
        >
          {text}
        </button>
      ))}
    </div>
  );
}
