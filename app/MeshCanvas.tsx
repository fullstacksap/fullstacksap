"use client";

import { useEffect, useRef } from "react";

export default function MeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;

    // Mouse position with smoothing
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    type Node = {
      x: number; y: number;
      vx: number; vy: number;
      ox: number; oy: number; // origin
      r: number; pulse: number;
    };

    let nodes: Node[] = [];

    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      W = canvas!.width = parent.offsetWidth;
      H = canvas!.height = parent.offsetHeight;
    }

    function initNodes() {
      nodes = [];
      for (let i = 0; i < 65; i++) {
        const x = Math.random() * W;
        const y = Math.random() * H * 0.75;
        nodes.push({
          x, y, ox: x, oy: y,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.5 + 0.5,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H);
      const accent = "0,229,160";

      // Smooth mouse tracking
      mouse.tx += (mouse.x - mouse.tx) * 0.08;
      mouse.ty += (mouse.y - mouse.ty) * 0.08;

      nodes.forEach((n) => {
        // Drift
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H * 0.75) n.vy *= -1;
        n.pulse += 0.01;

        // Mouse repulsion
        const mdx = n.x - mouse.tx;
        const mdy = n.y - mouse.ty;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        const repelRadius = 110;
        if (mdist < repelRadius && mdist > 0) {
          const force = (1 - mdist / repelRadius) * 2.2;
          n.x += (mdx / mdist) * force;
          n.y += (mdy / mdist) * force;
        }
      });

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 135) {
            // Edges near mouse glow brighter
            const mda = Math.sqrt((a.x - mouse.tx) ** 2 + (a.y - mouse.ty) ** 2);
            const mdb = Math.sqrt((b.x - mouse.tx) ** 2 + (b.y - mouse.ty) ** 2);
            const nearMouse = Math.min(mda, mdb) < 150;
            const alpha = (1 - dist / 135) * (nearMouse ? 0.55 : 0.18);
            const width = nearMouse ? 0.8 : 0.4;
            ctx!.strokeStyle = `rgba(${accent},${alpha})`;
            ctx!.lineWidth = width;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        const pulse = 0.5 + 0.5 * Math.sin(n.pulse);
        const mdx = n.x - mouse.tx, mdy = n.y - mouse.ty;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        const nearMouse = mdist < 140;
        const radius = n.r + pulse * (nearMouse ? 2.5 : 1);
        const alpha = nearMouse ? 0.95 : 0.5 + pulse * 0.35;

        if (nearMouse) {
          // Glow ring
          const grd = ctx!.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius * 4);
          grd.addColorStop(0, `rgba(${accent},0.25)`);
          grd.addColorStop(1, `rgba(${accent},0)`);
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, radius * 4, 0, Math.PI * 2);
          ctx!.fillStyle = grd;
          ctx!.fill();
        }

        ctx!.beginPath();
        ctx!.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${accent},${alpha})`;
        ctx!.fill();
      });

      // Mouse cursor ripple
      if (mouse.tx > 0 && mouse.tx < W) {
        const grd = ctx!.createRadialGradient(mouse.tx, mouse.ty, 0, mouse.tx, mouse.ty, 60);
        grd.addColorStop(0, `rgba(${accent},0.07)`);
        grd.addColorStop(1, `rgba(${accent},0)`);
        ctx!.beginPath();
        ctx!.arc(mouse.tx, mouse.ty, 60, 0, Math.PI * 2);
        ctx!.fillStyle = grd;
        ctx!.fill();
      }

      // Vignette fade bottom
      const grad = ctx!.createLinearGradient(0, H * 0.45, 0, H * 0.78);
      grad.addColorStop(0, "rgba(13,13,13,0)");
      grad.addColorStop(1, "rgba(13,13,13,1)");
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, W, H);

      animId = requestAnimationFrame(draw);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function onMouseLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    resize();
    initNodes();
    draw();

    window.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    const ro = new ResizeObserver(() => { resize(); initNodes(); });
    ro.observe(canvas.parentElement!);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="mesh-canvas" />;
}