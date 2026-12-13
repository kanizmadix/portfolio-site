import { Bot, Check, CheckCheck, CodeXml, FileText, Languages, ListChecks, MapPin, Mic, MousePointer2, Play, Search, Star, Terminal, UserRound, type LucideIcon } from "lucide-react";
import styles from "./work.module.css";

const ink = "#16151f";
const paper = "#fcfbff";

function Panel({ x, y, w, h, color = paper }: { x: number; y: number; w: number; h: number; color?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx="11" fill={color} stroke={ink} strokeWidth="1.4" />;
}

function Agent({ x, y, icon: Icon, label }: { x: number; y: number; icon: LucideIcon; label: string }) {
  return (
    <g className={styles.pop}>
      <Panel x={x} y={y} w={90} h={74} />
      <Icon x={x + 30} y={y + 10} size={30} strokeWidth={1.6} />
      <text x={x + 45} y={y + 60} textAnchor="middle">{label}</text>
    </g>
  );
}

function Planner() {
  return <>
    <path d="M52 115 V54 H308 V115" fill="none" stroke={ink} strokeDasharray="4 4" />
    <path className={styles.draw} d="M52 115 V54 H308 V115" fill="none" stroke={ink} pathLength="1" strokeWidth="3" />
    <Agent x={7} y={98} icon={ListChecks} label="Planner" />
    <Agent x={135} y={17} icon={Bot} label="Executor" />
    <Agent x={263} y={98} icon={CheckCheck} label="Validator" />
    <g className={styles.finish}>
      <path d="M98 136 H258" stroke={ink} />
      <rect x="129" y="120" width="101" height="32" rx="16" fill={ink} />
      <text x="180" y="141" textAnchor="middle" fill={paper}>Verified</text>
    </g>
  </>;
}

function DocumentQA() {
  return <>
    <g transform="rotate(-8 110 100)">
      <Panel x={32} y={15} w={135} h={164} />
      <FileText x={46} y={29} size={23} />
      <text x="78" y="46">PDF</text>
      <rect className={styles.scan} x="43" y="81" width="112" height="29" fill="var(--tile)" />
      {[65,77,89,101,113,125,137,149].map(y => <path key={y} d={`M49 ${y} h${y===149?55:99}`} stroke={ink} strokeWidth="3" opacity=".72" />)}
    </g>
    <g className={styles.pop}>
      <Panel x={139} y={36} w={185} h={42} color={ink} />
      <Search x={152} y={48} size={18} color={paper} />
      <text x="180" y="62" fill={paper}>When is it due?</text>
    </g>
    <g className={styles.finish}>
      <Panel x={174} y={92} w={165} h={68} />
      <text x="188" y="117">Due in 30 days.</text>
      <text x="188" y="143" fontSize="12">Source · page 4</text>
    </g>
  </>;
}

function Resume() {
  return <>
    <g transform="rotate(-9 151 102)">
      <Panel x={78} y={24} w={145} h={158} color={ink} />
    </g>
    <Panel x={106} y={8} w={148} h={174} />
    <circle cx="134" cy="39" r="16" fill="var(--tile)" />
    <UserRound size={18} x={125} y={30} />
    <path d="M161 32h71 M161 44h42 M122 76h45 M122 116h45" stroke={ink} strokeWidth="5" />
    {[87,96,127,136,145,154].map(y => <path key={y} className={styles.draw} d={`M122 ${y}h112`} pathLength="1" stroke={ink} strokeWidth="3" opacity=".6" />)}
    <g className={styles.pop}>
      <Panel x={12} y={53} w={116} h={36} color={ink} />
      <Check size={16} x={21} y={63} color="var(--tile)" />
      <text x="42" y="76" fill={paper}>Skill match</text>
    </g>
    <g className={styles.finish}>
      <Panel x={207} y={122} w={139} h={40} color={ink} />
      <text x="277" y="147" fill={paper} textAnchor="middle">PDF exported</text>
    </g>
  </>;
}

function Query() {
  return <>
    <Panel x={19} y={18} w={272} h={142} color={ink} />
    <text x="39" y="48" fill={paper}>How many orders per city?</text>
    <path d="M20 63h270" stroke="#64636b" />
    <g className={styles.pop} fill="var(--tile)" fontFamily="monospace">
      <text x="39" y="88">SELECT city, COUNT(*)</text>
      <text x="39" y="111">FROM orders</text>
      <text x="39" y="134">GROUP BY city</text>
    </g>
    <g className={styles.finish}>
      <Panel x={213} y={87} w={128} h={91} />
      {[28,46,33,62,47].map((h,i) => <rect key={i} className={styles.grow} x={229+i*20} y={165-h} width="14" height={h} rx="3" fill={ink} />)}
    </g>
  </>;
}

function Cinema() {
  return <>
    {[-1,0,1].map(i => (
      <g key={i} transform={`translate(${i*94} ${Math.abs(i)*14}) rotate(${i*11} 180 92)`}>
        <g className={styles.pop}>
          <Panel x={129} y={14} w={102} h={132} color={i === 0 ? ink : paper} />
          <circle cx="180" cy="61" r="28" fill={i===0 ? "var(--tile)" : ink} />
          <Play x={170} y={49} size={24} fill={i===0 ? ink : paper} stroke="none" />
          {[0,1,2,3,4].map(n => <Star key={n} x={142+n*16} y={106} size={13} stroke="none" fill={i===0 ? "var(--tile)" : ink} />)}
        </g>
      </g>
    ))}
    <g className={styles.finish}>
      <Panel x={116} y={140} w={128} h={36} />
      <text x="180" y="163" textAnchor="middle">Top match</text>
    </g>
  </>;
}

function Racing() {
  const track = "M56 143 Q27 136 46 100 L94 41 Q108 23 134 30 L303 55 Q336 62 311 81 L250 109 Q232 120 215 99 L190 75 Q174 64 165 85 L150 136 Q146 159 119 154 Z";
  return <>
    <path d={track} stroke={ink} strokeWidth="18" fill="none" />
    <path d={track} stroke={paper} strokeDasharray="5 5" strokeWidth="1.5" fill="none" />
    <path d={track} className={styles.draw} pathLength="1" stroke="#ffe8ae" strokeWidth="4" fill="none" />
    <g className={styles.finish}>
      <Panel x={187} y={127} w={155} h={51} color={ink} />
      <path d="M198 161l18 -18 14 13 16 -10 14 9 18 -16 17 9 17 -6 19 14" fill="none" stroke="var(--tile)" strokeWidth="3" />
    </g>
    <path d="M88 133l-4 24 M92 134l-4 24" stroke={paper} strokeWidth="2" />
  </>;
}

function Trails() {
  return <>
    <g transform="rotate(-5 180 92)">
      <path d="M39 28l90 -14 99 22 90 -18v143l-90 16 -99 -22 -90 15Z" fill={paper} stroke={ink} strokeWidth="2" />
      <path d="M129 14v141l99 22V36Z" fill={ink} opacity=".1" />
      <path d="M39 117q41 25 90 -15t99 -28t90 58" fill="none" stroke="#95c8ee" strokeWidth="11" />
      <path className={styles.draw} pathLength="1" d="M75 129C94 28 138 22 170 83S229 181 281 71" stroke={ink} strokeWidth="3" fill="none" />
      {[[75,129],[170,83],[281,71]].map(([x,y]) => <MapPin key={x} x={x-13} y={y-25} size={26} fill="var(--tile)" />)}
    </g>
    <g className={styles.finish}>
      <Panel x={187} y={122} w={149} h={39} color={ink} />
      <text x="261" y="147" textAnchor="middle" fill={paper}>Itinerary ready</text>
    </g>
  </>;
}

function Voice() {
  return <>
    <g className={styles.pop}>
      <Panel x={25} y={11} w={131} h={42} />
      <Mic x={43} y={22} size={19} />
      <text x="73" y="37">Hello!</text>
    </g>
    {Array.from({length:45}, (_,i) => {
      const h = 10 + Math.abs(Math.cos(i*.4)) * (70 - Math.abs(i-22)*2.8);
      return <rect key={i} className={styles.beat} x={24+i*7} y={94-h/2} width="4" height={h} rx="2" fill={ink} style={{ animationDelay: i*24+"ms" }} />;
    })}
    <g className={styles.finish}>
      <Panel x={173} y={135} w={160} h={43} color={ink} />
      <Languages x={191} y={146} size={22} color={paper} />
      <text x="226" y="162" fill={paper}>வணக்கம்</text>
    </g>
  </>;
}

function Desktop() {
  return <>
    <Panel x={50} y={17} w={249} h={143} color={ink} />
    {[0,1,2].map(i => <circle key={i} cx={68+i*13} cy="32" r="3.5" fill="var(--tile)" />)}
    <Terminal x={66} y={55} size={22} color="var(--tile)" />
    <text x="96" y="72" fill={paper} fontFamily="monospace">Open editor</text>
    <g className={styles.finish}>
      <Panel x={168} y={81} w={165} h={95} />
      <CodeXml x={183} y={95} size={24} />
      <path d="M183 135h121 M195 146h74 M183 157h48" stroke={ink} strokeWidth="4" />
      <MousePointer2 x={270} y={103} size={32} fill="var(--tile)" />
    </g>
  </>;
}

export const artwork: Record<string, { scene: React.ComponentType; color: string }> = {
  "Multi-Agent AI Planner": { scene: Planner, color: "#c6afff" },
  "RAG Document Q&A": { scene: DocumentQA, color: "#91dce9" },
  "AI Résumé Generator": { scene: Resume, color: "#ffc09d" },
  "Natural Language → SQL": { scene: Query, color: "#b7dbf9" },
  "Movie Recommendation System": { scene: Cinema, color: "#f6add0" },
  "Formula One: Speed Meets Data": { scene: Racing, color: "#ff937e" },
  "OpenTrails": { scene: Trails, color: "#ade1b4" },
  "Nova — Multilingual Voice Assistant": { scene: Voice, color: "#b2b7ff" },
  "Nova — Desktop Voice Control": { scene: Desktop, color: "#f9d982" },
};
