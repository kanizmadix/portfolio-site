"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Waypoints } from "lucide-react";
import portfolio, { type Project } from "@/data/portfolio";
import styles from "./work.module.css";

const ArchitectureDiagram = dynamic(() => import("@/components/ui/ArchitectureDiagram"), {
  ssr: false,
});

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" aria-labelledby="projects-heading" className={styles.work}>
      <div className={styles.container}>
        <header className={styles.projectHeader}>
          <h2 id="projects-heading" className={styles.heading}>Projects</h2>
          <p className={styles.intro}>
            The Claude-powered projects run locally. Each repository includes setup
            instructions for using your own <code>ANTHROPIC_API_KEY</code>.
          </p>
        </header>

        <div className={styles.index}>
          {portfolio.projects.map((project) => {
            const featured = project.name === "Multi-Agent AI Planner";
            return (
              <article key={project.name} className={featured ? styles.feature : styles.entry}>
                <div className={styles.projectText}>
                  <h3 className={styles.title}>
                    <a href={project.link}>
                      {project.name}<ArrowUpRight aria-hidden="true" />
                    </a>
                  </h3>
                  <p className={styles.description}>{project.description}</p>
                  <ul aria-label="Technologies" className={styles.tech}>
                    {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                  <button
                    type="button"
                    className={styles.architecture}
                    onClick={() => setActiveProject(project)}
                    aria-haspopup="dialog"
                    aria-label={`View architecture diagram for ${project.name}`}
                  >
                    <Waypoints size={16} aria-hidden="true" /> View architecture
                  </button>
                </div>
                {featured && (
                  <figure className={styles.flow}>
                    <figcaption>Agent orchestration</figcaption>
                    <ol>
                      {["Planner", "Executor", "Validator"].map((stage) => (
                        <li key={stage}><span aria-hidden="true" />{stage}</li>
                      ))}
                    </ol>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <ArchitectureDiagram project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}
