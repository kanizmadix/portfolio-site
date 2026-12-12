import portfolio from "@/data/portfolio";

function groupSkills() {
  const order: string[] = [];
  const grouped = new Map<string, string[]>();

  for (const skill of portfolio.skills) {
    if (!grouped.has(skill.category)) {
      grouped.set(skill.category, []);
      order.push(skill.category);
    }
    grouped.get(skill.category)!.push(skill.name);
  }

  return order.map((category) => ({ category, skills: grouped.get(category)! }));
}

export default function PaperMode() {
  const skillGroups = groupSkills();
  const currentRole = portfolio.experience[0];
  const affiliationLine = currentRole
    ? `${currentRole.title}, ${currentRole.company} — ${portfolio.location}`
    : portfolio.location;
  const footnoteLinks = [
    { label: portfolio.email, href: `mailto:${portfolio.email}` },
    { label: "GitHub", href: portfolio.github },
    { label: "LinkedIn", href: portfolio.linkedin },
    { label: "Medium", href: portfolio.medium },
  ].filter(({ href }) => href);

  return (
    <main aria-labelledby="paper-name" className="min-h-screen bg-[#f5f1e8] text-[#182722]">
      <article className="mx-auto max-w-[46rem] px-5 py-12 font-serif sm:px-10 sm:py-20">
        <header className="mb-10 border-b border-black/10 pb-8 text-center">
          <h1 id="paper-name" className="text-[1.9rem] font-semibold tracking-tight sm:text-4xl">{portfolio.name}</h1>
          <p className="mt-2 text-base italic opacity-75 sm:text-lg">{portfolio.role}</p>
          <p className="mt-4 text-sm text-[#565b54]">{affiliationLine}</p>
          {footnoteLinks.length > 0 && (
            <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-4 text-sm text-[#69402b]">
              {footnoteLinks.map(({ label, href }) => (
                <li key={href}>
                  <a className="inline-flex min-h-10 items-center underline underline-offset-4" href={href}>{label}</a>
                </li>
              ))}
            </ul>
          )}
        </header>

        <section className="mb-10">
          <h2 className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">Abstract</h2>
          <p className="text-[15px] leading-relaxed">{portfolio.bio}</p>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">1. Skills</h2>
          {skillGroups.map(({ category, skills }, i) => (
            <div key={category} className="mb-3">
              <h3 className="text-[15px] font-semibold">
                1.{i + 1} {category}
              </h3>
              <p className="text-[15px] leading-relaxed">{skills.join(", ")}</p>
            </div>
          ))}
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">2. Experience</h2>
          {portfolio.experience.map((exp, i) => (
            <div key={`${exp.company}-${exp.period}`} className="mb-6">
              <h3 className="text-[15px] font-semibold">
                2.{i + 1} {exp.title}, {exp.company}
              </h3>
              <p className="mb-2 text-xs italic text-[#565b54]">
                {exp.period} · {exp.location} · {exp.type}
              </p>
              <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">References</h2>
          <ol className="space-y-2 text-[15px] leading-relaxed">
            {portfolio.publications.map((pub, i) => (
              <li key={pub.title} className="flex gap-2">
                <span className="shrink-0 text-[#565b54]">[{i + 1}]</span>
                <span>
                  {pub.title}
                  {pub.relatedProject ? ` — related work: ${pub.relatedProject}` : ""}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">Appendix</h2>

          <h3 className="mb-2 text-[15px] font-semibold">A. Education</h3>
          <ul className="mb-6 space-y-2 text-[15px] leading-relaxed">
            {portfolio.education.map((ed) => (
              <li key={`${ed.degree}-${ed.institution}`}>
                <span className="font-medium">{ed.degree}</span>, {ed.institution} ({ed.period}
                {ed.inProgress ? ", in progress" : ""}
                {ed.cgpa ? `, CGPA ${ed.cgpa}` : ""}) — {ed.location}
              </li>
            ))}
          </ul>

          <h3 className="mb-2 text-[15px] font-semibold">B. Certifications</h3>
          <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed">
            {portfolio.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
