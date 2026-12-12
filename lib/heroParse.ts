import portfolio from "@/data/portfolio";

export type EntityType = "PERSON" | "ROLE" | "SKILL" | "CERT" | "ORG";

export interface RawToken {
  text: string;
  entity?: EntityType;
}

const skillAt = (i: number) => portfolio.skills[i].name;
const certAt = (i: number) => portfolio.certifications[i];

// Real entries, picked by index from data/portfolio.ts.
export const heroSkills = [skillAt(10), skillAt(12), skillAt(11)]; // Generative AI, RAG, Prompt Engineering
export const heroCerts = [certAt(0), certAt(2)]; // AWS Solutions Architect Associate (2025–2028), Claude Certified Architect – Professional
export const heroOrg = portfolio.experience[0].company; // AIVAR Innovations

export const rawTokens: RawToken[] = [
  {
    text:
      "doc/intake :: unstructured.raw\n\n" +
      "   ...giving shape to raw signal. subject profile —\n" +
      "   name:   ",
  },
  { text: portfolio.name, entity: "PERSON" },
  { text: "\n   role:   " },
  { text: portfolio.role, entity: "ROLE" },
  {
    text:
      "\n\n   hands-on experience designing & deploying LLM-powered\n" +
      "   systems. specialise in   ",
  },
  { text: heroSkills[0], entity: "SKILL" },
  { text: ",\n   " },
  { text: heroSkills[1], entity: "SKILL" },
  { text: "-based chatbots, and   " },
  { text: heroSkills[2], entity: "SKILL" },
  {
    text:
      "  —\n   delivering production-ready genAI workflows on aws.\n\n" +
      "   credentials:\n     ",
  },
  { text: heroCerts[0], entity: "CERT" },
  { text: "\n     " },
  { text: heroCerts[1], entity: "CERT" },
  { text: "\n\n   currently  @   " },
  { text: heroOrg, entity: "ORG" },
  {
    text:
      "   · gen ai engineer\n" +
      "   ...unstructured data  ->  structured intelligence...   ▓▓",
  },
];

export const heroJson = {
  name: portfolio.name,
  role: portfolio.role,
  skills: heroSkills,
  certifications: heroCerts,
};
