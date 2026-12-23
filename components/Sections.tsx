import { about, lifeos, profile, projects, skillGroups, strengths, zcode } from "@/data/resume";
import { Button, Download, Heading, Reveal, Tilt } from "./ui";

export function Ticker() {
  const items = Array.from(new Set(skillGroups.flatMap((g) => g.items)));
  return (
    <div className="ticker" aria-hidden>
      <div>
        {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section wrap">
      <Heading tag="01 // About" title="Architecture first," accent="then interfaces." intro={about.lead} />
      <div className="grid two">
        <Reveal>
          <div className="stack">
            {about.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
            <p className="lead">{about.education}</p>
            <p className="lead">{about.goal}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="cube-scene" aria-hidden>
            <div className="cube">
              {["AI", "API", "C++", "PY", "QT", "DB"].map((f) => <span key={f}>{f}</span>)}
            </div>
          </div>
          <Tilt className="panel">
            <h3>Problems I enjoy</h3>
            <ul className="bullets">{about.problems.map((p) => <li key={p}>{p}</li>)}</ul>
            <h3>Core strengths</h3>
            <div className="chips">{strengths.map((s) => <span key={s}>{s}</span>)}</div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section wrap">
      <Heading tag="02 // Technical skills" title="The toolkit behind" accent="the systems."
        intro="Grouped by the layer of a product they serve, from the AI core down to the Linux shell." />
      <div className="grid three">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.08}>
            <Tilt className={`panel accent-${g.accent}`}>
              <h3>{g.title}</h3>
              <p>{g.blurb}</p>
              <div className="chips">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function LifeOS() {
  return (
    <section id="lifeos" className="section wrap">
      <Heading tag="04 // Flagship concept" title="LifeOS:" accent={lifeos.subtitle} intro={lifeos.description} />
      <Reveal>
        <ol className="flow">
          {lifeos.flow.map((s, i) => (
            <li key={s} style={{ animationDelay: `${i * 0.5}s` }}><b>{i + 1}</b>{s}</li>
          ))}
        </ol>
      </Reveal>
      <div className="grid three">
        {lifeos.layers.map((l, i) => (
          <Reveal key={l.key} delay={(i % 3) * 0.08}>
            <Tilt className="panel">
              <h3>{l.key}</h3>
              <p>{l.text}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section wrap">
      <Heading tag="05 // Selected projects" title="Things I've" accent="built and explored." />
      <Reveal>
        <Tilt className="panel feature" strength={6}>
          <div>
            <p className="tag">Desktop app · C++ · Qt 6</p>
            <h3>{zcode.title}: {zcode.subtitle}</h3>
            <p>Code editor, terminal, system monitor, browser and API tester in one window, for Windows and Linux.</p>
            <div className="chips">{zcode.stack.map((s) => <span key={s}>{s}</span>)}</div>
            <div className="row">
              <Download href={zcode.download} />
              <Button href="#zcode">Explore Z Code</Button>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zcode/editor.webp" alt="Z Code editor" width={1200} height={750} loading="lazy" />
        </Tilt>
      </Reveal>
      <div className="grid three">
        {projects.map((p, i) => (
          <Reveal key={p.num} delay={(i % 3) * 0.08}>
            <Tilt className="panel project" strength={14}>
              <span className="num">{p.num}</span>
              <p className="tag">{p.tag}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section wrap">
      <Reveal>
        <div className="panel wide contact">
          <p className="tag">06 // Contact</p>
          <h2>Let&apos;s build something <em>worth scaling.</em></h2>
          <p className="lead">Open to conversations about AI engineering, backend architecture, FastAPI and Python software.</p>
          <div className="row">
            <Button href={`mailto:${profile.email}`} variant="yellow">Say hello</Button>
            <Button href={profile.links.github}>GitHub</Button>
            <Button href={profile.links.linkedin} variant="pink">LinkedIn</Button>
          </div>
          <p>{profile.email}</p>
        </div>
      </Reveal>
      <footer>© 2026 {profile.firstName} {profile.lastName} · {profile.location}</footer>
    </section>
  );
}
