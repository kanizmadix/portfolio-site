"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { SiClaude, SiJavascript, SiOpenstreetmap, SiScikitlearn, SiSqlite, SiStreamlit } from "react-icons/si";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Brain,
  ChevronDown,
  CheckCircle2,
  Cpu,
  Database,
  LayoutDashboard,
  Radio,
  Server,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
// Imported once, statically — this is just CSS (a few KB), so it rides along
// with the already-lazy-loaded chunk this component lives in rather than
// needing its own split.
import "@xyflow/react/dist/style.css";

import type { Project } from "@/data/portfolio";
import {
  deriveArchitecture,
  type ArchEdge,
  type ArchNode,
  type ArchNodeKind,
} from "@/lib/architecture";
import type {
  Edge as RFEdge,
  EdgeProps,
  Node as RFNode,
  getBezierPath as GetBezierPathFn,
} from "@xyflow/react";

// The @xyflow/react *runtime* (ReactFlow, Background, Controls, …) is loaded
// via a plain `import()` inside an effect below — never statically imported
// at the top of this module. That keeps it in its own webpack chunk, fetched
// only when a desktop/tablet visitor actually opens a diagram. Mobile
// visitors get the (tiny) step-list branch and never trigger that import,
// so they never download the diagram library's JS at all.
type XyflowModule = typeof import("@xyflow/react");

type FlowNodeData = { label: ReactNode };
type FlowNode = RFNode<FlowNodeData>;

const KIND_ICON: Record<ArchNodeKind, LucideIcon> = {
  client: User,
  interface: LayoutDashboard,
  api: Server,
  model: Brain,
  storage: Database,
  stream: Radio,
  compute: Cpu,
  response: CheckCircle2,
};

const stageMarks: Partial<Record<string, IconType>> = {
  "Generate SQL": SiClaude,
  "Query results": SiSqlite,
  "Cited answer": SiClaude,
  "Draft résumé": SiClaude,
  "Compare features": SiScikitlearn,
  "Film picks": SiStreamlit,
  "Race analysis": SiJavascript,
  "Travel data": SiOpenstreetmap,
  "Trip planning": SiClaude,
};

const ACCENT = "#edc994";

interface ArchitectureDiagramProps {
  project: Project;
  onClose: () => void;
}

