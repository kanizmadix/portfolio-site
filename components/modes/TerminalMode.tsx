"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import portfolio from "@/data/portfolio";
import type { Project } from "@/data/portfolio";

// ── helpers ──────────────────────────────────────────────────────────────

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Case-insensitive fuzzy match: prefers a substring hit, falls back to an
 *  in-order subsequence match (so "magp" still finds "Multi-Agent AI Planner"). */
function fuzzyFindProject(query: string): Project | null {
  const q = normalize(query);
  if (!q) return null;

  let best: { project: Project; score: number } | null = null;

  for (const project of portfolio.projects) {
    const name = normalize(project.name);
    let score = -1;

    if (name.includes(q)) {
      score = 1000 - name.length;
    } else {
      let qi = 0;
      for (let i = 0; i < name.length && qi < q.length; i++) {
        if (name[i] === q[qi]) qi++;
      }
      if (qi === q.length) {
        score = 500 - name.length;
      }
    }

    if (score > -1 && (!best || score > best.score)) {
      best = { project, score };
    }
  }

  return best?.project ?? null;
}

function longestCommonPrefix(values: string[]): string {
  if (values.length === 0) return "";
  let prefix = values[0];
  for (const value of values.slice(1)) {
    let i = 0;
    while (i < prefix.length && i < value.length && prefix[i].toLowerCase() === value[i].toLowerCase()) {
      i++;
    }
    prefix = prefix.slice(0, i);
  }
  return prefix;
}

const CAT_PREFIX = "cat projects/";
const KNOWN_COMMANDS = [
  "help",
  "whoami",
  "ls projects",
  CAT_PREFIX,
  "skills --graph",
  "contact",
  "sudo hire kanishk",
];

function completeInput(current: string): string {
  const lower = current.toLowerCase();

  if (lower.startsWith(CAT_PREFIX)) {
    const partial = current.slice(CAT_PREFIX.length);
    const partialNorm = normalize(partial);
    const matches = portfolio.projects
      .map((p) => p.name)
      .filter((name) => normalize(name).startsWith(partialNorm));

    if (matches.length === 1) return `${CAT_PREFIX}${matches[0]}`;
    if (matches.length > 1) return `${CAT_PREFIX}${longestCommonPrefix(matches)}`;
    return current;
  }

  const matches = KNOWN_COMMANDS.filter((c) => c.startsWith(lower));
  if (matches.length === 1) return matches[0];
  if (matches.length > 1) return longestCommonPrefix(matches);
  return current;
}

function skillsGraphLines(): string[] {
  const order: string[] = [];
  const grouped = new Map<string, string[]>();

  for (const skill of portfolio.skills) {
    if (!grouped.has(skill.category)) {
      grouped.set(skill.category, []);
      order.push(skill.category);
    }
    grouped.get(skill.category)!.push(skill.name);
  }

  const lines: string[] = [];
  order.forEach((category, i) => {
    if (i > 0) lines.push("");
    lines.push(`${category}:`);
    lines.push(`  ${grouped.get(category)!.join(", ")}`);
  });
  return lines;
}

function contactLines(): string[] {
  const rows: [string, string | undefined][] = [
    ["Email", portfolio.email],
    ["GitHub", portfolio.github],
    ["LinkedIn", portfolio.linkedin],
    ["Medium", portfolio.medium],
  ];
  const present = rows.filter((row): row is [string, string] => !!row[1]);
  const width = Math.max(...present.map(([label]) => label.length)) + 1;
  return present.map(([label, value]) => `${(label + ":").padEnd(width + 1)}${value}`);
}

function hireEasterEgg(): string[] {
  return [
    "[sudo] password for visitor: ********",
    "Permission granted.",
    "",
    "Booting hiring.exe ...",
    `Loading ${portfolio.role} skill set ... done`,
    "Compiling project portfolio ... done",
    "Provisioning enthusiasm ... done",
    "",
    `${portfolio.name} is open to opportunities in Generative AI engineering.`,
    "",
    `Get in touch: ${portfolio.email}`,
  ];
}

const HELP_LINES = [
  "Available commands:",
  "  help                   Show this help message",
  "  whoami                 Display identity summary",
  "  ls projects            List all projects",
  "  cat projects/<name>    Show details for a project",
  "  skills --graph         List skills grouped by category",
  "  contact                Show contact information",
  "  sudo hire kanishk     ???",
];

function runCommand(raw: string): string[] {
  const trimmed = raw.trim();
  if (trimmed === "") return [];

  const lower = trimmed.toLowerCase();

  if (lower === "help") return HELP_LINES;
  if (lower === "whoami") return [portfolio.name, portfolio.role, portfolio.tagline];
  if (lower === "ls projects") return portfolio.projects.map((p) => p.name);

  if (lower.startsWith(CAT_PREFIX)) {
    const query = trimmed.slice(CAT_PREFIX.length).trim();
    const project = fuzzyFindProject(query);
    if (!project) {
      return [`cat: projects/${query}: No such file or directory`];
    }
    return [
      project.name,
      "",
      project.description,
      "",
      `tech: ${project.tech.join(", ")}`,
      `link: ${project.link}`,
    ];
  }

  if (lower === "skills --graph") return skillsGraphLines();
  if (lower === "contact") return contactLines();
  if (lower === "sudo hire kanishk") return hireEasterEgg();

  return [`command not found: ${trimmed}. Type 'help'.`];
}

