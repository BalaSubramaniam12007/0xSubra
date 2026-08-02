import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/shared/icons";
import { Container } from "@/components/layout/container";
import { Tag } from "@/components/shared/tag";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.meta.title,
    description: project.meta.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  let MDXContent;
  try {
    const mdxModule = await import(`@/content/projects/${slug}.mdx`);
    MDXContent = mdxModule.default;
  } catch {
    notFound();
  }

  return (
    <article className="w-full pt-8 pb-16">
      <Container size="content">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-label-caps text-xs text-muted-foreground hover:text-accent-electric transition-colors mb-6 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          Back to Projects
        </Link>

        {/* Project Header */}
        <header className="flex flex-col gap-4 pb-8 mb-8 border-b border-border">
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="font-display text-3xl font-bold text-on-surface">
              {project.meta.title}
            </h1>
            <span className="font-code text-sm text-outline-variant">
              {project.meta.year}
            </span>
          </div>

          <p className="text-base text-muted-foreground font-body leading-relaxed">
            {project.meta.description}
          </p>

          <div className="flex items-center justify-between gap-4 pt-2">
            {project.meta.tech && project.meta.tech.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.meta.tech.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            )}

            <div className="flex items-center gap-3 shrink-0 ml-auto">
              {project.meta.github && (
                <a
                  href={project.meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label-caps text-xs text-on-surface-variant hover:text-on-surface transition-colors border border-border px-3 py-1.5 rounded-md bg-surface-container-low"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {project.meta.demo && (
                <a
                  href={project.meta.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label-caps text-xs text-accent-electric hover:underline transition-colors border border-border px-3 py-1.5 rounded-md bg-surface-container-low"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Project Body */}
        <div className="prose prose-invert max-w-none">
          <MDXContent />
        </div>
      </Container>
    </article>
  );
}