export default function ArchitectureDiagram({ project, onClose }: ArchitectureDiagramProps) {
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const architecture = useMemo(() => deriveArchitecture(project), [project]);

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );
  const [xyflow, setXyflow] = useState<XyflowModule | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Track viewport class while the modal is open.
  useEffect(() => {
    function onResize() {
      setIsDesktop(window.innerWidth >= 768);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Genuine code-split: only executes (and only fetches the chunk) on
  // desktop/tablet, once.
  useEffect(() => {
    if (!isDesktop || xyflow) return;
    let cancelled = false;
    import("@xyflow/react").then((mod) => {
      if (!cancelled) setXyflow(mod);
    });
    return () => {
      cancelled = true;
    };
  }, [isDesktop, xyflow]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  function dismiss() {
    // Restore native dialog focus while the trigger and dialog are still mounted.
    dialogRef.current?.close();
    onClose();
  }

  const selectedNode = architecture.nodes.find((n) => n.id === selectedNodeId) ?? null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${project.name} architecture diagram`}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90dvh] overflow-y-auto border rounded-xl border-[#4b4658] bg-[#0c0c11] text-[#f7f6fb] backdrop:bg-[#09090de8]"
    >
      <div>
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/15 bg-[#0c0c11] px-5 py-4 md:px-7">
          <div className="min-w-0">
            <p className="mb-1 font-mono text-[11px] tracking-[.14em] text-[#edc994] uppercase">Project architecture</p>
            <h2 className="text-xl leading-tight font-medium tracking-tight sm:text-2xl">{project.name}</h2>
          </div>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close architecture diagram"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white/90 hover:border-[#edc994] hover:text-[#edc994]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="px-5 pt-5 md:px-7">
          <p className="max-w-[78ch] text-sm leading-relaxed text-[#e2e0e9] sm:text-base">{project.description}</p>
          <ul aria-label="Technologies" className="mt-3 flex list-none flex-wrap gap-1.5">
            {project.tech.map((technology) => (
              <li key={technology} className="rounded-md border border-[#3b3746] px-2 py-1 font-mono text-xs text-[#dcd6e9]">
                {technology}
              </li>
            ))}
          </ul>
          <a href={project.link} className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[#edc994] underline decoration-[#a88c64] underline-offset-4 hover:text-white">
            {project.link.startsWith("https://github.com/") ? "View repository" : "View project"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        {/* React Flow needs a parent with a *definite* pixel height to measure
            against. `flex-1` computes flex-basis:0%, which — since the
            ancestor dialog only has max-h (a cap, not a definite size) and
            so has no free space to distribute — wins over an explicit height
            and resolves this to 0px. A plain fixed height (no flex-grow)
            sidesteps that entirely. */}
        <div className="relative mt-2 border-t border-white/15 bg-[#121218] md:h-[clamp(15rem,38vh,24rem)]">
          {isDesktop ? (
            xyflow ? (
              <DesktopDiagram
                mod={xyflow}
                archNodes={architecture.nodes}
                archEdges={architecture.edges}
                prefersReduced={!!prefersReduced}
                selectedNodeId={selectedNodeId}
                onSelectNode={setSelectedNodeId}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-white/70 text-sm font-mono">
                Loading diagram…
              </div>
            )
          ) : (
            <MobileStepList nodes={architecture.nodes} />
          )}

          {selectedNode && isDesktop && (
            <div className="absolute right-3 bottom-3 w-[min(24rem,80%)] rounded-md border border-[#595064] bg-[#1c1924] px-4 py-2.5 text-[#f7f6fb] shadow-lg">
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className="text-xs font-mono text-white/85 font-semibold">
                  {selectedNode.label}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(null)}
                  aria-label="Close note"
                  className="grid h-8 w-8 place-items-center text-white/85 hover:text-white"
                >
                  <X size={13} />
                </button>
              </div>
              <p role="status" className="text-sm leading-relaxed text-[#dedbe8]">{selectedNode.note}</p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Desktop / tablet: interactive React Flow diagram
// ─────────────────────────────────────────────────────────────────────────

interface DesktopDiagramProps {
  mod: XyflowModule;
  archNodes: ArchNode[];
  archEdges: ArchEdge[];
  prefersReduced: boolean;
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}

const NODE_SPACING_X = 200;
const NODE_WIDTH = 154;

function DesktopDiagram({
  mod,
  archNodes,
  archEdges,
  prefersReduced,
  selectedNodeId,
  onSelectNode,
}: DesktopDiagramProps) {
  const { ReactFlow, Background, Controls, MarkerType, Position, getBezierPath } = mod;

  const nodes: FlowNode[] = useMemo(
    () =>
      archNodes.map((n, i) => {
        const Icon = stageMarks[n.label] ?? KIND_ICON[n.kind];
        const isSelected = n.id === selectedNodeId;
        return {
          id: n.id,
          type: "default",
          position: { x: i * NODE_SPACING_X, y: 0 },
          sourcePosition: Position.Right,
          targetPosition: Position.Left,
          draggable: false,
          connectable: false,
          style: {
            background: isSelected ? "#37291f" : "#1a1921",
            border: `1px solid ${isSelected ? ACCENT : "#6c647d"}`,
            borderRadius: 8,
            padding: 0,
            width: NODE_WIDTH,
            pointerEvents: "auto",
            cursor: "pointer",
          },
          focusable: false,
          deletable: false,
          data: {
            label: (
              <button
                type="button"
                className="nodrag nopan flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectNode(isSelected ? null : n.id);
                }}
                aria-expanded={isSelected}
              >
                <Icon size={17} color={ACCENT} aria-hidden="true" className="shrink-0" />
                <span className="text-left font-mono text-[13px] leading-tight text-[#f7f6fb]">
                  {n.label}
                </span>
              </button>
            ),
          },
        } satisfies FlowNode;
      }),
    [archNodes, selectedNodeId, Position, onSelectNode]
  );

  const edges: RFEdge[] = useMemo(
    () =>
      archEdges.map((e) => ({
        id: e.id,
        source: e.from,
        target: e.to,
        type: "flow",
        markerEnd: { type: MarkerType.ArrowClosed, color: "#9183a9", width: 12, height: 12 },
        focusable: false,
        selectable: false,
        deletable: false,
      })),
    [archEdges, MarkerType]
  );

  const edgeTypes = useMemo(
    () => ({ flow: makeFlowEdge(getBezierPath, !prefersReduced) }),
    [getBezierPath, prefersReduced]
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      edgeTypes={edgeTypes}
      nodesDraggable={false}
      nodesConnectable={false}
      nodesFocusable={false}
      elementsSelectable={false}
      aria-label="Project architecture"
      panOnScroll
      zoomOnDoubleClick={false}
      proOptions={{ hideAttribution: true }}
      fitView
      fitViewOptions={{ padding: 0.14, maxZoom: 1.1 }}
      minZoom={0.35}
      maxZoom={1.5}
      onPaneClick={() => onSelectNode(null)}
    >
      <Background color="rgba(255,255,255,0.06)" gap={24} size={1} />
      <Controls
        showInteractive={false}
        fitViewOptions={{ duration: prefersReduced ? 0 : 200 }}
        className="!bg-[#1d1b25] !border !border-white/10 !shadow-none !fill-[#e4dbf8] [&_button]:!bg-transparent [&_button]:!border-white/10 [&_button]:!text-white/85 [&_button:hover]:!bg-white/5"
      />
    </ReactFlow>
  );
}

function makeFlowEdge(getBezierPath: typeof GetBezierPathFn, animate: boolean) {
  return function FlowEdge({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    style,
    markerEnd,
  }: EdgeProps) {
    const [path] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
      curvature: 0.28,
    });
    return (
      <>
        <path
          d={path}
          fill="none"
          stroke="#9183a9"
          strokeWidth={1.4}
          style={style}
          markerEnd={markerEnd}
        />
        {animate && (
          <circle r={2.6} fill={ACCENT} opacity={0.9}>
            <animateMotion dur="3.4s" fill="freeze" path={path} />
          </circle>
        )}
      </>
    );
  };
}

// ─────────────────────────────────────────────────────────────────────────
// Mobile: vertical step list (no @xyflow/react import on this path at all)
// ─────────────────────────────────────────────────────────────────────────

function MobileStepList({ nodes }: { nodes: ArchNode[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="px-5 py-4">
      {nodes.map((n, i) => {
        const Icon = stageMarks[n.label] ?? KIND_ICON[n.kind];
        const isOpen = openId === n.id;
        const isLast = i === nodes.length - 1;
        return (
          <div key={n.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : n.id)}
              aria-expanded={isOpen}
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 py-2.5 text-left"
            >
              <span
                className="flex items-center justify-center w-9 h-9 rounded-full border shrink-0"
                style={{ borderColor: "#806c54", background: "#1c1825" }}
              >
                <Icon size={17} color={ACCENT} aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[10px] text-white/70 font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="block text-sm font-medium text-white/90 truncate">{n.label}</span>
              </span>
            </button>
            {isOpen && (
              <p className="pl-12 pb-3 pr-2 text-xs text-white/85 leading-relaxed">{n.note}</p>
            )}
            {!isLast && (
              <div className="flex items-center pl-[7px]">
                <ChevronDown size={14} className="text-[#a798b9]" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
