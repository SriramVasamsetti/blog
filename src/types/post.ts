export interface PostFrontmatter {
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  coverImage?: string;
  slug?: string;
}

export interface Post extends PostFrontmatter {
  content: string;
  readingTime: string;
}

export interface PostMeta extends PostFrontmatter {
  readingTime: string;
}
