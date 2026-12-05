"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ui, type Locale } from "@/data/portfolio";

export function CopyEmailButton({ email, locale }: { email: string; locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API unavailable (insecure context / denied) — fall back to mailto.
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email ${email}`}
        className="inline-flex items-center justify-center gap-gutter-sm rounded-base border border-outline bg-surface-container px-gutter-md py-gutter-sm font-mono text-label-lg text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
      >
        {copied ? (
          <Check className="size-4 text-secondary" aria-hidden="true" />
        ) : (
          <Copy className="size-4 text-on-surface-variant" aria-hidden="true" />
        )}
        {/* Reserve width of the email so the swap never shifts layout (CLS). */}
        <span className="grid">
          <span className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>{email}</span>
          <span className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`} aria-hidden={!copied}>
            {ui.copied[locale]}
          </span>
        </span>
      </button>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-gutter-lg right-gutter-lg z-50"
      >
        {copied && (
          <p className="animate-toast-in rounded-base border border-secondary/40 bg-surface-container px-gutter-md py-gutter-sm font-mono text-label-lg text-secondary shadow-xl shadow-black/40">
            {ui.copiedToast[locale]}
            <span className="ml-gutter-sm text-on-surface-variant">{email}</span>
          </p>
        )}
      </div>
    </>
  );
}
