import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import portfolio from "@/data/portfolio";
import ExtractProfile from "./ExtractProfile";

export default function Hero() {
  const lastSpace = portfolio.role.lastIndexOf(" ");
  return (
    <section aria-labelledby="intro-title" className="cover">
      <div className="cover-inner">
        <div className="cover-copy">
          <p className="cover-byline"><span aria-hidden="true" />{portfolio.name} &nbsp;/&nbsp; Portfolio</p>
          <h1 id="intro-title">{portfolio.role.slice(0, lastSpace)}<br /><em>{portfolio.role.slice(lastSpace + 1)}.</em></h1>
          <p className="cover-deck">{portfolio.tagline}</p>
          <div className="cover-actions">
            <a className="primary-link" href="#projects">Explore projects <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="text-link" href={portfolio.github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portrait-frame">
          <Image src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/kanishk.webp"}
            alt="Kanishk S seated at a candlelit table" width={1100} height={1467}
            sizes="(max-width: 700px) 90vw, 440px" preload className="cover-portrait" />
        </div>
        <div className="cover-credits">
          <dl>
            <div><dt>Based in</dt><dd>{portfolio.location}</dd></div>
            <div><dt>Currently at</dt><dd>{portfolio.experience[0].company}</dd></div>
          </dl>
          <ExtractProfile />
        </div>
      </div>
    </section>
  );
}
