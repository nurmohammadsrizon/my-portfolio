"use client";

import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; hue: number };

/**
 * Neon cursor: a ring that follows the mouse, an RGB spark trail, a burst on click
 * and buttons that lean towards the pointer. The loop sleeps when nothing moves.
 */
export default function CursorFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current, ring = ringRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !ring || !g) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = window.matchMedia("(pointer: fine)").matches;
    let sparks: Spark[] = [];
    let raf = 0, x = -100, y = -100, rx = -100, ry = -100, hue = 180;
    let magnet: HTMLElement | null = null;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    const spark = (px: number, py: number, speed: number) => {
      const a = Math.random() * Math.PI * 2;
      sparks.push({ x: px, y: py, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 1, hue: (hue += 7) % 360 });
      if (sparks.length > 90) sparks.shift();
    };
    const frame = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      g.clearRect(0, 0, canvas.width, canvas.height);
      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        s.x += s.vx; s.y += s.vy; s.life -= 0.035;
        g.globalAlpha = Math.max(0, s.life);
        g.fillStyle = `hsl(${s.hue} 100% 60%)`;
        const size = 2 + s.life * 3;
        g.fillRect(s.x - size / 2, s.y - size / 2, size, size);
      }
      raf = sparks.length || Math.abs(x - rx) + Math.abs(y - ry) > 0.5 ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const unstick = () => { if (magnet) magnet.style.translate = ""; magnet = null; };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      if (mouse) document.body.classList.add("has-cursor");
      spark(x, y, 0.6);
      const target = (e.target as Element).closest?.("a, button, .stage");
      ring.classList.toggle("hover", !!target);
      const next = target?.matches(".btn, .rgb") ? (target as HTMLElement) : null;
      if (next !== magnet) unstick();
      magnet = next;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        magnet.style.translate = `${(x - r.left - r.width / 2) * 0.15}px ${(y - r.top - r.height / 2) * 0.25}px`;
      }
      wake();
    };
    const down = (e: PointerEvent) => {
      for (let i = 0; i < 22; i++) spark(e.clientX, e.clientY, 2 + Math.random() * 4);
      wake();
    };
    const leave = () => { document.body.classList.remove("has-cursor"); unstick(); };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      leave();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="sparks" aria-hidden />
      <div ref={ringRef} className="cursor" aria-hidden><i /></div>
    </>
  );
}
