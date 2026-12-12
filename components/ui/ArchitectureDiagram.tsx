"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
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

// Warm and cool tints distinguish node roles on the dark diagram surface.
const KIND_COLOR: Record<ArchNodeKind, string> = {
  client: "#f4efdf",
  interface: "#efc6a6",
  api: "#e4ad88",
  model: "#bdd6b6",
  storage: "#efc6a6",
  stream: "#bdd6b6",
  compute: "#e4ad88",
  response: "#bdd6b6",
};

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

  const selectedNode = architecture.nodes.find((n) => n.id === selectedNodeId) ?? null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${project.name} architecture diagram`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90dvh] overflow-y-auto border border-[#829080] bg-[#20352c] text-[#faf3e8] backdrop:bg-[#14241eee]"
    >
      <div>
        <header className="flex items-start justify-between gap-4 px-5 md:px-7 py-5 border-b border-white/[0.07] shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#ebbb95] font-mono mb-1">
              Architecture
            </p>
            <h3 className="text-lg md:text-xl font-serif leading-tight">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture diagram"
            className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.04] border border-white/10 text-white/85 hover:text-white hover:border-white/70 transition-colors duration-200"
          >
            <X size={16} />
          </button>
        </header>

        {/* React Flow needs a parent with a *definite* pixel height to measure
            against. `flex-1` computes flex-basis:0%, which — since the
            ancestor dialog only has max-h (a cap, not a definite size) and
            so has no free space to distribute — wins over an explicit height
            and resolves this to 0px. A plain fixed height (no flex-grow)
            sidesteps that entirely. */}
        <div className="relative h-[52vh] md:h-[58vh]">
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
            <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-72 bg-[#17291f] border border-white/10 rounded-sm p-4 shadow-lg">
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
              <p className="text-xs text-white/85 leading-relaxed">{selectedNode.note}</p>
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

const NODE_SPACING_X = 232;
const NODE_WIDTH = 168;

function DesktopDiagram({
  mod,
  archNodes,
  archEdges,
  prefersReduced,
  selectedNodeId,
  onSelectNode,
}: DesktopDiagramProps) {
  const { ReactFlow, Background, Controls, Position, getBezierPath } = mod;

  const nodes: FlowNode[] = useMemo(
    () =>
      archNodes.map((n, i) => {
        const Icon = KIND_ICON[n.kind];
        const color = KIND_COLOR[n.kind];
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
            background: isSelected ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
            border: `1px solid ${isSelected ? color : "rgba(255,255,255,0.45)"}`,
            borderRadius: 3,
            padding: "10px 12px",
            width: NODE_WIDTH,
            boxShadow: isSelected ? `0 0 26px ${color}40` : "none",

            pointerEvents: "auto",
            cursor: "pointer",
          },
          focusable: false,
          deletable: false,
          data: {
            label: (
              <button
                type="button"
                className="nodrag nopan flex w-full cursor-pointer items-center gap-2"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectNode(isSelected ? null : n.id);
                }}
                aria-expanded={isSelected}
              >
                <Icon size={14} color={color} strokeWidth={2} className="shrink-0" />
                <span className="font-mono text-[11px] leading-tight text-white/85 text-left">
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
        focusable: false,
        selectable: false,
        deletable: false,
      })),
    [archEdges]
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
      fitViewOptions={{ padding: 0.3 }}
      minZoom={0.35}
      maxZoom={1.5}
      onPaneClick={() => onSelectNode(null)}
    >
      <Background color="rgba(255,255,255,0.06)" gap={24} size={1} />
      <Controls
        showInteractive={false}
        fitViewOptions={{ duration: prefersReduced ? 0 : 200 }}
        className="!bg-[#17291f] !border !border-white/10 !shadow-none !fill-white/60 [&_button]:!bg-transparent [&_button]:!border-white/10 [&_button]:!text-white/85 [&_button:hover]:!bg-white/5"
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
          stroke="rgba(255,255,255,0.45)"
          strokeWidth={1.4}
          style={style}
          markerEnd={markerEnd}
        />
        {animate && (
          <circle r={2.6} fill="#bdd6b6" opacity={0.9}>
            <animateMotion dur="3.4s" repeatCount="indefinite" path={path} />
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
    <div className="h-full overflow-y-auto px-5 py-6">
      {nodes.map((n, i) => {
        const Icon = KIND_ICON[n.kind];
        const color = KIND_COLOR[n.kind];
        const isOpen = openId === n.id;
        const isLast = i === nodes.length - 1;
        return (
          <div key={n.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : n.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center gap-3 text-left py-2.5"
            >
              <span
                className="flex items-center justify-center w-9 h-9 rounded-full border shrink-0"
                style={{ borderColor: `${color}55`, background: "rgba(255,255,255,0.03)" }}
              >
                <Icon size={15} color={color} />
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
                <ChevronDown size={14} className="text-white/20" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
