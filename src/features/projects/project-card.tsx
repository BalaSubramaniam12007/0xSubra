import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/shared/icons";
import { Tag } from "@/components/shared/tag";
import type { ProjectMeta } from "@/types/project";

interface ProjectCardProps {
  project: ProjectMeta;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group">
      <div className="rounded-lg border border-transparent p-4 -mx-4 transition-all duration-200 hover:border-border hover:bg-surface-container-low">
        {/* Title + year row */}
        <div className="flex items-baseline justify-between mb-1.5">
          <Link
            href={`/projects/${project.slug}`}
            className="text-base font-medium text-on-surface group-hover:text-accent-electric transition-colors duration-200 leading-snug font-display flex items-center gap-1.5"
          >
            {project.title}
          </Link>
          <span className="font-code text-xs text-outline-variant ml-4 shrink-0">
            {project.year}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed font-body mb-3">
          {project.description}
        </p>

        {/* Tech tags & links footer */}
        <div className="flex items-center justify-between gap-4 pt-1">
          {project.tech && project.tech.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 shrink-0 ml-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-on-surface transition-colors p-1"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent-electric transition-colors p-1"
                aria-label={`Live demo for ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
