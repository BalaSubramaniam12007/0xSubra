import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/shared/section-label";
import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/features/projects/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description: "Featured engineering projects, open source tools, and system implementations.",
};

export default function ProjectsIndexPage() {
  const projects = getAllProjects();

  return (
    <Container size="default" className="py-16 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-on-surface mb-2">
          Projects
        </h1>
        <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xl">
          Open source libraries, distributed systems prototypes, zero-knowledge verification tooling, and minimal self-hosted servers.
        </p>
      </div>

      <section aria-label="Projects showcase" className="pt-4">
        <SectionLabel>All Projects ({projects.length})</SectionLabel>
        {projects.length === 0 ? (
          <p className="text-sm text-muted-foreground font-body py-4">
            No projects published yet.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}
