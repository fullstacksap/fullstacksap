"use client";

import { useCallback, useEffect, useRef } from "react";

export function useSapSound(src = "/sounds/sap-click.mp3", volume = 0.35) {
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio(src);
    a.preload = "auto";
    a.volume = volume;
    audio.current = a;
    return () => {
      a.pause();
      audio.current = null;
    };
  }, [src, volume]);

  return useCallback(() => {
    const a = audio.current;
    if (!a) return;
    a.currentTime = 0; // restart so fast double-clicks still sound
    a.play().catch(() => {
      /* blocked or unavailable: stay silent */
    });
  }, []);
}