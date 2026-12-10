"use client";

import { useSyncExternalStore } from "react";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit" }).format(
    new Date()
  );

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
};

/** Current time in Kuala Lumpur, so visitors know whether I'm likely awake. */
export default function LocalTime() {
  const now = useSyncExternalStore(subscribe, fmt, () => "--:--");
  return <span>{now}</span>;
}
