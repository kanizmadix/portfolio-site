import Image from "next/image";
import { ArrowDown, Mail, MapPin, Sparkle } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import portfolio from "@/data/portfolio";
import ExtractProfile from "./ExtractProfile";

export default function Hero() {
  return (
    <section aria-labelledby="intro-title" className="cover">
      <div className="cover-inner">
        <div className="cover-copy">
          <p className="cover-byline"><MapPin size={16} aria-hidden="true" />{portfolio.location}</p>
          <h1 id="intro-title">Hi, I’m <em>{portfolio.name}.</em></h1>
          <p className="cover-role">{portfolio.role} at {portfolio.experience[0].company}</p>
          <p className="cover-deck">{portfolio.tagline}</p>
          <div className="cover-actions">
            <a className="primary-link" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="social" href={portfolio.github} aria-label="GitHub"><FaGithub size={21} aria-hidden="true" /></a>
            <a className="social" href={portfolio.linkedin} aria-label="LinkedIn"><FaLinkedinIn size={20} aria-hidden="true" /></a>
            <a className="social" href={"mailto:" + portfolio.email} aria-label="Email Kanishk"><Mail size={21} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portrait-stack">
          <div className="portrait-frame">
            <div className="portrait-crop">
              <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/kanishk.webp"}
                alt="Kanishk S seated at a candlelit table" width={1100} height={1467}
                sizes="(max-width: 700px) 62vw, 320px" preload className="cover-portrait" />
            </div>
            <ExtractProfile />
          </div>
          <Sparkle className="portrait-star" aria-hidden="true" strokeWidth={1.4} />
          <Sparkle className="portrait-star small" aria-hidden="true" strokeWidth={1.4} />
        </div>
      </div>
    </section>
  );
}
