"use client";

import { useRef, useState } from "react";
import { Braces, X } from "lucide-react";
import { heroJson, rawTokens } from "@/lib/heroParse";

const stages = ["Source", "Entities", "JSON"] as const;
type Stage = typeof stages[number];

export default function ExtractProfile() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("Source");
  return (
    <>
      <button type="button" className="parse-trigger" aria-haspopup="dialog" onClick={() => {
        setStage("Source");
        dialog.current?.showModal();
      }}><Braces size={16} aria-hidden="true" /> Inspect profile data</button>
      <dialog ref={dialog} className="extraction" aria-labelledby="extraction-title">
        <header>
          <h2 id="extraction-title">Profile extraction</h2>
          <button type="button" aria-label="Close profile data" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </header>
        <div className="extraction-stages" role="group" aria-label="Extraction stage">
          {stages.map((name) => <button type="button" key={name} aria-pressed={stage === name} onClick={() => setStage(name)}>{name}</button>)}
        </div>
        <div className="extraction-output" aria-live="polite">
          {stage === "Entities" ? <ul>{rawTokens.filter(t => t.entity).map(t => <li key={t.text}><small>{t.entity}</small>{t.text}</li>)}</ul>
            : <pre>{stage === "Source" ? rawTokens.map(t => t.text).join("") : JSON.stringify(heroJson, null, 2)}</pre>}
        </div>
      </dialog>
    </>
  );
}
