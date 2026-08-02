/**
 * Container constrains page content to a readable max-width
 * and applies consistent horizontal padding.
 *
 * Server Component — no interactivity needed.
 *
 * `size` prop:
 *  - "content" → 800px  (prose / article reading width)
 *  - "wide"    → 1200px (full-layout sections)
 *  - default   → 768px  (compact, standard pages)
 */
import { cn } from "@/lib/utils";

type ContainerSize = "default" | "content" | "wide";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: ContainerSize;
}

const sizeMap: Record<ContainerSize, string> = {
  default: "max-w-3xl",   // ~768px
  content: "max-w-[800px]", // prose reading
  wide:    "max-w-[1200px]", // full layout
};

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6",
        sizeMap[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
