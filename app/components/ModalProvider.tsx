// app/components/ModalProvider.tsx
"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import BlogPanel from "./BlogPanel";
import ContactPanel from "./ContactPanel";

type ModalType = "blog" | "contact" | null;

const ModalCtx = createContext<{
  open: (m: ModalType) => void;
  close: () => void;
  current: ModalType;
}>({ open: () => {}, close: () => {}, current: null });

export function useModal() { return useContext(ModalCtx); }

export default function ModalProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<ModalType>(null);

  const open  = useCallback((m: ModalType) => setCurrent(m), []);
  const close = useCallback(() => setCurrent(null), []);

  useEffect(() => {
    if (current) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [current]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  return (
    <ModalCtx.Provider value={{ open, close, current }}>
      {children}
      {current && (
        <div
          onClick={close}
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            display: "flex", alignItems: "flex-end",
            animation: "fadeIn 0.2s ease forwards",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxHeight: "90vh",
              background: "var(--bg)",
              borderTop: "0.5px solid var(--border)",
              borderRadius: "16px 16px 0 0",
              overflowY: "auto",
              animation: "slideUp 0.35s cubic-bezier(0.16,1,0.3,1) forwards",
            }}
          >
            {/* drag handle */}
            <div style={{ display: "flex", justifyContent: "center", padding: "1rem 0 0" }}>
              <div style={{ width: "36px", height: "4px", borderRadius: "100px", background: "var(--border-hover)" }} />
            </div>

            {/* close */}
            <button
              onClick={close}
              style={{
                position: "absolute", top: "1.25rem", right: "1.5rem",
                background: "var(--bg-card)", border: "0.5px solid var(--border)",
                borderRadius: "50%", width: "32px", height: "32px",
                color: "var(--text-muted)", cursor: "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px",
              }}
            >
              ×
            </button>

            {current === "blog"    && <BlogPanel />}
            {current === "contact" && <ContactPanel />}
          </div>
        </div>
      )}
    </ModalCtx.Provider>
  );
}