import { ArrowUpRight } from "lucide-react";
import portfolio from "@/data/portfolio";
import styles from "./work.module.css";

export default function Publications() {
  return (
    <section id="publications" aria-labelledby="publications-heading" className={styles.writing}>
      <div className={`${styles.container} ${styles.writingGrid}`}>
        <header>
          <h2 id="publications-heading" className={styles.heading}>Publications</h2>
          <a href={portfolio.medium} className={styles.mediumLink}>
            Medium profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>
        <ul className={styles.readingList}>
          {portfolio.publications.map((publication) => {
            const related = portfolio.projects.find((project) => project.name === publication.relatedProject);
            return (
              <li key={publication.title}>
                <h3>{publication.title}</h3>
                {related && (
                  <p>Related project <a href={related.link}>{related.name} <ArrowUpRight size={14} aria-hidden="true" /></a></p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
