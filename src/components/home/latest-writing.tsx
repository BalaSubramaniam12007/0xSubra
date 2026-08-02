/**
 * LatestWriting — list of recent blog posts dynamically sourced from MDX files.
 * Server Component.
 */
import { getLatestPosts } from "@/lib/blog";
import { BlogCard } from "@/features/blog/blog-card";

export function LatestWriting() {
  const posts = getLatestPosts(3);

  if (posts.length === 0) {
    return (
      <p className="text-sm text-muted-foreground font-body py-4">
        No articles published yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
