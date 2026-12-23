"use client";

import { useEffect } from "react";
import { loadMuted, play } from "@/lib/sound";

/** Every click makes a sound and a neon pulse; items marked data-sound="nav" get their own sound. */
export default function ClickFx() {
  useEffect(() => {
    loadMuted();
    const onClick = (e: MouseEvent) => {
      const nav = (e.target as Element | null)?.closest?.('[data-sound="nav"]');
      play(nav ? "nav" : "click");
      if (e.clientX === 0 && e.clientY === 0) return; // keyboard activation has no position
      const pulse = document.createElement("span");
      pulse.className = nav ? "pulse pulse-nav" : "pulse";
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      pulse.addEventListener("animationend", () => pulse.remove());
      document.body.appendChild(pulse);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
