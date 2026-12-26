import { credentials } from "./credentials";

export const portfolioUrl = "https://kanizmadix.github.io/portfolio-site/";

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link: string;
}

export interface Publication {
  title: string;
  relatedProject?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa?: string;
  location: string;
  inProgress?: boolean;
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  location: string;
  type: string;
  bullets: string[];
  skills: string[];
}

export interface SkillItem {
  name: string;
  category: "Programming" | "Cloud" | "AI/ML" | "Frameworks" | "Data";
}

const portfolio = {
  name: "Kanishk S",
  role: "Generative AI Engineer",
  tagline:
    "Building LLM-powered systems that transform unstructured data into structured intelligence.",
  bio: "I'm a Generative AI Engineer with hands-on experience designing and deploying LLM-powered systems. I specialise in prompt engineering, LLM pipeline architecture, RAG-based chatbots, and Intelligent Document Processing — delivering production-ready GenAI workflows on AWS. AWS Certified Solutions Architect – Associate.",
  location: "Coimbatore, Tamil Nadu",
  email: "kanishk0070@gmail.com",
  github: "https://github.com/kanizmadix",
  // Set to your full LinkedIn profile URL. Left empty, the Contact card is
  // omitted rather than rendering a broken link.
  linkedin: "https://www.linkedin.com/in/kanishk-s-25b1b225b/",
  medium: "https://medium.com/@kanishk0070",

  skills: [
    { name: "Python", category: "Programming" },
    { name: "JavaScript", category: "Programming" },
    { name: "MERN stack", category: "Programming" },
    { name: "R", category: "Programming" },
    { name: "SQL", category: "Data" },
    { name: "Power BI", category: "Data" },
    { name: "SQLite", category: "Data" },
    { name: "Amazon Web Services (AWS)", category: "Cloud" },
    { name: "Docker", category: "Cloud" },
    { name: "Anthropic Claude", category: "AI/ML" },
    { name: "Generative AI", category: "AI/ML" },
    { name: "Prompt Engineering", category: "AI/ML" },
    { name: "RAG", category: "AI/ML" },
    { name: "LLM Pipelines", category: "AI/ML" },
    { name: "Intelligent Document Processing", category: "AI/ML" },
    { name: "Vector Databases", category: "AI/ML" },
    { name: "AI Agents", category: "AI/ML" },
    { name: "Model Context Protocol (MCP)", category: "AI/ML" },
    { name: "Agentic Workflows", category: "AI/ML" },
    { name: "Harness Engineering", category: "AI/ML" },
    { name: "Context Engineering", category: "AI/ML" },
    { name: "Claude API Integration", category: "AI/ML" },
    { name: "MCP Server Development", category: "AI/ML" },
    { name: "Multi-Agent Orchestration", category: "AI/ML" },
    { name: "AI Agent Security", category: "AI/ML" },
    { name: "LLM Evaluation", category: "AI/ML" },
    { name: "LLM Observability", category: "AI/ML" },
    { name: "Cost & Latency Optimization", category: "AI/ML" },
    { name: "AI Incident Response", category: "AI/ML" },
    { name: "Data Engineering", category: "Data" },
    { name: "TensorFlow", category: "Frameworks" },
    { name: "PyTorch", category: "Frameworks" },
    { name: "Scikit-Learn", category: "Frameworks" },
    { name: "FastAPI", category: "Frameworks" },
    { name: "Pandas", category: "Frameworks" },
    { name: "NumPy", category: "Frameworks" },
  ] as SkillItem[],

  projects: [
    {
      name: "Race Lab",
      description:
        "Compare Formula 1 driver pace, pit stops, and telemetry in an interactive dashboard. Explore lap replays, historical records, and backtested standings forecasts.",
      tech: ["JavaScript", "OpenF1", "Jolpica F1", "Playwright", "GitHub Pages"],
      link: "https://kanizmadix.github.io/Formula1/",
    },
    {
      name: "OpenTrails",
      description:
        "Open-data travel platform aggregating OpenStreetMap, Open-Meteo, Wikivoyage and Amadeus, with Claude generating day-by-day itineraries, packing lists and destination intel.",
      tech: ["Python", "FastAPI", "Anthropic Claude", "httpx", "Leaflet", "SQLite"],
      link: "https://kanizmadix.github.io/opentrails/",
    },
    {
      name: "SQL Assistant",
      description:
        "Schema-aware NL-to-SQL engine with query explanation, optimisation hints, Mermaid ERD visualisation, and Excel/CSV export.",
      tech: ["Python", "FastAPI", "SQLite", "Anthropic Claude", "OpenPyXL"],
      link: "https://kanizmadix.github.io/ai-sql-assistant/",
    },
    {
      name: "Fieldnote",
      description:
        "An open-source daily news brief with up to three stories on AI, machine learning and data science. Search by keyword, filter editions by calendar date or subscribe via RSS.",
      tech: ["Python", "JavaScript", "Canvas", "RSS", "GitHub Actions", "GitHub Pages"],
      link: "https://kanizmadix.github.io/fieldnote-ai/",
    },
    {
      name: "Multi-Agent AI Planner",
      description:
        "3-agent orchestration (Planner → Executor → Validator) with live SSE streaming. Agents communicate via structured JSON; the frontend shows real-time progress.",
      tech: ["Python", "FastAPI", "Anthropic Claude", "SSE", "Pydantic"],
      link: "https://kanizmadix.github.io/ai-multi-agent-planner/",
    },
    {
      name: "RAG Document Q&A",
      description:
        "Retrieval-augmented Q&A with PDF extraction, FAISS vector indexing with sentence-transformers, and Claude-powered Q&A with inline source citations.",
      tech: ["Python", "FAISS", "sentence-transformers", "Anthropic Claude", "FastAPI"],
      link: "https://kanizmadix.github.io/ai-document-qa/",
    },
    {
      name: "AI Résumé Generator",
      description:
        "Generates ATS-optimised résumés and cover letters with skill matching, ATS scoring, interview prep, and PDF export. Uses prompt caching.",
      tech: ["Python", "FastAPI", "Anthropic Claude", "ReportLab", "SQLite"],
      link: "https://kanizmadix.github.io/ai-resume-generator/",
    },
    {
      name: "Movie Recommendation System",
      description:
        "Find films with similar genres and directors in a catalogue checked daily against Wikidata. Recommendations work offline without an API key.",
      tech: ["Python", "Streamlit", "Scikit-Learn", "Pandas", "Wikidata", "TMDB"],
      link: "https://github.com/kanizmadix/Movie-Recommender-System-master",
    },
    {
      name: "Nova — Multilingual Voice Assistant",
      description:
        "Offline wake-word assistant covering English plus 22 Indian languages, using AI4Bharat IndicTrans2, IndicConformer and Parler-TTS with faster-whisper for speech-to-text.",
      tech: ["Python", "faster-whisper", "AI4Bharat", "PyTorch", "FastAPI", "WebSockets"],
      link: "https://kanizmadix.github.io/super-nova/",
    },
    {
      name: "Nova — Desktop Voice Control",
      description:
        "Wake-word CLI that transcribes speech locally with Whisper and drives real OS actions: launching apps, screenshots, clipboard, typing and system control across macOS, Linux and Windows.",
      tech: ["Python", "faster-whisper", "sounddevice", "pyautogui", "pyttsx3"],
      link: "https://kanizmadix.github.io/voice-nova/",
    },
  ] as Project[],

  experience: [
    {
      title: "GEN AI Engineer",
      company: "AIVAR Innovations",
      period: "Sep 2025 – Present",
      location: "Coimbatore",
      type: "Full-time · AI and ML – AWS",
      bullets: [
        "Engineered a retrieval-augmented (RAG) chatbot architecture delivering grounded, high-accuracy responses with minimised hallucinations.",
        "Built scalable LLM-driven IDP pipelines for structured data extraction from complex financial and logistics documents.",
        "Designed Generative Engine Optimisation (GEO) workflows transforming raw LLM outputs into actionable intelligence for product and business strategy.",
      ],
      skills: [
        "AWS (Bedrock, S3, Lambda, DynamoDB, Step Functions)",
        "RAG",
        "IDP",
        "Prompt Engineering",
        "NLP",
      ],
    },
    {
      title: "Associate Data Engineer Intern",
      company: "AIVAR Innovations",
      period: "Mar 2025 – Aug 2025",
      location: "Coimbatore",
      type: "Internship · AI and ML – AWS",
      bullets: [
        "Prototyped GenAI Chatbot (RAG) architecture on internal knowledge bases, significantly reducing hallucination rate.",
        "Contributed to IDP pipelines for extracting structured data from financial and logistics PDFs.",
        "Explored vector embeddings, FAISS-based similarity search, and context injection for production AI systems.",
      ],
      skills: ["AWS (S3, Lambda, DynamoDB, Bedrock)", "RAG", "Vector Embeddings", "IDP"],
    },
    {
      title: "Industry 4.0 Transformation Intern",
      company: "Egger Pumps",
      period: "Jun 2024 – Jul 2024",
      location: "Coimbatore",
      type: "Internship · Data Analyst – AI and ML",
      bullets: [
        "Implemented IoT-based Smart Pump Monitoring for real-time analytics.",
        "Applied AI & ML models for predictive maintenance and data-driven operational insights.",
        "Explored blockchain integration for supply chain transparency.",
      ],
      skills: ["Python", "IoT Sensors", "TensorFlow", "PyTorch", "Blockchain", "Power BI"],
    },
    {
      title: "Technical & Cybersecurity Intern",
      company: "Tamil Nadu Police",
      period: "Jun 2023",
      location: "Tamil Nadu",
      type: "Internship · Data Analyst",
      bullets: [
        "Conducted vulnerability assessments and penetration testing on IT infrastructure.",
        "Assisted with incident response and digital forensics investigation workflows.",
        "Contributed to network security hardening and system resilience measures.",
      ],
      skills: ["Penetration Testing", "Firewalls", "Encryption Tools", "SSL/TLS", "Digital Forensics"],
    },
  ] as ExperienceItem[],

  certifications: credentials.map(({ title }) => title),

  education: [
    {
      degree: "M.Sc. Data Science",
      institution: "Vellore Institute of Technology",
      period: "2025 – 2027",
      location: "Vellore, Tamil Nadu",
      inProgress: true,
    },
    {
      degree: "B.Sc. Data Science",
      institution: "Kumaraguru College of Liberal Arts and Science",
      period: "2022 – 2025",
      cgpa: "8.9 / 10",
      location: "Coimbatore, Tamil Nadu",
    },
  ] as EducationItem[],

  publications: [
    {
      title: "Formula One: Racing Intelligence in the Age of AI",
      relatedProject: "Race Lab",
    },
    {
      title: "Formula One: Telemetry-Driven Brilliance on the Track",
      relatedProject: "Race Lab",
    },
    {
      title: "Data-Driven Player Substitution Management System in Football",
    },
  ] as Publication[],
};

export type PortfolioData = typeof portfolio;
export default portfolio;
