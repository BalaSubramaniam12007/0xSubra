import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/shared/section-label";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "@/features/blog/blog-card";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles, thoughts on software architecture, distributed systems, and engineering.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <Container size="default" className="py-16 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-on-surface mb-2">
          Blog
        </h1>
        <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xl">
          Deep dives into systems architecture, Go internals, software design, and engineering practices.
        </p>
      </div>

      <section aria-label="Blog posts list" className="pt-4">
        <SectionLabel>All Posts ({posts.length})</SectionLabel>
        {posts.length === 0 ? (
          <p className="text-sm text-muted-foreground font-body py-4">
            No published posts found.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}
