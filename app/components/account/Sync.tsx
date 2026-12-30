"use client";

import { useEffect } from "react";
import { startSync, useAccount } from "@/lib/account";

/** In the layout, when sign-in is on. Sends nothing for people without an account. */
export default function Sync() {
  const out = useAccount().state === "out";
  useEffect(() => (out ? undefined : startSync()), [out]);
  return null;
}
