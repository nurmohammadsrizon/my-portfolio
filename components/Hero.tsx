"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/resume";
import { Button } from "./ui";

function Typewriter({ words }: { words: string[] }) {
  const [state, setState] = useState({ i: 0, n: 0, back: false });
  const word = words[state.i % words.length];
  useEffect(() => {
    const full = !state.back && state.n === word.length;
    const empty = state.back && state.n === 0;
    const t = setTimeout(() => {
      setState((s) =>
        full ? { ...s, back: true } : empty ? { i: s.i + 1, n: 0, back: false } : { ...s, n: s.n + (s.back ? -1 : 1) }
      );
    }, full ? 1400 : state.back ? 35 : 70);
    return () => clearTimeout(t);
  }, [state, word]);
  return <p className="type">&gt; {word.slice(0, state.n)}<i /></p>;
}

/** Three holographic screens stacked in real 3D space; the stack turns with the pointer. */
function HoloDeck() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--px", String(e.clientX / window.innerWidth - 0.5));
      ref.current?.style.setProperty("--py", String(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="deck" ref={ref} aria-hidden>
      <div className="deck-inner">
        <div className="screen s1">
          <p>lifeos.flow()</p>
          {["client", "secure_api", "services", "analytics", "ai_core"].map((s, i) => (
            <span key={s} style={{ width: `${55 + i * 9}%` }}>{s}</span>
          ))}
        </div>
        <div className="screen s2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zcode/editor.webp" alt="" width={1200} height={750} />
        </div>
        <div className="screen s3">
          <p>api.py</p>
          <code>{"@app.get(\"/health\")\ndef health():\n    return {\"status\": \"online\"}"}</code>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const name = `${profile.firstName} ${profile.lastName}`;
  return (
    <section id="top" className="hero wrap">
      <div>
        <p className="tag"><i className="dot" /> Open to opportunities</p>
        <h1 aria-label={name}>
          <span aria-hidden>{profile.firstName}</span>
          <span aria-hidden className="glitch" data-text={profile.lastName}>{profile.lastName}</span>
        </h1>
        <Typewriter words={profile.roles} />
        <p className="headline">{profile.headline}</p>
        <p className="lead">{profile.intro}</p>
        <div className="row">
          <Button href="#zcode" variant="yellow">See Z Code</Button>
          <Button href="#projects">Explore my work</Button>
          <Button href="#contact" variant="pink">Let&apos;s connect</Button>
        </div>
        <div className="row socials">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
      <HoloDeck />
    </section>
  );
}
