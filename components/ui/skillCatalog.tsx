import type { IconType } from "react-icons";
import { FaAws, FaRProject } from "react-icons/fa6";
import {
  SiClaude, SiDocker, SiExpress, SiFastapi, SiJavascript, SiModelcontextprotocol,
  SiMongodb, SiNodedotjs, SiNumpy, SiPandas, SiPython, SiPytorch, SiReact,
  SiScikitlearn, SiSqlite, SiTensorflow,
} from "react-icons/si";
import {
  BarChart3, Bot, BrainCircuit, Braces, Cloud, Code2, Database,
  FileSearch, Layers3, Library, MessageSquareText, Network, ScanText, Server,
  Activity, Gauge, ListChecks, Settings2, ShieldCheck, Siren, Workflow,
} from "lucide-react";
import type { SkillItem } from "@/data/portfolio";

export const aws = "Amazon Web Services (AWS)";
export const serviceList = "Amazon Bedrock, AWS Lambda, Amazon S3, DynamoDB and AWS Step Functions";

export const groups: {category: SkillItem["category"]; title: string; detail: string; icon: IconType}[] = [
  { category: "AI/ML", title: "AI & agents", detail: "Ground model responses in documents and coordinate multi-step tasks.", icon: BrainCircuit },
  { category: "Cloud", title: "Cloud & deployment", detail: "Run model inference, process files and orchestrate serverless workflows.", icon: Cloud },
  { category: "Data", title: "Data & analytics", detail: "Query structured data and turn results into reports.", icon: BarChart3 },
  { category: "Frameworks", title: "Models & APIs", detail: "Prepare datasets, train models and serve predictions through APIs.", icon: Layers3 },
  { category: "Programming", title: "Languages & web", detail: "Build data tools, browser interfaces and full-stack applications.", icon: Code2 },
];

// Power BI mark from Simple Icons v11.
const PowerBI: IconType = ({ size, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M10 12a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V13a1 1 0 0 1 1-1h6Zm-2-.5V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v17h-4.5V13a1.5 1.5 0 0 0-1.5-1.5H8Zm5-6V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v22a1 1 0 0 1-1 1h-3.5V7A1.5 1.5 0 0 0 15 5.5h-2Z" />
  </svg>
);

const marks: Record<string, [IconType, string]> = {
  [aws]: [FaAws, "#ffb452"],
  "Anthropic Claude": [SiClaude, "#ee9473"],
  "Claude API Integration": [SiClaude, "#ee9473"],
  "MCP Server Development": [SiModelcontextprotocol, "#f6f4ec"],
  "Multi-Agent Orchestration": [Network, "#c1b0ed"],
  "AI Agent Security": [ShieldCheck, "#69d6bf"],
  "LLM Evaluation": [ListChecks, "#edc994"],
  "LLM Observability": [Activity, "#91cde0"],
  "Cost & Latency Optimization": [Gauge, "#edc994"],
  "AI Incident Response": [Siren, "#ee9473"],
  Docker: [SiDocker, "#6ebcff"],
  FastAPI: [SiFastapi, "#69d6bf"],
  JavaScript: [SiJavascript, "#f7df1e"],
  "Model Context Protocol (MCP)": [SiModelcontextprotocol, "#f6f4ec"],
  NumPy: [SiNumpy, "#8abfe8"],
  Pandas: [SiPandas, "#d0bdff"],
  Python: [SiPython, "#8ec8ff"],
  PyTorch: [SiPytorch, "#ff836e"],
  R: [FaRProject, "#91bbff"],
  "Scikit-Learn": [SiScikitlearn, "#ffbd69"],
  SQLite: [SiSqlite, "#72cff4"],
  TensorFlow: [SiTensorflow, "#ffaf48"],
  "Power BI": [PowerBI, "#f5cd4b"],
  SQL: [Database, "#91cde0"],
  "AI Agents": [Bot, "#c1b0ed"],
  "Generative AI": [BrainCircuit, "#edc994"],
  "Intelligent Document Processing": [ScanText, "#edc994"],
  "Vector Databases": [Library, "#edc994"],
  "LLM Pipelines": [Workflow, "#edc994"],
  "Agentic Workflows": [Network, "#edc994"],
  RAG: [FileSearch, "#edc994"],
  "Prompt Engineering": [MessageSquareText, "#edc994"],
  "Harness Engineering": [Settings2, "#edc994"],
  "Context Engineering": [Braces, "#edc994"],
  "Data Engineering": [Server, "#edc994"],
};

export function SkillMark({ name }: { name: string }) {
  if (name === "MERN stack") {
    return (
      <span className="inline-flex shrink-0 gap-1" aria-hidden="true">
        <SiMongodb color="#78c778" /><SiExpress /><SiReact color="#61dafb" /><SiNodedotjs color="#86cc78" />
      </span>
    );
  }
  const [Icon, color] = marks[name] ?? [Code2, "#edc994"];
  return <Icon color={color} size={name === aws ? 26 : 18} className="shrink-0" aria-hidden="true" />;
}
