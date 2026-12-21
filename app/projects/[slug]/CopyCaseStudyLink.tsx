"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import styles from "./case-study.module.css";

export default function CopyCaseStudyLink({ url }: { url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className={styles.share}>
      <button className={styles.secondaryLink} type="button" onClick={copy}>
        {status === "copied" ? <Check size={17} aria-hidden="true" /> : <Link2 size={17} aria-hidden="true" />}
        {status === "copied" ? "Link copied" : "Copy link"}
      </button>
      <span className="sr-only" role="status">
        {status === "copied" ? "Case study link copied to clipboard." : ""}
      </span>
      {status === "manual" && (
        <label className={styles.shareField}>
          Case study link
          <input type="url" value={url} readOnly onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  );
}
