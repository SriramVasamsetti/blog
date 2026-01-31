import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import { format } from 'date-fns';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { getPostBySlug, getPostSlugs } from '@/lib/posts';
import { Post } from '@/types/post';
import MDXComponents from '@/components/MDXComponents';
import 'highlight.js/styles/tokyo-night-dark.css';

interface PostPageProps {
    post: Post;
    mdxSource: MDXRemoteSerializeResult;
}

export default function PostPage({ post, mdxSource }: PostPageProps) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const postUrl = `${siteUrl}/posts/${post.slug}`;

    return (
        <>
            <Head>
                <title>{post.title} | Premium Dev Blog</title>
                <meta name="description" content={post.excerpt} />
                <link rel="canonical" href={postUrl} />

                {/* Open Graph */}
                <meta property="og:type" content="article" />
                <meta property="og:url" content={postUrl} />
                <meta property="og:title" content={post.title} />
                <meta property="og:description" content={post.excerpt} />
                <meta property="article:published_time" content={post.date} />
                <meta property="article:author" content={post.author} />
                {post.tags.map((tag) => (
                    <meta key={tag} property="article:tag" content={tag} />
                ))}

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={post.title} />
                <meta name="twitter:description" content={post.excerpt} />

                {/* JSON-LD */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'BlogPosting',
                            headline: post.title,
                            description: post.excerpt,
                            author: {
                                '@type': 'Person',
                                name: post.author,
                            },
                            datePublished: post.date,
                            url: postUrl,
                        }),
                    }}
                />
            </Head>

            <article data-testid="blog-post" className="max-w-4xl mx-auto">
                {/* Article Header */}
                <header className="mb-12">
                    <h1 data-testid="post-title" className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-6">
                        <span className="font-medium text-gray-800 dark:text-gray-200">{post.author}</span>
                        <span>•</span>
                        <time dateTime={post.date}>{format(new Date(post.date), 'MMMM dd, yyyy')}</time>
                        <span>•</span>
                        <span data-testid="reading-time">{post.readingTime}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 text-sm font-medium rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </header>

                {/* Article Content */}
                <div
                    data-testid="post-content"
                    className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-img:rounded-lg"
                >
                    <MDXRemote {...mdxSource} components={MDXComponents} />
                </div>

                {/* Back to Blog */}
                <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to all posts
                    </Link>
                </div>
            </article>
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => {
    const slugs = getPostSlugs();
    const paths = slugs.map((slug) => ({
        params: { slug },
    }));

    return {
        paths,
        fallback: false,
    };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const slug = params?.slug as string;
    const post = getPostBySlug(slug);

    const mdxSource = await serialize(post.content, {
        mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeHighlight],
        },
    });

    return {
        props: {
            post,
            mdxSource,
        },
    };
}
