"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/ui/CommandPalette";
import { useThemeMode } from "@/lib/theme-context";
import portfolio from "@/data/portfolio";

const links = [
  ["Work", "projects"], ["Profile", "about"], ["Experience", "experience"],
  ["Skills", "skills"], ["Writing", "publications"], ["Contact", "contact"],
];

export default function Nav() {
  const { mode, setMode } = useThemeMode();
  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!expanded) return;
    nav.current?.querySelector<HTMLElement>("#site-links a")?.focus();
    const dismiss = (event: PointerEvent | FocusEvent) => {
      if (!nav.current?.contains(event.target as Node)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  return (
    <header className="mast">
      <nav className="mast-inner" ref={nav} aria-label="Portfolio">
        <a className="wordmark" href="#content" aria-label={portfolio.name + " — home"} onClick={() => {
          setMode("pro");
          setExpanded(false);
        }}>
          <span aria-hidden="true" className="monogram">ks<span>.</span></span>
          <span>{portfolio.name}</span>
        </a>
        {mode === "pro" && (
          <div className="mast-links" id="site-links" data-expanded={expanded}>
            {links.map(([label, id]) => (
              <a key={id} href={"#" + id} onClick={() => setExpanded(false)}>{label}</a>
            ))}
          </div>
        )}
        <div className="mast-tools">
          {mode === "pro" && <button type="button" className="mast-icon" aria-label="Search portfolio" aria-haspopup="dialog"
            onClick={() => {
              setExpanded(false);
              window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
            }}>
            <Search size={18} aria-hidden="true" />
          </button>}
          <ThemeSwitcher />
          {mode === "pro" && <button ref={toggle} type="button" className="mast-icon menu-toggle"
            aria-label={expanded ? "Close menu" : "Open menu"} aria-expanded={expanded} aria-controls="site-links"
            onClick={() => setExpanded(!expanded)}>
            {expanded ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>}
        </div>
      </nav>
    </header>
  );
}
