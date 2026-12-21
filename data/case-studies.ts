export interface CaseStudy {
  projectName: string;
  slug: string;
  category: string;
  workflow: string;
  accent: string;
  surface: string;
  lead: string;
  challenge: string;
  approach: string;
  projectLinkLabel: string;
  repository: string;
  screenshot: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    projectName: "Race Lab",
    slug: "race-lab",
    category: "Formula 1 analytics",
    workflow: "Lap times → Pace → Pit strategy",
    accent: "#ffad99",
    surface: "#2a191f",
    lead: "Compare two drivers lap by lap and see where their pace, tyres, and pit stops changed the race.",
    challenge: "A finishing order tells you the result. Understanding how it happened means lining up lap times, tyre stints, and pit stops from multiple timing feeds.",
    approach: "Race Lab aligns both drivers by lap and connects their pace charts to a shared replay. The strategy view preserves the driver pair in the URL, so a specific comparison can be reopened or shared.",
    projectLinkLabel: "Open Race Lab",
    repository: "https://github.com/kanizmadix/Formula1",
    screenshot: {
      src: "/projects/race-lab.webp",
      width: 1200,
      height: 940,
      alt: "Race Lab chart comparing Norris, Verstappen and Piastri across the 2025 season alongside the driver standings.",
      caption: "The championship race across all 24 rounds of the 2025 Formula 1 season.",
    },
  },
  {
    projectName: "OpenTrails",
    slug: "opentrails",
    category: "Travel planning",
    workflow: "Dates & budget → Saved itinerary",
    accent: "#b4ebc5",
    surface: "#172921",
    lead: "Turn a destination, dates, and a budget into a day-by-day trip you can save and revisit.",
    challenge: "Planning a trip involves juggling weather, places to visit, travel dates, and prices across different services. The plan also needs to stay useful when one of those services is unavailable.",
    approach: "OpenTrails converts the group budget to US dollars and combines it with trip dates, interests, and pace. Claude drafts each day using the available destination data. Saving the itinerary in SQLite lets travellers reopen the same plan without asking the model to recreate it.",
    projectLinkLabel: "OpenTrails project guide",
    repository: "https://github.com/kanizmadix/opentrails",
    screenshot: {
      src: "/projects/opentrails.webp",
      width: 980,
      height: 730,
      alt: "A saved OpenTrails itinerary with stops on Île de la Cité, at the Musée d’Orsay and in Saint-Germain.",
      caption: "Day one of a Paris weekend, saved and reopened in OpenTrails using a sample model response.",
    },
  },
  {
    projectName: "SQL Assistant",
    slug: "sql-assistant",
    category: "Natural-language SQL",
    workflow: "Question → SQL → Results → Export",
    accent: "#bbd9ff",
    surface: "#182638",
    lead: "Ask a question in plain English, inspect the SQL, and export the results from the same screen.",
    challenge: "An analyst reviewing stock levels needs to see which products the query selected and how it sorted them. A failed query must also clear the previous result so its rows cannot slip into a new export.",
    approach: "SQL Assistant supplies the database schema to the model and executes the resulting query in SQLite. The interface puts the SQL next to the result table and offers CSV and Excel exports when execution succeeds.",
    projectLinkLabel: "SQL Assistant project guide",
    repository: "https://github.com/kanizmadix/ai-sql-assistant",
    screenshot: {
      src: "/projects/sql-assistant.webp",
      width: 1200,
      height: 650,
      alt: "SQL Assistant showing a product-stock question, a SELECT query, and its result table.",
      caption: "The five products with the lowest stock in the sample SQLite database, using a preset SQL response.",
    },
  },
];

export function caseStudyPath(slug: string) {
  return `/projects/${slug}/`;
}
