"use client";

import { useEffect, useState } from "react";
import { isMuted, loadMuted, setMuted } from "@/lib/sound";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "zcode", label: "Z Code" },
  { id: "lifeos", label: "LifeOS" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(true);

  useEffect(() => {
    setSound(!loadMuted());
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="logo" data-sound="nav">NMS<b>//</b></a>
      <nav className={open ? "open" : ""} aria-label="Main">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} data-sound="nav" className={active === l.id ? "on" : ""} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-tools">
        <button
          type="button"
          data-sound="nav"
          aria-pressed={sound}
          onClick={() => { setMuted(!isMuted()); setSound(!isMuted()); }}
        >
          {sound ? "SFX ON" : "SFX OFF"}
        </button>
        <button type="button" className="menu" data-sound="nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          MENU
        </button>
      </div>
    </header>
  );
}
