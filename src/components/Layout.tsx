import Header from './Header';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
            <Header />
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
            <footer className="mt-20 border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center text-gray-600 dark:text-gray-400">
                        <p className="mb-2">© {new Date().getFullYear()} Premium Dev Blog. Built with Next.js.</p>
                        <div className="flex justify-center gap-4 text-sm">
                            <a href="/rss.xml" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                RSS Feed
                            </a>
                            <span>•</span>
                            <a href="/sitemap.xml" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                Sitemap
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
