/**
 * Tag — pill badge for article/project taxonomy.
 *
 * Design (Obsidian Blueprint):
 * - Background: surface-container-high
 * - Border:     1px solid border-subtle
 * - Text:       label-caps (monospace, uppercase, 12px)
 * - Color:      on-surface
 *
 * Server Component — no interactivity.
 */
import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface-container-high px-3 py-1 font-label-caps text-on-surface",
        className,
      )}
    >
      {children}
    </span>
  );
}
