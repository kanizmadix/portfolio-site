"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Award, BookOpen, BriefcaseBusiness, FolderGit2 } from "lucide-react";
import { credentials } from "@/data/credentials";
import portfolio from "@/data/portfolio";
import { caseStudies, caseStudyPath } from "@/data/case-studies";
import { aws, groups, serviceList, SkillMark } from "./skillCatalog";
import styles from "./knowledge.module.css";

const kinds = {
  Area: null,
  Skill: null,
  Project: FolderGit2,
  Role: BriefcaseBusiness,
  Credential: Award,
  Writing: BookOpen,
};

type Node = { label: string; kind: keyof typeof kinds; href?: string; detail?: string };

function buildGraph() {
  const nodes = new Map<string, Node>();
  const adjacent = new Map<string, Set<string>>();

  function add(node: Node, related: string[]) {
    nodes.set(node.label, node);
    if (!adjacent.has(node.label)) adjacent.set(node.label, new Set());
    for (const other of related) {
      if (!nodes.has(other)) continue;
      adjacent.get(node.label)?.add(other);
      adjacent.get(other)?.add(node.label);
    }
  }

  for (const group of groups) {
    add({ label: group.title, kind: "Area", detail: group.detail }, []);
    for (const skill of portfolio.skills.filter(item => item.category === group.category)) {
      add({ label: skill.name, kind: "Skill", detail: skill.name === aws ? serviceList : undefined }, [group.title]);
    }
  }

  const concepts: Record<string, string[]> = {
    "SQL Assistant": ["SQL", "Generative AI"],
    "Multi-Agent AI Planner": ["AI Agents", "Agentic Workflows", "Multi-Agent Orchestration"],
    "RAG Document Q&A": ["RAG", "LLM Pipelines"],
    "AI Résumé Generator": ["Generative AI"],
    OpenTrails: ["Generative AI"],
  };

  for (const project of portfolio.projects) {
    const study = caseStudies.find(item => item.projectName === project.name);
    const href = study ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + caseStudyPath(study.slug) : project.link;
    const related = portfolio.skills.filter(skill =>
      project.tech.some(tech => skill.name.toLowerCase() === tech.toLowerCase())
    ).map(skill => skill.name);
    add({ label: project.name, kind: "Project", href, detail: project.description },
      [...related, ...(concepts[project.name] ?? [])]);
  }

  for (const role of portfolio.experience) {
    const related = role.skills.map(name => {
      if (name.startsWith("AWS")) return aws;
      if (name === "IDP") return "Intelligent Document Processing";
      return name;
    });
    add({ label: role.title + " · " + role.company, kind: "Role", href: "#experience", detail: role.period }, related);
  }

  for (const { title: label, relevance, skills, url } of credentials) {
    const related = [...(skills ?? [])];
    if (label.includes("AWS")) related.push(aws);
    if (label.includes("Claude")) related.push("Anthropic Claude");
    if (/GenAI|Generative AI/.test(label)) related.push("Generative AI");
    if (label.includes("Python")) related.push("Python");
    if (label.includes("Analytics")) related.push("Data & analytics");
    add({ label, kind: "Credential", href: url ?? "#certifications", detail: relevance }, related);
  }
  for (const publication of portfolio.publications) {
    add({ label: publication.title, kind: "Writing", href: "#publications" },
      [publication.relatedProject ?? "Data & analytics"]);
  }
  return { nodes, adjacent };
}

const { nodes, adjacent } = buildGraph();
const connected = Array.from(nodes.values()).filter(node => adjacent.get(node.label)?.size);

function NodeMark({ node }: { node: Node }) {
  const Icon = kinds[node.kind] ?? groups.find(group => group.title === node.label)?.icon;
  return Icon ? <Icon size={20} aria-hidden="true" /> : <SkillMark name={node.label} />;
}

export default function KnowledgeGraph() {
  const [selection, setSelection] = useState(aws);
  const hub = useRef<HTMLDivElement>(null);
  const current = nodes.get(selection)!;
  const neighbors = connected.filter(item => adjacent.get(selection)?.has(item.label));
  return (
    <div className={styles.explorer}>
      <label htmlFor="graph-node">Explore connections</label>
      <select id="graph-node" value={selection} onChange={event => setSelection(event.target.value)}>
        {Object.keys(kinds).map(kind => (
          <optgroup key={kind} label={kind}>
            {connected.filter(item => item.kind === kind).map(item => (
              <option key={item.label}>{item.label}</option>
            ))}
          </optgroup>
        ))}
      </select>
      <div className={styles.tree}>
        <div ref={hub} tabIndex={-1} className={styles.hub} aria-live="polite" aria-atomic="true">
          <NodeMark node={current} />
          <h3>{current.label}</h3>
          {current.detail && <p>{current.detail}</p>}
          <span>{neighbors.length} {neighbors.length === 1 ? "connection" : "connections"}</span>
          {current.href && <a href={current.href}>View {current.kind.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
        <ul aria-label={`Connections for ${selection}`}>
          {neighbors.map(item => (
            <li key={item.label}>
              <button type="button" onClick={() => {
                setSelection(item.label);
                hub.current?.focus();
              }}>
                <NodeMark node={item} />
                <span><small>{item.kind}</small>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
