"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Asterisk, Plus, Workflow } from "lucide-react";
import portfolio, { type Project } from "@/data/portfolio";
import { deriveArchitecture } from "@/lib/architecture";
import { artwork } from "./ProjectArtwork";
import styles from "./work.module.css";

const ArchitectureDiagram = dynamic(() => import("@/components/ui/ArchitectureDiagram"), {
  ssr: false,
});

function ProjectTile({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const tile = useRef<HTMLElement>(null);
  const { scene: Scene, color } = artwork[project.name] ?? { scene: Workflow, color: "#b9b7c9" };
  const { nodes } = deriveArchitecture(project);

  useEffect(() => {
    const element = tile.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-visible", entry.isIntersecting);
    }, { threshold: .35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function replay() {
    const animations = tile.current?.querySelector("svg[data-scene]")?.getAnimations({ subtree: true });
    animations?.forEach(animation => {
      if (animation.playState === "finished") animation.play();
    });
  }

  return (
    <article ref={tile} className={styles.tile} style={{ "--tile": color } as CSSProperties}
      onPointerEnter={replay} onFocus={replay}>
      <h3 className={styles.title}>
        <a href={project.link}>{project.name}<ArrowUpRight aria-hidden="true" /></a>
      </h3>
      <svg className={styles.art} data-scene={project.name} viewBox="0 0 360 190" aria-hidden="true">
        <Scene />
      </svg>
      <p className={styles.steps}>{nodes.map(node => node.label).join(" → ")}</p>
      <button className={styles.open} type="button" aria-haspopup="dialog"
        onClick={event => {
          event.currentTarget.focus({ preventScroll: true });
          onOpen();
        }}
        aria-label={`How it works — view architecture for ${project.name}`}>
        How it works <Plus aria-hidden="true" size={19} />
      </button>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <section id="projects" aria-labelledby="projects-heading" className={styles.work}>
      <div className={styles.container}>
        <h2 id="projects-heading" className={styles.heading}><Asterisk aria-hidden="true" />Projects</h2>
        <div className={styles.index}>
          {portfolio.projects.map(project => (
            <ProjectTile key={project.name} project={project} onOpen={() => setActive(project)} />
          ))}
        </div>
        <p className={styles.intro}>Claude-powered projects run locally with your own API key. Each repository includes setup instructions.</p>
      </div>
      {active && <ArchitectureDiagram project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
