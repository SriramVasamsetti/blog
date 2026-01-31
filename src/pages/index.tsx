import { GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import PostCard from '@/components/PostCard';
import { getAllPosts } from '@/lib/posts';
import { PostMeta } from '@/types/post';

interface HomeProps {
    recentPosts: PostMeta[];
}

export default function Home({ recentPosts }: HomeProps) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Premium Dev Blog';
    const siteDescription = process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'A high-performance, SEO-optimized blog platform';

    return (
        <>
            <Head>
                <title>{siteName}</title>
                <meta name="description" content={siteDescription} />
                <meta property="og:url" content={siteUrl} />
                <meta property="og:title" content={siteName} />
                <meta property="og:description" content={siteDescription} />
                <meta property="og:type" content="website" />
            </Head>

            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <section className="text-center py-16 mb-12">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                        Welcome to Premium Dev Blog
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                        Discover insights on modern web development, industry trends, and cutting-edge technologies
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link
                            href="/blog"
                            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                        >
                            Explore All Posts
                        </Link>
                        <a
                            href="/rss.xml"
                            className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg font-medium border-2 border-gray-300 dark:border-gray-700 hover:border-blue-600 dark:hover:border-blue-500 transition-all duration-200"
                        >
                            Subscribe RSS
                        </a>
                    </div>
                </section>

                {/* Recent Posts */}
                <section>
                    <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
                        Recent Posts
                    </h2>
                    <div data-testid="post-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recentPosts.map((post) => (
                            <PostCard
                                key={post.slug}
                                post={post}
                                testId={`post-card-${post.slug}`}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}

export const getStaticProps: GetStaticProps = async () => {
    const allPosts = getAllPosts();
    const recentPosts = allPosts.slice(0, 6); // Show 6 most recent posts

    return {
        props: {
            recentPosts,
        },
    };
}
