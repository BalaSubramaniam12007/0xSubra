"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  content: string;
  className?: string;
}

export function CopyButton({ content, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1 text-xs text-on-surface-variant hover:text-on-surface transition-colors p-1.5 rounded hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${className}`}
      aria-label={copied ? "Copied to clipboard" : "Copy code"}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-accent-electric" />
          <span className="text-[11px] text-accent-electric font-label-caps">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
        </>
      )}
    </button>
  );
}
