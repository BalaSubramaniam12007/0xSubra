import type { MDXComponents } from "mdx/types";
import React from "react";
import { CodeBlock } from "@/components/shared/code-block";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => (
      <h1
        className="font-display text-display-lg text-on-surface mt-8 mb-4 tracking-tight"
        {...props}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2
        className="font-display text-2xl font-semibold text-on-surface mt-10 mb-4 tracking-tight border-b border-border pb-2"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className="font-display text-xl font-medium text-on-surface mt-8 mb-3"
        {...props}
      >
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p
        className="font-body text-body-lg text-on-surface/90 leading-relaxed mb-6"
        {...props}
      >
        {children}
      </p>
    ),
    a: ({ children, href, ...props }) => (
      <a
        href={href}
        className="text-accent-electric hover:underline underline-offset-4 decoration-accent-electric/50 font-medium transition-colors"
        {...props}
      >
        {children}
      </a>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="border-l-2 border-accent-electric pl-6 py-2 my-6 bg-surface-container-lowest/50 rounded-r-lg italic text-on-surface-variant font-body"
        {...props}
      >
        {children}
      </blockquote>
    ),
    code: ({ children, className = "", ...props }) => {
      // If code is inline (no hljs or language class)
      const isInline = !className.includes("hljs") && !className.includes("language-");
      if (isInline) {
        return (
          <code
            className="font-code text-code-sm bg-surface-container-high px-1.5 py-0.5 rounded text-primary"
            {...props}
          >
            {children}
          </code>
        );
      }
      return (
        <code className={`font-code text-code-sm ${className}`} {...props}>
          {children}
        </code>
      );
    },
    pre: ({ children, className = "", ...props }) => (
      <CodeBlock className={className} {...props}>
        {children}
      </CodeBlock>
    ),
    ul: ({ children, ...props }) => (
      <ul className="list-disc list-inside space-y-2 mb-6 font-body text-on-surface/90" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="list-decimal list-inside space-y-2 mb-6 font-body text-on-surface/90" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="leading-relaxed" {...props}>
        {children}
      </li>
    ),
    hr: ({ ...props }) => (
      <hr className="my-8 border-border" {...props} />
    ),
    ...components,
  };
}
