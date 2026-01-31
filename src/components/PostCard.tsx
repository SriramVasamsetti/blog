import Link from 'next/link';
import Image from 'next/image';
import { PostMeta } from '@/types/post';
import { format } from 'date-fns';

interface PostCardProps {
    post: PostMeta;
    testId?: string;
}

export default function PostCard({ post, testId }: PostCardProps) {
    const slug = post.slug || '';

    return (
        <article
            data-testid={testId}
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
        >
            {post.coverImage && (
                <div className="relative h-48 overflow-hidden">
                    <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
            )}

            <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {post.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-4">
                    <span>{post.author}</span>
                    <span>{format(new Date(post.date), 'MMM dd, yyyy')}</span>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-500">
                        {post.readingTime}
                    </span>

                    <Link
                        href={`/posts/${slug}`}
                        data-testid={`read-more-${slug}`}
                        aria-label={`Read more about ${post.title}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                    >
                        Read More
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </article>
    );
}
