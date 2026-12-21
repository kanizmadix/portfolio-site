import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import portfolio, { portfolioUrl } from "@/data/portfolio";
import { caseStudies, caseStudyPath } from "@/data/case-studies";
import { deriveArchitecture } from "@/lib/architecture";
import CopyCaseStudyLink from "./CopyCaseStudyLink";
import ArchitectureButton from "./ArchitectureButton";
import styles from "./case-study.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

function getCaseStudy(slug: string) {
  const study = caseStudies.find((item) => item.slug === slug);
  const project = portfolio.projects.find((item) => item.name === study?.projectName);
  if (!study || !project) notFound();

  return {
    study,
    project,
    url: new URL(`.${caseStudyPath(study.slug)}`, portfolioUrl).href,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { study, project, url } = getCaseStudy(slug);
  const title = `${project.name} case study | ${portfolio.name}`;
  const image = {
    url: new URL(`.${study.screenshot.src}`, portfolioUrl).href,
    width: study.screenshot.width,
    height: study.screenshot.height,
    alt: study.screenshot.alt,
  };

  return {
    title,
    description: study.lead,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: study.lead,
      url,
      siteName: portfolio.name,
      type: "article",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: study.lead, images: [image] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const { study, project, url } = getCaseStudy(slug);
  const { nodes } = deriveArchitecture(project);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const homeProjects = `${basePath}/?mode=pro#projects`;
  const screenshotSrc = basePath + study.screenshot.src;

  return (
    <>
      <a className="skip-link" href="#case-study">Skip to case study</a>
      <header className={styles.header}>
        <nav className={styles.headerInner} aria-label="Case study navigation">
          <a className="wordmark" href={`${basePath}/?mode=pro`}>
            <span aria-hidden="true" className="monogram">ks<span>.</span></span>
            <span>{portfolio.name}</span>
          </a>
          <a className={styles.backLink} href={homeProjects}>
            <ArrowLeft size={17} aria-hidden="true" /> All projects
          </a>
        </nav>
      </header>
      <main
        id="case-study"
        tabIndex={-1}
        className={styles.main}
        style={{ "--case-accent": study.accent, "--case-surface": study.surface } as CSSProperties}
      >
        <article aria-labelledby="case-title">
          <header className={styles.intro}>
            <p className={styles.category}>{study.category}</p>
            <h1 id="case-title">{project.name}</h1>
            <p className={styles.lead}>{study.lead}</p>
            <div className={styles.actions}>
              <a className={styles.primaryLink} href={project.link}>
                {study.projectLinkLabel} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className={styles.secondaryLink} href={study.repository}>
                Source code <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <CopyCaseStudyLink url={url} />
            </div>
          </header>

          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                src={screenshotSrc}
                alt={study.screenshot.alt}
                width={study.screenshot.width}
                height={study.screenshot.height}
              />
            </div>
            <figcaption>
              <span>{study.screenshot.caption}</span>
              <a href={screenshotSrc}>View full screenshot <ArrowUpRight size={15} aria-hidden="true" /></a>
            </figcaption>
          </figure>

          <div className={styles.story}>
            <section aria-labelledby="challenge-heading">
              <h2 id="challenge-heading">The challenge</h2>
              <p>{study.challenge}</p>
            </section>
            <section aria-labelledby="approach-heading">
              <h2 id="approach-heading">What I built</h2>
              <p>{study.approach}</p>
            </section>
          </div>

          <section className={styles.architecture} aria-labelledby="architecture-heading">
            <div className={styles.sectionHeader}>
              <h2 id="architecture-heading">How it works</h2>
              <ArchitectureButton project={project} />
            </div>
            <ol className={styles.steps}>
              {nodes.map(({ id, label, note }) => (
                <li key={id}>
                  <h3>{label}</h3>
                  <p>{note}</p>
                </li>
              ))}
            </ol>
            <ul className={styles.tech} aria-label="Technologies">
              {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        </article>

        <nav className={styles.more} aria-labelledby="more-case-studies">
          <h2 id="more-case-studies">More case studies</h2>
          <ul>
            {caseStudies.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug}>
                <Link href={caseStudyPath(item.slug)}>{item.projectName} <ArrowRight size={19} aria-hidden="true" /></Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}
