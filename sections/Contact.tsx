import { ArrowUpRight } from "lucide-react";
import portfolio from "@/data/portfolio";
import styles from "./profile.module.css";

const networks = [
  { label: "GitHub", url: portfolio.github },
  { label: "LinkedIn", url: portfolio.linkedin },
  { label: "Medium", url: portfolio.medium },
].filter(({ url }) => url);

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className={styles.contact}>
      <div className={styles.inner}>
        <div className={styles.contactContent}>
          <div>
            <h2 id="contact-title" className={styles.title}>Let’s work together.</h2>
            <p>Open to GenAI roles, freelance projects, and research collaborations.</p>
          </div>
          <a href={`mailto:${portfolio.email}`} className={styles.email}>
            {portfolio.email}<ArrowUpRight aria-hidden="true" size={23} />
          </a>
        </div>
        <div className={styles.contactFoot}>
          <p>{portfolio.name} <span>·</span> {portfolio.location}</p>
          <ul>
            {networks.map(({ label, url }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {label}<ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
