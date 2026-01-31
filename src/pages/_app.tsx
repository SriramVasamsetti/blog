import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { DefaultSeo } from 'next-seo';
import Layout from '@/components/Layout';
import { ThemeProvider } from '@/context/ThemeContext';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Premium Dev Blog';
const siteDescription = process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'A high-performance, SEO-optimized blog platform';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <ThemeProvider>
            <DefaultSeo
                titleTemplate={`%s | ${siteName}`}
                defaultTitle={siteName}
                description={siteDescription}
                openGraph={{
                    type: 'website',
                    locale: 'en_IE',
                    url: siteUrl,
                    site_name: siteName,
                    images: [
                        {
                            url: `${siteUrl}/og-image.jpg`,
                            width: 1200,
                            height: 630,
                            alt: siteName,
                        },
                    ],
                }}
                twitter={{
                    handle: '@handle',
                    site: '@site',
                    cardType: 'summary_large_image',
                }}
            />
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <Layout>
                <Component {...pageProps} />
            </Layout>
        </ThemeProvider>
    );
}
