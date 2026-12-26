import Image from "next/image";
import { credentials } from "@/data/credentials";
import portfolio from "@/data/portfolio";
import cards from "./credentials.module.css";
import styles from "./profile.module.css";

const credentialDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

const stats = [
  { value: "1+", label: "Years at AIVAR" },
  { value: portfolio.projects.length, label: "Projects featured" },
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
        <section aria-labelledby="certifications" className={cards.certifications}>
          <h3 id="certifications" className={styles.subheading}>Certifications</h3>
          <ul className={cards.grid}>
            {credentials.map(({ title, issuer, image, issuerLogo, relevance, issued, expires, url }) => (
              <li key={title} className={cards.card}>
                <div className={cards.artwork} data-logo={issuerLogo} data-image={image}>
                  <Image
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/credentials/${image}`}
                    alt={issuerLogo ? `${issuer} logo` : ""}
                    fill
                    unoptimized
                  />
                </div>
                <div>
                  <p className={cards.issuer}>{issuer}</p>
                  <h4>{title}</h4>
                  <p className={cards.relevance}>{relevance}</p>
                  {url && issued && expires && (
                    <div className={cards.verification}>
                      <span>
                        Issued <time dateTime={issued}>{credentialDate.format(new Date(issued))}</time>
                        {" · "}Expires <time dateTime={expires}>{credentialDate.format(new Date(expires))}</time>
                      </span>
                      <a href={url} aria-label={`Verify ${title} on Credly`}>Verify on Credly</a>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
        <div>
          <h3 className={styles.subheading}>Education</h3>
          <ul className={`${styles.education} ${cards.grid}`}>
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
    </section>
  );
}
