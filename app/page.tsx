import CityCanvas from "@/components/CityCanvas";
import ClickFx from "@/components/ClickFx";
import CursorFx from "@/components/CursorFx";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ZCode from "@/components/ZCode";
import { About, Contact, LifeOS, Projects, Skills, Ticker } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <CityCanvas />
      <ClickFx />
      <CursorFx />
      <div className="progress" aria-hidden />
      <div className="boot" aria-hidden><p>INITIALIZING SRIZON.SYS</p><i /></div>
      <div className="scan" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Skills />
        <ZCode />
        <LifeOS />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
