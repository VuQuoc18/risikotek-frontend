"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/site-links";

type Mode = "hero" | "galaxy";

type Node = { a: number; R: number; s: number; z: number; hot: boolean; size: number };

/**
 * Animated relationship network orbiting the Data Wheel.
 * Colours are constrained to white and brand orange; users who prefer
 * reduced motion get no animation (the canvas is also hidden via CSS).
 */
export function NetworkCanvas({ mode }: { mode: Mode }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const count = mode === "galaxy" ? 92 : 64;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 0, y: 0, on: false };
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let visible = true;
    // Signals: orange pulses that travel along live links, suggesting money or data moving through the network.
    type Signal = { i: number; j: number; start: number };
    let signals: Signal[] = [];
    let lastSpawn = 0;
    const SIGNAL_MS = 1100;

    const reset = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: count }, (_, i) => ({
        a: Math.random() * Math.PI * 2,
        R: (0.1 + Math.random() * 0.44) * Math.min(w, h),
        s: (0.00045 + Math.random() * 0.0012) * (Math.random() > 0.5 ? 1 : -1),
        z: 0.55 + Math.random() * 0.75,
        hot: i % 7 === 0,
        size: 1.3 + Math.random() * 2.6,
      }));
    };

    const pos = (n: Node, t: number) => {
      const a = n.a + t * n.s;
      const mx = mouse.on ? (mouse.x - w / 2) * 0.035 * (1 - n.z * 0.35) : 0;
      const my = mouse.on ? (mouse.y - h / 2) * 0.028 * (1 - n.z * 0.35) : 0;
      return { x: w * 0.5 + Math.cos(a) * n.R * n.z + mx, y: h * 0.5 + Math.sin(a * 0.78) * n.R * 0.62 * n.z + my };
    };

    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.map((n) => ({ n, p: pos(n, t) }));
      const edges: [number, number][] = [];
      ctx.lineWidth = 0.7;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].p.x - pts[j].p.x, pts[i].p.y - pts[j].p.y);
          if (d < 78) {
            edges.push([i, j]);
            ctx.strokeStyle = pts[i].n.hot
              ? `rgba(241,90,34,${(1 - d / 78) * 0.3})`
              : `rgba(255,255,255,${(1 - d / 78) * 0.13})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].p.x, pts[i].p.y);
            ctx.lineTo(pts[j].p.x, pts[j].p.y);
            ctx.stroke();
          }
        }
      }
      for (const { n, p } of pts) {
        ctx.fillStyle = n.hot ? "rgba(241,90,34,.95)" : "rgba(255,255,255,.78)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.hot ? n.size + 1 : n.size, 0, Math.PI * 2);
        ctx.fill();
        if (n.hot) {
          ctx.strokeStyle = "rgba(247,153,108,.28)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, n.size + 7, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      if (t - lastSpawn > (mode === "galaxy" ? 260 : 420) && edges.length && signals.length < 14) {
        const [i, j] = edges[Math.floor(Math.random() * edges.length)];
        signals.push(Math.random() > 0.5 ? { i, j, start: t } : { i: j, j: i, start: t });
        lastSpawn = t;
      }
      signals = signals.filter((s) => t - s.start < SIGNAL_MS);
      for (const s of signals) {
        const k = (t - s.start) / SIGNAL_MS;
        const a = pts[s.i].p;
        const b = pts[s.j].p;
        const x = a.x + (b.x - a.x) * k;
        const y = a.y + (b.y - a.y) * k;
        const fade = Math.sin(Math.PI * k);
        ctx.strokeStyle = `rgba(241,90,34,${0.55 * fade})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(253,218,197,${fade})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.lineWidth = 0.8;
      [78, 132, 194].forEach((r, i) => {
        ctx.strokeStyle = i === 1 ? "rgba(241,90,34,.35)" : "rgba(255,255,255,.14)";
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * 0.57, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    // Pause drawing while off-screen so several canvases on one page stay cheap.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", reset, { passive: true });
    reset();
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", reset);
    };
  }, [mode]);

  return <canvas ref={ref} className="network-canvas" aria-hidden="true" />;
}

/** Canvas plus the centred white Data Wheel, used in every network stage. */
export function NetworkStage({ mode }: { mode: Mode }) {
  return (
    <>
      <NetworkCanvas mode={mode} />
      <span className="wheel-pulse" aria-hidden="true" />
      <img className="hero-wheel" src={asset("/assets/img/data-wheel-white.png")} alt="" />
    </>
  );
}
