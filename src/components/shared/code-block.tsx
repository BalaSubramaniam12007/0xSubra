"use client";

import React, { useRef, useState, useEffect } from "react";
import { CopyButton } from "./copy-button";

interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  children?: React.ReactNode;
}

export function CodeBlock({ children, className = "", ...props }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    if (preRef.current) {
      setText(preRef.current.innerText || preRef.current.textContent || "");
    }
  }, [children]);

  return (
    <div className="w-full rounded-lg border border-border bg-surface-container-lowest overflow-hidden my-6 shadow-sm group">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface-container-low">
        <span className="font-label-caps text-xs text-on-surface-variant">Code</span>
        <CopyButton content={text} />
      </div>
      <pre
        ref={preRef}
        className={`p-4 overflow-x-auto font-code text-code-sm leading-relaxed text-on-surface/90 ${className}`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
