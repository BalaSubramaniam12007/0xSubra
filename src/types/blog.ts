/**
 * Blog content types & schemas.
 */

export interface PostFrontmatter {
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readTime: number;
  published: boolean;
}

export interface PostMeta extends PostFrontmatter {
  slug: string;
  formattedDate: string;
}

export interface Post {
  meta: PostMeta;
  content: string;
}
