import portfolio from "@/data/portfolio";

export type EntityType = "PERSON" | "ROLE" | "SKILL" | "CERT" | "ORG";

export interface RawToken {
  text: string;
  entity?: EntityType;
}

export const heroSkills = ["Generative AI", "RAG", "Prompt Engineering"];
export const heroCerts = [portfolio.certifications[0], portfolio.certifications[2]];
export const heroOrg = portfolio.experience[0].company; // AIVAR Innovations

export const rawTokens: RawToken[] = [
  { text: portfolio.name, entity: "PERSON" },
  { text: " is a " },
  { text: portfolio.role, entity: "ROLE" },
  { text: " at " },
  { text: heroOrg, entity: "ORG" },
  { text: ".\n\nHis work in " },
  { text: heroSkills[0], entity: "SKILL" },
  { text: " includes " },
  { text: heroSkills[1], entity: "SKILL" },
  { text: " systems and " },
  { text: heroSkills[2], entity: "SKILL" },
  { text: ".\n\nSelected credentials\n" },
  { text: heroCerts[0], entity: "CERT" },
  { text: "\n" },
  { text: heroCerts[1], entity: "CERT" },
];

export const heroJson = {
  name: portfolio.name,
  role: portfolio.role,
  skills: heroSkills,
  certifications: heroCerts,
};
