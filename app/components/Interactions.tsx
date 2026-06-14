"use client";

import { useEffect, useRef } from "react";

export default function Interactions() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll reveal
    const els = document.querySelectorAll<HTMLElement>(".reveal, .reveal-stagger");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));

    // Custom cursor
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let cx = 0, cy = 0, mx = 0, my = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    };

    function animateRing() {
      cx += (mx - cx) * 0.14;
      cy += (my - cy) * 0.14;
      ring!.style.left = cx + "px";
      ring!.style.top = cy + "px";
      rafId = requestAnimationFrame(animateRing);
    }

    const onEnter = () => {
      dot!.style.transform = "translate(-50%,-50%) scale(2.5)";
      ring!.style.width = "48px";
      ring!.style.height = "48px";
      ring!.style.borderColor = "rgba(0,229,160,0.7)";
    };

    const onLeave = () => {
      dot!.style.transform = "translate(-50%,-50%) scale(1)";
      ring!.style.width = "32px";
      ring!.style.height = "32px";
      ring!.style.borderColor = "rgba(0,229,160,0.4)";
    };

    const targets = document.querySelectorAll("a, button, .spec-card, .module-card, .faq-summary, details");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    window.addEventListener("mousemove", onMove);
    animateRing();

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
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
