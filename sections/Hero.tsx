import Image from "next/image";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import portfolio from "@/data/portfolio";
import ExtractProfile from "./ExtractProfile";

function LightTrails() {
  return (
    <svg className="light-trails" viewBox="0 0 1440 270" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="trail-ink">
          <stop stopColor="#bf7950" stopOpacity=".2" />
          <stop offset=".36" stopColor="#ffdda6" />
          <stop offset=".64" stopColor="#bb865c" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffd59b" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#trail-ink)" strokeWidth=".8">
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} pathLength="1" opacity={i % 6 === 0 ? .65 : .26}
            d={`M-40 ${80+i*5} C320 ${430-i*8} 525 ${-60+i*14} 905 ${179+i*2} S1260 ${220-i*7} 1490 ${45+i*6}`} />
        ))}
      </g>
    </svg>
  );
}

export default function Hero() {
  const [firstName, initial] = portfolio.name.split(" ");
  return (
    <section aria-labelledby="intro-title" className="cover">
      <div className="cover-inner">
        <div className="portrait-crop">
          <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/kanishk.webp"}
            alt="Kanishk S seated at a candlelit table" width={1100} height={1467}
            preload className="cover-portrait" />
        </div>
        <div className="cover-copy">
          <p className="cover-byline"><MapPin size={15} aria-hidden="true" />{portfolio.location}</p>
          <h1 id="intro-title">{firstName} <em>{initial}.</em></h1>
          <p className="cover-role">{portfolio.role} <span>at {portfolio.experience[0].company}</span></p>
          <p className="cover-deck">I build AI systems on AWS that turn complex documents into structured data and answer questions with sources.</p>
          <div className="cover-actions">
            <a className="primary-link" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="social" href={portfolio.github} aria-label="GitHub"><FaGithub size={20} aria-hidden="true" /></a>
            <a className="social" href={portfolio.linkedin} aria-label="LinkedIn"><FaLinkedinIn size={19} aria-hidden="true" /></a>
            <a className="social" href={"mailto:" + portfolio.email} aria-label="Email Kanishk"><Mail size={20} aria-hidden="true" /></a>
          </div>
        </div>
        <ExtractProfile />
      </div>
      <LightTrails />
    </section>
  );
}
