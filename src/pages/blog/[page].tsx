import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import PostCard from '@/components/PostCard';
import Pagination from '@/components/Pagination';
import { getPostsByPage, getAllPosts } from '@/lib/posts';
import { PostMeta } from '@/types/post';

interface BlogPageProps {
    posts: PostMeta[];
    totalPages: number;
    currentPage: number;
}

export default function BlogPage({ posts, totalPages, currentPage }: BlogPageProps) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    return (
        <>
            <Head>
                <title>Blog - Page {currentPage} | Premium Dev Blog</title>
                <meta name="description" content="Explore all our blog posts on web development, programming, and technology" />
                <meta property="og:url" content={`${siteUrl}/blog/${currentPage}`} />
                <meta property="og:title" content={`Blog - Page ${currentPage}`} />
                <meta property="og:description" content="Explore all our blog posts" />
            </Head>

            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                        All Blog Posts
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Page {currentPage} of {totalPages}
                    </p>
                </header>

                <div data-testid="post-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <PostCard
                            key={post.slug}
                            post={post}
                            testId={`post-card-${post.slug}`}
                        />
                    ))}
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    basePath="/blog"
                />
            </div>
        </>
    );
}

export const getStaticPaths: GetStaticPaths = async () => {
    const allPosts = getAllPosts();
    const postsPerPage = 10;
    const totalPages = Math.ceil(allPosts.length / postsPerPage);

    // Generate paths for pages 2 and onwards (page 1 is /blog)
    const paths = Array.from({ length: totalPages - 1 }, (_, i) => ({
        params: { page: String(i + 2) },
    }));

    return {
        paths,
        fallback: false,
    };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const page = Number(params?.page) || 1;
    const { posts, totalPages, currentPage } = getPostsByPage(page, 10);

    return {
        props: {
            posts,
            totalPages,
            currentPage,
        },
    };
}
