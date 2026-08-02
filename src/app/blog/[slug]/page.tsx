import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PostHeader } from "@/features/blog/post-header";
import { ReadingProgress } from "@/features/blog/reading-progress";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    openGraph: {
      title: post.meta.title,
      description: post.meta.excerpt,
      type: "article",
      publishedTime: post.meta.date,
      tags: post.meta.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Dynamically import the MDX content component for this slug
  let MDXContent;
  try {
    const mdxModule = await import(`@/content/blog/${slug}.mdx`);
    MDXContent = mdxModule.default;
  } catch {
    notFound();
  }

  return (
    <>
      <ReadingProgress />
      <article className="w-full pt-8 pb-16">
        <Container size="content">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-label-caps text-xs text-muted-foreground hover:text-accent-electric transition-colors mb-6 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Blog
          </Link>
          <PostHeader meta={post.meta} />
          <div className="prose prose-invert max-w-none">
            <MDXContent />
          </div>
        </Container>
      </article>
    </>
  );
}
