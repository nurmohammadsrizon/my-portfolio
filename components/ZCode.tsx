"use client";

import { useEffect, useState } from "react";
import { zcode } from "@/data/resume";
import { Button, Heading, Reveal, Tilt } from "./ui";

export default function ZCode() {
  const [shot, setShot] = useState(0);
  const [auto, setAuto] = useState(true);

  // Cycle the screenshots until the visitor picks one.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setShot((s) => (s + 1) % zcode.shots.length), 4500);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section id="zcode" className="section wrap">
      <Heading tag="03 // Desktop application" title="Z Code:" accent={zcode.subtitle} intro={zcode.description} />

      <Reveal>
        <div className="tabs" role="group" aria-label="Z Code screenshots">
          {zcode.shots.map((s, i) => (
            <button key={s.key} type="button" className={i === shot ? "on" : ""} aria-pressed={i === shot}
              onClick={() => { setShot(i); setAuto(false); }}>
              {s.key}
            </button>
          ))}
        </div>
        <Tilt className="viewer" strength={7}>
          {zcode.shots.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.key} src={s.src} alt={`Z Code ${s.key} screen`} width={1200} height={750} loading="lazy"
              className={i === shot ? "on" : ""} aria-hidden={i !== shot} />
          ))}
        </Tilt>
        <p className="caption">{zcode.shots[shot].text}</p>
      </Reveal>

      <div className="grid four">
        {zcode.modules.map((m, i) => (
          <Reveal key={m.name} delay={(i % 4) * 0.08}>
            <Tilt className="panel">
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="panel wide">
          <h3>Under the hood</h3>
          <ul className="bullets">{zcode.engineering.map((e) => <li key={e}>{e}</li>)}</ul>
          <div className="chips">{zcode.stack.map((s) => <span key={s}>{s}</span>)}</div>
          <Button href={zcode.repo} variant="yellow">Z Code on GitHub</Button>
        </div>
      </Reveal>
    </section>
  );
}
