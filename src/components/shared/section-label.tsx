/**
 * SectionLabel — uppercase monospace heading for content sections.
 *
 * Design (Obsidian Blueprint):
 * - Font:    label-caps (JetBrains Mono, 12px, uppercase, 0.05em tracked)
 * - Color:   text-outline (muted, non-competing with content)
 *
 * Server Component — no interactivity.
 */
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function SectionLabel({ children, className, id }: SectionLabelProps) {
  return (
    <h2
      id={id}
      className={cn(
        "font-label-caps text-outline mb-6",
        className,
      )}
    >
      {children}
    </h2>
  );
}