// ── component ────────────────────────────────────────────────────────────

interface Entry {
  id: number;
  kind: "banner" | "input" | "output";
  text: string;
}

const PROMPT_HOST = `${(portfolio.name.split(" ")[0] || "guest").toLowerCase()}@portfolio`;

export default function TerminalMode() {
  const prefersReduced = useReducedMotion();
  const nextId = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: -1, kind: "banner", text: `Portfolio Terminal — type 'help' to get started.` },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  const appendEntry = useCallback((kind: Entry["kind"], text: string) => {
    nextId.current += 1;
    // Capture as a plain value, not a read of the ref inside the updater —
    // when appendEntry is called twice synchronously (input then output),
    // both setEntries updaters would otherwise run after the ref has already
    // been incremented twice, reading the same final value for both entries
    // and producing a duplicate React key.
    const id = nextId.current;
    setEntries((prev) => [...prev, { id, kind, text }]);
  }, []);

  const submit = useCallback(() => {
    const raw = inputValue;
    const trimmed = raw.trim();

    appendEntry("input", raw);

    if (trimmed !== "") {
      setCmdHistory((h) => [...h, trimmed]);
      const output = runCommand(raw);
      if (output.length > 0) {
        appendEntry("output", output.join("\n"));
      }
    }

    setHistoryIndex(null);
    setDraft("");
    setInputValue("");
  }, [inputValue, appendEntry]);

  const navigateHistory = useCallback(
    (direction: -1 | 1) => {
      if (cmdHistory.length === 0) return;

      if (direction === -1) {
        if (historyIndex === null) {
          setDraft(inputValue);
          const idx = cmdHistory.length - 1;
          setHistoryIndex(idx);
          setInputValue(cmdHistory[idx]);
        } else if (historyIndex > 0) {
          const idx = historyIndex - 1;
          setHistoryIndex(idx);
          setInputValue(cmdHistory[idx]);
        }
      } else {
        if (historyIndex === null) return;
        if (historyIndex < cmdHistory.length - 1) {
          const idx = historyIndex + 1;
          setHistoryIndex(idx);
          setInputValue(cmdHistory[idx]);
        } else {
          setHistoryIndex(null);
          setInputValue(draft);
        }
      }
    },
    [cmdHistory, historyIndex, inputValue, draft]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.nativeEvent.isComposing) return;
      if (e.key === "ArrowUp") {
        e.preventDefault();
        navigateHistory(-1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        navigateHistory(1);
      } else if (e.key === "Tab" && !e.shiftKey && inputValue.trim()) {
        const completion = completeInput(inputValue);
        if (completion && completion !== inputValue) {
          e.preventDefault();
          setInputValue(completion);
        }
      }
    },
    [inputValue, navigateHistory]
  );

  return (
    <main
      aria-labelledby="terminal-title"
      className="flex h-[calc(100dvh-var(--mast-height))] min-h-64 flex-col bg-[#15251f] font-mono text-sm text-[#f5f1e8]"
    >
      <div className="border-b border-[#647468] px-5 py-4 sm:px-8">
        <h1 id="terminal-title" className="text-base text-[#edc594]">{PROMPT_HOST} — terminal</h1>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-label="Command history and output"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 leading-relaxed [overflow-wrap:anywhere] sm:px-8"
      >
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            initial={prefersReduced ? undefined : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-1.5"
          >
            {entry.kind === "input" ? (
              <div>
                <span className="text-[#afd6be]">{PROMPT_HOST}</span>
                <span className="text-[#bcc8b9]">:~$ </span>
                <span>{entry.text}</span>
              </div>
            ) : (
              <pre className={`whitespace-pre-wrap font-mono ${entry.kind === "banner" ? "text-[#bcc8b9]" : "text-[#f5f1e8]"}`}>
                {entry.text}
              </pre>
            )}
          </motion.div>
        ))}
      </div>

      <form
        className="border-t border-[#647468] px-5 py-3 sm:px-8"
        onSubmit={(event) => { event.preventDefault(); submit(); }}
      >
        <div className="flex items-center gap-2">
          <label htmlFor="terminal-command" className="shrink-0 text-[#afd6be]">
            <span className="hidden sm:inline">{PROMPT_HOST}</span>:~$
          </label>
          <input
            id="terminal-command"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            enterKeyHint="go"
            aria-label="Terminal command input"
            className="min-h-11 min-w-0 flex-1 bg-transparent px-2 text-base text-[#f5f1e8] caret-[#edc594] focus-visible:outline-2 focus-visible:outline-[#edc594]"
          />
          <button type="submit" className="min-h-11 cursor-pointer border border-[#9caf9d] px-4 text-[#f5f1e8] hover:bg-[#2a4034]">
            Run
          </button>
        </div>
      </form>
    </main>
  );
}
