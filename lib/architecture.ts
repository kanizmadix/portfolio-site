import type { Project } from "@/data/portfolio";

export type ArchNodeKind =
  | "client" | "interface" | "api" | "model"
  | "storage" | "stream" | "compute" | "response";

export interface ArchNode {
  id: string;
  label: string;
  kind: ArchNodeKind;
  note: string;
}

export interface ArchEdge {
  id: string;
  from: string;
  to: string;
}

export interface ProjectArchitecture {
  nodes: ArchNode[];
  edges: ArchEdge[];
}

type Stage = Pick<ArchNode, "label" | "kind" | "note">;

const PROJECT_FLOWS: Record<string, Stage[]> = {
  "Multi-Agent AI Planner": [
    { label: "Planner", kind: "model", note: "The Planner breaks a task into steps and passes the plan to the Executor as structured JSON." },
    { label: "Executor", kind: "compute", note: "The Executor carries out the plan. Server-sent events show progress in the frontend as the agents work." },
    { label: "Validator", kind: "response", note: "The Validator checks the Executor’s output in the final stage of the agent workflow." },
  ],
  "RAG Document Q&A": [
    { label: "PDF text", kind: "client", note: "The pipeline extracts text from the source PDF." },
    { label: "Embeddings", kind: "model", note: "Sentence-transformers encode document passages as vectors for similarity search." },
    { label: "FAISS search", kind: "storage", note: "FAISS indexes the vectors and retrieves source passages relevant to a question." },
    { label: "Cited answer", kind: "response", note: "Claude uses the retrieved passages to answer the question with inline source citations." },
  ],
  "AI Résumé Generator": [
    { label: "Match skills", kind: "compute", note: "Skill matching connects a candidate’s experience to the requirements of a role." },
    { label: "Draft résumé", kind: "model", note: "Claude drafts a tailored résumé and cover letter. The application also provides ATS scoring and interview preparation." },
    { label: "Export PDF", kind: "response", note: "ReportLab creates a downloadable PDF of the generated résumé." },
  ],
  "Natural Language → SQL": [
    { label: "Ask a question", kind: "client", note: "The input combines a natural-language question with the database schema." },
    { label: "Generate SQL", kind: "model", note: "The engine generates schema-aware SQL with a query explanation and optimisation hints." },
    { label: "Query results", kind: "storage", note: "SQLite supplies the query results. A Mermaid entity-relationship diagram helps the reader inspect the schema." },
    { label: "Export data", kind: "response", note: "Results can be exported to Excel or CSV for further analysis." },
  ],
  "Movie Recommendation System": [
    { label: "Film data", kind: "storage", note: "IMDbPy supplies film information for the recommendation engine." },
    { label: "Hybrid filtering", kind: "model", note: "The engine combines content-based matching and collaborative filtering to account for viewing preferences." },
    { label: "Film picks", kind: "response", note: "The output is a set of personalised movie suggestions." },
  ],
  "Formula One: Speed Meets Data": [
    { label: "Race timing", kind: "storage", note: "Pit-stop and lap-time data provide the basis for the race analysis." },
    { label: "Race analysis", kind: "compute", note: "The project analyses timing data and presents race information in Tableau dashboards." },
    { label: "Standings forecast", kind: "model", note: "A linear regression model predicts the 2025 standings. The project also includes a Streamlit sponsor platform." },
  ],
  "OpenTrails": [
    { label: "Travel data", kind: "api", note: "OpenTrails brings together OpenStreetMap, Open-Meteo, Wikivoyage and Amadeus data." },
    { label: "Trip planning", kind: "model", note: "Claude uses the destination information to plan a trip day by day." },
    { label: "Itinerary", kind: "response", note: "Travellers receive an itinerary, a packing list and information about the destination." },
  ],
  "Nova — Multilingual Voice Assistant": [
    { label: "Wake word", kind: "client", note: "An offline wake word activates the multilingual assistant." },
    { label: "Transcribe", kind: "compute", note: "The assistant includes faster-whisper and AI4Bharat IndicConformer for speech recognition." },
    { label: "Translate", kind: "model", note: "IndicTrans2 supports translation across the assistant’s English and 22 Indian language coverage." },
    { label: "Speak reply", kind: "response", note: "Parler-TTS turns the response into speech." },
  ],
  "Nova — Desktop Voice Control": [
    { label: "Wake word", kind: "client", note: "A spoken wake word activates the desktop command-line assistant." },
    { label: "Local transcript", kind: "compute", note: "Whisper transcribes the spoken command locally." },
    { label: "Desktop action", kind: "response", note: "The command triggers an operating-system action such as opening an app, taking a screenshot, typing or using the clipboard." },
  ],
};

export function deriveArchitecture(project: Project): ProjectArchitecture {
  const steps = PROJECT_FLOWS[project.name] ?? [
    { label: project.name, kind: "interface", note: project.description },
  ];
  const nodes = steps.map((stage, index) => ({ ...stage, id: `stage-${index + 1}` }));
  const edges = nodes.slice(1).map((node, index) => ({
    id: `${nodes[index].id}-${node.id}`,
    from: nodes[index].id,
    to: node.id,
  }));
  return { nodes, edges };
}
