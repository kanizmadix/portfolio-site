"use client";

import { useState } from "react";
import { LayoutGrid, Share2 } from "lucide-react";
import KnowledgeGraph from "@/components/ui/KnowledgeGraph";
import portfolio from "@/data/portfolio";
import styles from "./profile.module.css";

import { aws, groups, serviceList, SkillMark } from "@/components/ui/skillCatalog";
import skillStyles from "./skills.module.css";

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
            {groups.map(({ category, title, detail }) => (
              <div key={category} className={styles.skillRow}>
                <div>
                  <h3>{title}</h3>
                  <p className={skillStyles.detail}>{detail}</p>
                </div>
                <ul className={styles.skillList}>
                  {portfolio.skills.filter(skill => skill.category === category).map(({ name }) => (
                    <li key={name} className={skillStyles.skill}>
                      <SkillMark name={name} />
                      <span>{name}{name === aws && <small>{serviceList}</small>}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
