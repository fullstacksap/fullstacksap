"use client";

import type { ReactNode } from "react";
import { useEdition } from "@/lib/edition-store";
import { EDITIONS } from "@/lib/editions";
import Choice from "./Choice";

const OPTIONS = [["all", "All paths"], ...EDITIONS.map((e) => [e.id, e.name] as const)] as const;

/** Which S/4HANA do you work with? */
export default function EditionChoice() {
  const [edition, setEdition] = useEdition();
  return <Choice label="Which S/4HANA" options={OPTIONS} value={edition ?? "all"} onChange={(v) => setEdition(v === "all" ? null : v)} />;
}

/** Everything inside with `data-fits` steps back when it doesn't fit the edition (globals.css). */
export function EditionScope({ children }: { children: ReactNode }) {
  const [edition] = useEdition();
  return <div data-edition={edition ?? undefined}>{children}</div>;
}
