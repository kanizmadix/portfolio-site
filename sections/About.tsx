import portfolio from "@/data/portfolio";
import styles from "./profile.module.css";

const stats = [
  { value: "1+", label: "Years at AIVAR" },
  { value: `${portfolio.projects.length}+`, label: "AI projects shipped" },
  { value: "8.9", label: "Undergraduate CGPA" },
  { value: portfolio.certifications.length, label: "Certifications" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="about-title" className={styles.title}>Profile</h2>
          <div>
            <p className={styles.statement}>
              I design and ship <em>LLM-powered systems</em> on AWS.
            </p>
            <p className={styles.bio}>{portfolio.bio}</p>
          </div>
        </div>
        <dl className={styles.facts}>
          {stats.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.credentials}>
          <div>
            <h3 className={styles.subheading}>Certifications</h3>
            <ul className={styles.certList}>
              {portfolio.certifications.map((credential) => (
                <li key={credential}>{credential}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.subheading}>Education</h3>
            <ul className={styles.education}>
              {portfolio.education.map((item) => (
                <li key={item.degree}>
                  <h4>{item.degree}</h4>
                  <p>{item.institution}</p>
                  <p className={styles.meta}>{item.location} · {item.period}</p>
                  <p className={styles.eduStatus}>
                    {item.inProgress ? "In progress" : item.cgpa && `CGPA ${item.cgpa}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
