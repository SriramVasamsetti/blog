import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Post, PostMeta, PostFrontmatter } from '@/types/post';

const postsDirectory = path.join(process.cwd(), 'posts');

export function getPostSlugs(): string[] {
    if (!fs.existsSync(postsDirectory)) {
        return [];
    }
    const files = fs.readdirSync(postsDirectory);
    return files.filter(file => file.endsWith('.mdx')).map(file => file.replace(/\.mdx$/, ''));
}

export function getPostBySlug(slug: string): Post {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const frontmatter = data as PostFrontmatter;
    const readingTimeResult = readingTime(content);

    return {
        ...frontmatter,
        slug,
        content,
        readingTime: readingTimeResult.text,
    };
}

export function getAllPosts(): PostMeta[] {
    const slugs = getPostSlugs();
    const posts = slugs
        .map((slug) => {
            const post = getPostBySlug(slug);
            const { content: _content, ...meta } = post;
            return meta;
        })
        .sort((a, b) => {
            // Sort by date descending (newest first)
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });

    return posts;
}

export function getPostsByPage(page: number, postsPerPage: number = 10): {
    posts: PostMeta[];
    totalPages: number;
    currentPage: number;
} {
    const allPosts = getAllPosts();
    const totalPages = Math.ceil(allPosts.length / postsPerPage);
    const startIndex = (page - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const posts = allPosts.slice(startIndex, endIndex);

    return {
        posts,
        totalPages,
        currentPage: page,
    };
}
