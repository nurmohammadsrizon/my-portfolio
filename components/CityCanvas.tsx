"use client";

import { useEffect, useRef } from "react";

type Tower = { x: number; z: number; w: number; h: number; c: string };
const DEPTH = 2400;

/**
 * The 3D world behind the page: a neon grid and wireframe towers flying towards the camera.
 * Plain 2D canvas with its own perspective maths, capped at 30 fps to stay light.
 */
export default function CityCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, last = 0, travel = 0, scrolled = window.scrollY, px = 0, py = 0, tx = 0, ty = 0;

    const colours = ["#00f0ff", "#ff2a6d", "#7a5cff"];
    const towers: Tower[] = Array.from({ length: 34 }, (_, i) => ({
      x: (i % 2 ? 1 : -1) * (330 + Math.random() * 620),
      z: (i / 34) * DEPTH,
      w: 70 + Math.random() * 110,
      h: 120 + Math.random() * 430,
      c: colours[i % 3],
    }));
    const stars = Array.from({ length: 90 }, () => [Math.random(), Math.random() * 0.55, Math.random() * 6]);

    const draw = (time: number) => {
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      const cx = w / 2 + px * 60;
      const horizon = h * 0.52 + py * 30;
      const focal = Math.max(w, h) * 0.5;
      const project = (x: number, y: number, z: number): [number, number] => {
        const s = focal / (z + 120);
        return [cx + x * s, horizon + (170 - y) * s];
      };

      g.clearRect(0, 0, w, h);
      g.fillStyle = "#c9f7ff";
      for (const [sx, sy, p] of stars) {
        g.globalAlpha = 0.25 + 0.35 * Math.sin(time / 700 + p);
        g.fillRect(sx * w, sy * h, 1.5, 1.5);
      }

      // Striped neon sun on the horizon.
      const r = Math.min(w, h) * 0.17;
      const wide = w > 980;
      const sunX = wide ? cx + w * 0.17 : cx; // keep the sun clear of the hero text
      const sun = g.createLinearGradient(0, horizon - r * 1.4, 0, horizon);
      sun.addColorStop(0, "#fcee0a");
      sun.addColorStop(1, "#ff2a6d");
      g.globalAlpha = wide ? 0.55 : 0.28;
      g.fillStyle = sun;
      for (let y = 0, gap = 1; y < r * 1.4; y += 9, gap += 0.35) {
        const dy = r - y;
        const half = Math.sqrt(Math.max(0, r * r - dy * dy));
        g.fillRect(sunX - half, horizon - r * 1.4 + y, half * 2, Math.max(1, 9 - gap));
      }

      // Floor grid.
      g.strokeStyle = "#00f0ff";
      g.lineWidth = 1;
      g.globalAlpha = 0.22;
      g.beginPath();
      for (let x = -2000; x <= 2000; x += 160) {
        g.moveTo(...project(x, 0, 0));
        g.lineTo(...project(x, 0, DEPTH));
      }
      g.stroke();
      for (let i = 0; i < 24; i++) {
        const z = ((i * 100 - travel) % DEPTH + DEPTH) % DEPTH;
        g.globalAlpha = 0.45 * (1 - z / DEPTH);
        g.beginPath();
        g.moveTo(...project(-2000, 0, z));
        g.lineTo(...project(2000, 0, z));
        g.stroke();
      }

      // Towers, far to near.
      const ordered = towers
        .map((t) => ({ t, z: ((t.z - travel) % DEPTH + DEPTH) % DEPTH }))
        .sort((a, b) => b.z - a.z);
      for (const { t, z } of ordered) {
        const fade = Math.min(1, (DEPTH - z) / 700) * Math.min(1, z / 160);
        const l = t.x - t.w / 2, rr = t.x + t.w / 2;
        const a = project(l, 0, z), b = project(rr, 0, z), c = project(rr, t.h, z), d = project(l, t.h, z);
        const side = t.x > 0 ? l : rr;
        const e = project(side, 0, z + t.w), f = project(side, t.h, z + t.w);
        g.globalAlpha = 0.85 * fade;
        g.fillStyle = "#070414";
        g.beginPath();
        g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath();
        g.fill();
        g.globalAlpha = 0.6 * fade;
        g.strokeStyle = t.c;
        g.stroke();
        g.beginPath();
        g.moveTo(...(t.x > 0 ? a : b)); g.lineTo(...e); g.lineTo(...f); g.lineTo(...(t.x > 0 ? d : c));
        for (let k = 1; k < 5; k++) {
          g.moveTo(...project(l, (t.h * k) / 5, z));
          g.lineTo(...project(rr, (t.h * k) / 5, z));
        }
        g.globalAlpha = 0.28 * fade;
        g.stroke();
      }
      g.globalAlpha = 1;
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(last);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 33) return;
      const dt = Math.min(t - last, 100);
      last = t;
      const y = window.scrollY;
      travel += dt * 0.09 + Math.abs(y - scrolled) * 0.8; // scrolling flies you forward
      scrolled = y;
      draw(t);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="city" aria-hidden />;
}
