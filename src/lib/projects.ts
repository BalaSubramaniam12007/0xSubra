import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ProjectFrontmatter, ProjectMeta, Project } from "@/types/project";

const PROJECTS_DIRECTORY = path.join(process.cwd(), "src/content/projects");

/**
 * Get all published projects sorted by year descending.
 */
export function getAllProjects(): ProjectMeta[] {
  if (!fs.existsSync(PROJECTS_DIRECTORY)) {
    return [];
  }

  const fileNames = fs.readdirSync(PROJECTS_DIRECTORY);

  const projects: ProjectMeta[] = fileNames
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.(mdx|md)$/, "");
      const fullPath = path.join(PROJECTS_DIRECTORY, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      const frontmatter = data as ProjectFrontmatter;

      return {
        ...frontmatter,
        slug,
      };
    })
    .filter((project) => project.published !== false)
    .sort((a, b) => b.year.localeCompare(a.year));

  return projects;
}

/**
 * Get featured projects for the home page.
 */
export function getPinnedProjects(): ProjectMeta[] {
  return getAllProjects().filter((p) => p.featured !== false);
}

/**
 * Get a single project by slug.
 */
export function getProjectBySlug(slug: string): Project | null {
  const mdxPath = path.join(PROJECTS_DIRECTORY, `${slug}.mdx`);
  const mdPath = path.join(PROJECTS_DIRECTORY, `${slug}.md`);

  let fullPath = "";
  if (fs.existsSync(mdxPath)) {
    fullPath = mdxPath;
  } else if (fs.existsSync(mdPath)) {
    fullPath = mdPath;
  } else {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as ProjectFrontmatter;

  if (frontmatter.published === false) {
    return null;
  }

  return {
    meta: {
      ...frontmatter,
      slug,
    },
    content,
  };
}

/**
 * Get all project slugs for static path generation.
 */
export function getAllProjectSlugs(): string[] {
  return getAllProjects().map((project) => project.slug);
}
