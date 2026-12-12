"use client";

import { useState } from "react";
import { LayoutGrid, Share2 } from "lucide-react";
import KnowledgeGraph from "@/components/ui/KnowledgeGraph";
import portfolio, { type SkillItem } from "@/data/portfolio";
import styles from "./profile.module.css";

const groups: { category: SkillItem["category"]; label: string; additional?: string[] }[] = [
  { category: "AI/ML", label: "AI & agent engineering", additional: ["Anthropic"] },
  { category: "Cloud", label: "Cloud infrastructure", additional: ["Docker"] },
  { category: "Data", label: "Data & analytics" },
  { category: "Frameworks", label: "Frameworks & libraries" },
  { category: "Programming", label: "Programming" },
];

export default function Skills() {
  const [view, setView] = useState<"grid" | "graph">("grid");

  return (
    <section id="skills" aria-labelledby="skills-title" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <h2 id="skills-title" className={styles.title}>Skills</h2>
          <div className={styles.switcher} role="group" aria-label="Skills view">
            <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
              <LayoutGrid size={16} aria-hidden="true" /> Grid
            </button>
            <button type="button" aria-pressed={view === "graph"} onClick={() => setView("graph")}>
              <Share2 size={16} aria-hidden="true" /> Graph
            </button>
          </div>
        </div>
        {view === "graph" ? (
          <div className={styles.graph}><KnowledgeGraph /></div>
        ) : (
          <div className={styles.skills}>
            {groups.map(({ category, label, additional = [] }) => (
              <div key={category} className={styles.skillRow}>
                <h3>{label}</h3>
                <ul className={styles.skillList}>
                  {portfolio.skills.filter((skill) => skill.category === category)
                    .map((skill) => skill.name).concat(additional)
                    .map((name) => <li key={name}>{name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
