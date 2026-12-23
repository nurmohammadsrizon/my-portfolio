"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Swings content in from 3D space the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ "--delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}

/** A HUD panel that tilts in 3D towards the pointer. */
export function Tilt({ children, className = "", strength = 10 }: { children: ReactNode; className?: string; strength?: number }) {
  return (
    <div
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const el = e.currentTarget, r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${(0.5 - y) * strength}deg`);
        el.style.setProperty("--ry", `${(x - 0.5) * strength}deg`);
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--rx", "0deg");
        e.currentTarget.style.setProperty("--ry", "0deg");
      }}
    >
      {children}
    </div>
  );
}

export function Button({ href, children, variant = "cyan" }: { href: string; children: ReactNode; variant?: "cyan" | "pink" | "yellow" }) {
  const external = href.startsWith("http");
  return (
    <a className={`btn btn-${variant}`} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      <span>{children}</span>
    </a>
  );
}

export function Heading({ tag, title, accent, intro }: { tag: string; title: string; accent: string; intro?: string }) {
  return (
    <Reveal className="heading">
      <p className="tag">{tag}</p>
      <h2>{title} <em>{accent}</em></h2>
      {intro && <p className="lead">{intro}</p>}
    </Reveal>
  );
}

export function Download({ href }: { href: string }) {
  return (
    <a className="rgb" href={href} target="_blank" rel="noopener noreferrer">
      <span>&#11015; Download Z Code</span>
    </a>
  );
}
