/**
 * PinnedProjects — list of featured engineering projects dynamically sourced from MDX.
 * Server Component.
 */
import { getPinnedProjects } from "@/lib/projects";
import { ProjectCard } from "@/features/projects/project-card";

export function PinnedProjects() {
  const projects = getPinnedProjects();

  if (projects.length === 0) {
    return (
      <p className="text-sm text-muted-foreground font-body py-4">
        No pinned projects available.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
