import Link from 'next/link';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    basePath?: string;
}

export default function Pagination({ currentPage, totalPages, basePath = '/blog' }: PaginationProps) {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    const getPagePath = (page: number) => {
        if (page === 1) return basePath;
        return `${basePath}/${page}`;
    };

    return (
        <nav data-testid="pagination" className="flex justify-center items-center gap-2 mt-12">
            {currentPage > 1 && (
                <Link
                    href={getPagePath(currentPage - 1)}
                    data-testid="pagination-prev"
                    aria-label="Previous page"
                    className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium transition-colors"
                >
                    Previous
                </Link>
            )}

            {pages.map((page) => {
                const isActive = page === currentPage;

                // Show first, last, current, and adjacent pages
                if (
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1
                ) {
                    return (
                        <Link
                            key={page}
                            href={getPagePath(page)}
                            data-testid={`pagination-page-${page}`}
                            aria-label={`Page ${page}`}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${isActive
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                                    : 'bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200'
                                }`}
                        >
                            {page}
                        </Link>
                    );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                    return (
                        <span key={page} className="px-2 text-gray-500">
                            ...
                        </span>
                    );
                }
                return null;
            })}

            {currentPage < totalPages && (
                <Link
                    href={getPagePath(currentPage + 1)}
                    data-testid="pagination-next"
                    aria-label="Next page"
                    className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium transition-colors"
                >
                    Next
                </Link>
            )}
        </nav>
    );
}
