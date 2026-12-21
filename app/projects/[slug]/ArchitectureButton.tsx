"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Workflow } from "lucide-react";
import type { Project } from "@/data/portfolio";
import styles from "./case-study.module.css";

const ArchitectureDiagram = dynamic(() => import("@/components/ui/ArchitectureDiagram"), {
  ssr: false,
});

export default function ArchitectureButton({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={styles.secondaryLink} aria-haspopup="dialog"
        onClick={() => setOpen(true)}>
        <Workflow size={17} aria-hidden="true" /> Explore architecture
      </button>
      {open && <ArchitectureDiagram project={project} onClose={() => setOpen(false)} />}
    </>
  );
}
