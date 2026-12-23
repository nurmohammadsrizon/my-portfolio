"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { zcode } from "@/data/resume";
import { Button, Download, Heading, Reveal, Tilt } from "./ui";

export default function ZCode() {
  // "turn" counts quarter turns of the 3D ring, so it always rotates the short way.
  const [turn, setTurn] = useState(0);
  const count = zcode.shots.length;
  const shot = ((turn % count) + count) % count;
  const start = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  const [auto, setAuto] = useState(true);

  // Cycle the screenshots until the visitor picks one.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTurn((t) => t + 1), 4500);
    return () => clearInterval(t);
  }, [auto]);

  const show = (i: number) => {
    let step = i - shot;
    if (step > count / 2) step -= count;
    if (step < -count / 2) step += count;
    setTurn(turn + step);
    setAuto(false);
  };
  const release = () => {
    if (start.current === null) return;
    start.current = null;
    if (Math.abs(drag) > 40) { setTurn(turn - Math.sign(drag)); setAuto(false); }
    setDrag(0);
  };

  return (
    <section id="zcode" className="section wrap">
      <Heading tag="03 // Desktop application" title="Z Code:" accent={zcode.subtitle} intro={zcode.description} />

      <Reveal>
        <div className="tabs" role="group" aria-label="Z Code screenshots">
          {zcode.shots.map((s, i) => (
            <button key={s.key} type="button" className={i === shot ? "on" : ""} aria-pressed={i === shot}
              onClick={() => show(i)}>
              {s.key}
            </button>
          ))}
        </div>
        <div className="stage"
          onPointerDown={(e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            if (start.current !== null) setDrag(e.clientX - start.current);
            else e.currentTarget.style.setProperty("--look", `${((e.clientX - r.left) / r.width - 0.5) * 36}deg`);
          }}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--look")}
          onPointerUp={release}
          onPointerCancel={release}>
          <div className={`ring ${drag ? "dragging" : ""}`} style={{ "--angle": `${-turn * 90 + drag * 0.25}deg` } as CSSProperties}>
            {zcode.shots.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s.key} src={s.src} alt={`Z Code ${s.key} screen`} width={1200} height={750} draggable={false}
                className={i === shot ? "on" : ""} aria-hidden={i !== shot} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
        </div>
        <p className="caption">{zcode.shots[shot].text} Drag to rotate.</p>
        <Download href={zcode.download} />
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
          <div className="row">
            <Download href={zcode.download} />
            <Button href={zcode.repo} variant="yellow">Z Code on GitHub</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
