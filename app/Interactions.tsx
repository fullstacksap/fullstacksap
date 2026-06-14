"use client";

import { useEffect, useRef } from "react";

export default function Interactions() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ── Scroll reveal ──────────────────────────────
    const reveals = document.querySelectorAll<HTMLElement>(".reveal, .reveal-stagger");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target); // fire once
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach((el) => io.observe(el));

    // ── Active nav pill on scroll ──────────────────
    const sections = ["expertise", "certifications", "contact"];
    const navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-pill a");

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              const href = a.getAttribute("href")?.replace("#", "");
              a.classList.toggle("active", href === id);
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    // ── Custom cursor ──────────────────────────────
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let cx = 0, cy = 0; // ring position (lagged)
    let mx = 0, my = 0; // actual mouse

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    };

    let rafId: number;
    const animateRing = () => {
      cx += (mx - cx) * 0.14;
      cy += (my - cy) * 0.14;
      ring.style.left = cx + "px";
      ring.style.top = cy + "px";
      rafId = requestAnimationFrame(animateRing);
    };

    const onEnterLink = () => {
      dot.style.transform = "translate(-50%,-50%) scale(2.5)";
      ring.style.width = "48px";
      ring.style.height = "48px";
      ring.style.borderColor = "rgba(0,229,160,0.7)";
    };

    const onLeaveLink = () => {
      dot.style.transform = "translate(-50%,-50%) scale(1)";
      ring.style.width = "32px";
      ring.style.height = "32px";
      ring.style.borderColor = "rgba(0,229,160,0.4)";
    };

    const interactables = document.querySelectorAll("a, button, .spec-card, .faq-summary, details");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    window.addEventListener("mousemove", onMove);
    animateRing();

    return () => {
      io.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterLink);
        el.removeEventListener("mouseleave", onLeaveLink);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
