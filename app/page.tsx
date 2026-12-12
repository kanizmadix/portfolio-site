"use client";

import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Publications from "@/sections/Publications";
import Experience from "@/sections/Experience";
import Contact from "@/sections/Contact";
import CommandPalette from "@/components/ui/CommandPalette";
import { useThemeMode } from "@/lib/theme-context";

const TerminalMode = dynamic(() => import("@/components/modes/TerminalMode"));
const PaperMode = dynamic(() => import("@/components/modes/PaperMode"));

export default function Home() {
  const { mode } = useThemeMode();
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Nav />
      <div id="content" tabIndex={-1}>
        {mode === "terminal" ? <TerminalMode /> : mode === "paper" ? <PaperMode /> : (
          <main>
            <Hero />
            <Projects />
            <About />
            <Experience />
            <Skills />
            <Publications />
            <Contact />
            <CommandPalette />
          </main>
        )}
      </div>
    </>
  );
}
