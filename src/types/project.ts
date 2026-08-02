/**
 * Project content types & schemas.
 */

export interface ProjectFrontmatter {
  title: string;
  description: string;
  year: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  published?: boolean;
}

export interface ProjectMeta extends ProjectFrontmatter {
  slug: string;
}

export interface Project {
  meta: ProjectMeta;
  content: string;
}
