import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                {/* Favicons and meta tags */}
                <link rel="icon" href="/favicon.ico" />
                <link rel="alternate" type="application/rss+xml" title="RSS Feed" href="/rss.xml" />
            </Head>
            <body className="antialiased">
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              try {
                const theme = localStorage.getItem('theme');
                const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                const initialTheme = theme || systemPreference;
                if (initialTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
                    }}
                />
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
