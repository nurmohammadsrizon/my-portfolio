import type { Metadata } from "next";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/900.css";
import "@fontsource/rajdhani/500.css";
import "@fontsource/rajdhani/600.css";
import "@fontsource/rajdhani/700.css";
import "@fontsource/share-tech-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nur Mohammad Srizon — AI Engineer & Backend Developer",
  description: "Portfolio of Nur Mohammad Srizon: AI engineering, FastAPI backends, Z Code and the LifeOS project.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
