"use client";

import type { Edition } from "./editions";
import { createStore, useMounted } from "./store";

const store = createStore<{ edition: Edition | null }>("fss-edition-v1", { edition: null });

/** The edition this visitor works with. The map on the landing page and /guides share it. */
export function useEdition(): [Edition | null, (e: Edition | null) => void] {
  const mounted = useMounted();
  const { edition } = store.use();
  return [mounted ? edition : null, (e) => store.update(() => ({ edition: e }))];
}
