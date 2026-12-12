"use client";

import { search, type SearchResult } from "@/lib/searchIndex";
import { ArrowDownRight, Search as SearchIcon, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./CommandPalette.module.css";

export const OPEN_COMMAND_PALETTE_EVENT = "command-palette:open";

const SUGGESTIONS = [
  "Has he built RAG on AWS?",
  "What AWS services does he use?",
  "Show his GenAI projects",
  "What certifications does he hold?",
  "How do I contact him?",
];

const SECTION_LABELS: Record<SearchResult["section"], string> = {
  about: "About",
  skills: "Skills",
  projects: "Projects",
  publications: "Publications",
  experience: "Experience",
  contact: "Contact",
};

type TraceStepId = "plan" | "retrieve" | "rank" | "compose";

interface TraceStep {
  id: TraceStepId;
  label: string;
  detail: string;
  elapsedMs: number;
}

interface RunOutcome {
  steps: TraceStep[];
  results: SearchResult[];
}

/** Runs the query through the local index, timing each stage with performance.now(). */
function runQuery(rawQuery: string): RunOutcome {
  const steps: TraceStep[] = [];

  let t0 = performance.now();
  const parsed = rawQuery.trim();
  let t1 = performance.now();
  steps.push({
    id: "plan",
    label: "plan",
    detail: parsed ? `Search terms “${parsed}”` : "Empty query.",
    elapsedMs: t1 - t0,
  });

  t0 = performance.now();
  const rawResults = search(parsed, 5);
  t1 = performance.now();
  steps.push({
    id: "retrieve",
    label: "retrieve",
    detail: rawResults.length
      ? `Found ${rawResults.length} match${rawResults.length === 1 ? "" : "es"} in the local index.`
      : "No candidates found in the local index.",
    elapsedMs: t1 - t0,
  });

  t0 = performance.now();
  const ranked = [...rawResults].sort((a, b) => b.score - a.score);
  t1 = performance.now();
  steps.push({
    id: "rank",
    label: "rank",
    detail: ranked.length
      ? ranked.map((r, i) => `#${i + 1} ${r.title} (${r.score.toFixed(2)})`).join("   ")
      : "Nothing to rank.",
    elapsedMs: t1 - t0,
  });

  t0 = performance.now();
  const composed = ranked.length
    ? `Selected ${ranked.length} portfolio passage${ranked.length === 1 ? "" : "s"}.`
    : "No matching passages.";
  t1 = performance.now();
  steps.push({
    id: "compose",
    label: "compose",
    detail: composed,
    elapsedMs: t1 - t0,
  });

  return { steps, results: ranked };
}

export default function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function open() {
      if (!dialog || dialog.open || document.querySelector("dialog[open]")) return;
      dialog.showModal();
      inputRef.current?.focus();
    }

    function onKey(event: globalThis.KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (dialog?.open) dialog.close();
      else open();
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, open);
      if (dialog.open) dialog.close();
    };
  }, []);

  function updateSearch(value: string) {
    setQuery(value);
    setOutcome(value.trim() ? runQuery(value) : null);
  }

  function cycleFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("input, button, a[href], summary");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-title"
      className={styles.dialog}
      onClose={() => updateSearch("")}
      onKeyDown={cycleFocus}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <h2 id="search-title">Search the portfolio</h2>
          <button type="button" aria-label="Close command palette" onClick={() => dialogRef.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <label className={styles.field}>
          <SearchIcon size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            aria-label="Search projects, experience and skills"
            placeholder="Projects, experience, skills…"
            onChange={(event) => updateSearch(event.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <div className={styles.body}>
          {!outcome && (
            <>
              <h3 className={styles.caption}>Try a question</h3>
              <ul className={styles.suggestions}>
                {SUGGESTIONS.map((suggestion) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => {
                        updateSearch(suggestion);
                        inputRef.current?.focus();
                      }}
                    >
                      {suggestion}<ArrowDownRight size={16} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p role="status" className={outcome ? styles.caption : styles.visuallyHidden}>
            {outcome && (outcome.results.length ? `${outcome.results.length} matching passage${outcome.results.length === 1 ? "" : "s"}` : "No matching passages")}
          </p>
          {outcome && (
            <>
              {outcome.results.length ? (
                <ul className={styles.results}>
                  {outcome.results.map((result) => (
                    <li key={result.id}>
                      <a href={`#${result.section}`} onClick={() => dialogRef.current?.close()}>
                        <span className={styles.resultTop}>
                          <strong>{result.title}</strong>
                          <span>{SECTION_LABELS[result.section]} <ArrowDownRight size={14} aria-hidden="true" /></span>
                        </span>
                        <span className={styles.excerpt}>{result.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.empty}>Try a technology, a project name or a qualification.</p>
              )}
              <details className={styles.trace}>
                <summary>Search trace</summary>
                <ol>
                  {outcome.steps.map((step) => (
                    <li key={step.id}>
                      <strong>{step.label}</strong>
                      <span>{step.elapsedMs < .1 ? "<0.1" : step.elapsedMs.toFixed(1)} ms</span>
                      <p>{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </details>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
