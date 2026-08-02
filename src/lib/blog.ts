import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { PostFrontmatter, PostMeta, Post } from "@/types/blog";

const BLOG_DIRECTORY = path.join(process.cwd(), "src/content/blog");

/**
 * Format ISO date string into readable format (e.g. "2024-10-24" -> "Oct 24, 2024")
 */
function formatDate(dateStr: string): string {
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  } catch {
    return dateStr;
  }
}

/**
 * Returns all blog posts' metadata sorted by date descending.
 */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return [];
  }

  const fileNames = fs.readdirSync(BLOG_DIRECTORY);

  const posts: PostMeta[] = fileNames
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.(mdx|md)$/, "");
      const fullPath = path.join(BLOG_DIRECTORY, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      const frontmatter = data as PostFrontmatter;

      return {
        ...frontmatter,
        slug,
        formattedDate: formatDate(frontmatter.date),
      };
    })
    .filter((post) => post.published !== false)
    .sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));

  return posts;
}

/**
 * Returns the latest N blog posts.
 */
export function getLatestPosts(limit = 3): PostMeta[] {
  return getAllPosts().slice(0, limit);
}

/**
 * Gets a single post by slug, including raw MDX content.
 */
export function getPostBySlug(slug: string): Post | null {
  const mdxPath = path.join(BLOG_DIRECTORY, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIRECTORY, `${slug}.md`);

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
  const frontmatter = data as PostFrontmatter;

  if (frontmatter.published === false) {
    return null;
  }

  return {
    meta: {
      ...frontmatter,
      slug,
      formattedDate: formatDate(frontmatter.date),
    },
    content,
  };
}

/**
 * Get all slugs for static path generation.
 */
export function getAllSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}
