import { Plus } from "lucide-react";
import portfolio from "@/data/portfolio";
import styles from "./profile.module.css";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={styles.section}>
      <div className={styles.inner}>
        <h2 id="experience-title" className={styles.title}>Experience</h2>
        <div className={styles.roles}>
          {portfolio.experience.map((item, index) => (
            <details key={item.title} open={index === 0} className={styles.role}>
              <summary>
                <span className={styles.period}>{item.period}</span>
                <span className={styles.roleHeading}>
                  <span className={styles.roleTitle}>{item.title}</span>
                  <span className={styles.company}>{item.company}</span>
                </span>
                <Plus className={styles.expand} aria-hidden="true" size={20} strokeWidth={1.5} />
              </summary>
              <div className={styles.roleBody}>
                <p className={styles.meta}>{item.type} · {item.location}</p>
                <ul className={styles.bullets}>
                  {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
                <ul className={styles.techList} aria-label="Skills used">
                  {item.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
