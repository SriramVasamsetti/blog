import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
    return (
        <>
            <Head>
                <title>404 - Page Not Found | Premium Dev Blog</title>
                <meta name="description" content="The page you are looking for could not be found" />
                <meta name="robots" content="noindex,nofollow" />
            </Head>

            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h1 className="text-9xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                    404
                </h1>
                <h2 data-testid="not-found-message" className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Page Not Found
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md">
                    Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved or deleted.
                </p>
                <Link
                    href="/"
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                    Go Back Home
                </Link>
            </div>
        </>
    );
}
