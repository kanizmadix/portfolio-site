"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Asterisk, Plus, Workflow } from "lucide-react";
import { caseStudies, caseStudyPath, type CaseStudy } from "@/data/case-studies";
import portfolio, { type Project } from "@/data/portfolio";
import { deriveArchitecture } from "@/lib/architecture";
import { artwork } from "./ProjectArtwork";
import styles from "./work.module.css";

const ArchitectureDiagram = dynamic(() => import("@/components/ui/ArchitectureDiagram"), {
  ssr: false,
});

const featuredProjects = caseStudies.flatMap(study => {
  const project = portfolio.projects.find(project => project.name === study.projectName);
  return project ? [{ project, study }] : [];
});

const moreProjects = portfolio.projects.filter(project =>
  !featuredProjects.some(featured => featured.project === project),
);

function FeaturedProjectTile({ project, study }: { project: Project; study: CaseStudy }) {
  const { screenshot } = study;
  return (
    <article className={`${styles.tile} ${styles.featuredTile}`}
      style={{ "--tile-accent": study.accent, "--tile-surface": study.surface } as CSSProperties}>
      <div>
        <p className={styles.featuredCategory}>{study.category}</p>
        <h3 className={styles.featuredTitle}>
          <a href={project.link} aria-label={study.projectLinkLabel}>
            {project.name}<ArrowUpRight aria-hidden="true" />
          </a>
        </h3>
      </div>
      <div className={styles.screenshot}>
        <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + screenshot.src}
          data-wide={screenshot.width / screenshot.height > 1.7 ? "" : undefined}
          alt={screenshot.alt} width={screenshot.width} height={screenshot.height} />
      </div>
      <p className={`${styles.steps} ${styles.featuredSteps}`}>{study.workflow}</p>
      <Link href={caseStudyPath(study.slug)} className={styles.caseLink}
        aria-label={`Read case study for ${project.name}`}>
        Read case study <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </article>
  );
}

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
      <h4 className={styles.title}>
        <a href={project.link}>{project.name}<ArrowUpRight aria-hidden="true" /></a>
      </h4>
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
        <div className={`${styles.index} ${styles.featuredIndex}`}>
          {featuredProjects.map(({ project, study }) => (
            <FeaturedProjectTile key={study.slug} project={project} study={study} />
          ))}
        </div>
        <section className={styles.moreProjects} aria-labelledby="more-projects-heading">
          <h3 id="more-projects-heading" className={styles.moreHeading}>More projects</h3>
          <div className={styles.index}>
            {moreProjects.map(project => (
              <ProjectTile key={project.name} project={project} onOpen={() => setActive(project)} />
            ))}
          </div>
        </section>
        <p className={styles.intro}>Claude-powered projects run locally with your own API key. Each repository includes setup instructions.</p>
      </div>
      {active && <ArchitectureDiagram project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
