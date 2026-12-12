"use client";
import { ChevronDown } from "lucide-react";
import { useThemeMode, type ThemeMode } from "@/lib/theme-context";

export default function ThemeSwitcher() {
  const { mode, setMode } = useThemeMode();
  return (
    <label className="view-picker">
      <span className="sr-only">Portfolio view</span>
      <select value={mode} onChange={(event) => {
        setMode(event.target.value as ThemeMode);
        window.scrollTo({ top: 0, behavior: "instant" });
      }}>
        <option value="pro">Editorial</option>
        <option value="terminal">Terminal</option>
        <option value="paper">Paper</option>
      </select>
      <ChevronDown size={13} aria-hidden="true" />
    </label>
  );
}
