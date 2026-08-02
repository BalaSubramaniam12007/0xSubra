import { Tag } from "@/components/shared/tag";
import type { PostMeta } from "@/types/blog";

interface PostHeaderProps {
  meta: PostMeta;
}

export function PostHeader({ meta }: PostHeaderProps) {
  return (
    <header className="w-full flex flex-col items-center text-center gap-4 py-8 mb-8 border-b border-border">
      {/* Date & Read time */}
      <div className="flex items-center gap-2 font-label-caps text-on-surface-variant">
        <span>Published on {meta.formattedDate}</span>
        <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true" />
        <span>{meta.readTime} min read</span>
      </div>

      {/* Title */}
      <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface max-w-3xl leading-tight text-balance">
        {meta.title}
      </h1>

      {/* Tags */}
      {meta.tags && meta.tags.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {meta.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
    </header>
  );
}
