import Link from "next/link";
import { Tag } from "@/components/shared/tag";
import type { PostMeta } from "@/types/blog";

interface BlogCardProps {
  post: PostMeta;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group">
      <Link
        href={`/blog/${post.slug}`}
        className="block rounded-lg border border-transparent p-4 -mx-4 transition-all duration-200 hover:border-border hover:bg-surface-container-low"
      >
        {/* Meta row */}
        <div className="flex items-center gap-2 mb-2">
          <span className="font-label-caps text-outline">
            {post.formattedDate}
          </span>
          <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true" />
          <span className="font-label-caps text-outline">
            {post.readTime} min read
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-medium text-on-surface group-hover:text-accent-electric transition-colors duration-200 leading-snug mb-1.5 font-display">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground leading-relaxed font-body mb-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
      </Link>
    </article>
  );
}
