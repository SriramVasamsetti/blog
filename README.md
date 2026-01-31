# Premium Dev Blog - Next.js Blog Platform

A high-performance, SEO-optimized blog platform built with Next.js, featuring Static Site Generation (SSG), MDX support, and comprehensive SEO features.

![Next.js](https://img.shields.io/badge/Next.js-16.1.4-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)
![License](https://img.shields.io/badge/License-MIT-green)
![Build](https://img.shields.io/github/actions/workflow/status/nnssp/blog-platform/ci.yml)

## ✨ Features

- 🚀 **Static Site Generation** - Lightning-fast page loads with pre-rendered content
- 📝 **MDX Support** - Write blog posts in Markdown with React components
- 🎨 **Premium Design** - Modern UI with glassmorphism, gradients, and smooth animations
- 🌓 **Dark Mode** - Seamless theme toggle with localStorage persistence
- 📱 **Responsive Design** - Mobile-first, works perfectly on all devices
- 🔍 **SEO Optimized** - Meta tags, Open Graph, Twitter Cards, sitemap, and RSS feed
- 🖼️ **Image Optimization** - Automatic image optimization with Next.js Image component
- 💻 **Syntax Highlighting** - Beautiful code blocks with highlight.js
- 📄 **Pagination** - Efficient pagination for blog listings (10 posts per page)
- 🐳 **Docker Ready** - Fully containerized with Docker and Docker Compose
- ⚡ **Fast Build** - Optimized multi-stage Dockerfile for production

## 📋 Prerequisites

- Node.js 18+ (for local development)
- Docker and Docker Compose (for containerized deployment)
- npm or yarn

## 🚀 Quick Start

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-platform
   ```

2. **Build and start the application**
   ```bash
   docker-compose up --build -d
   ```

3. **Wait for health check** (30-40 seconds)
   ```bash
   docker-compose ps
   ```

4. **Access the application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser

5. **View logs** (optional)
   ```bash
   docker-compose logs -f web
   ```

6. **Stop the application**
   ```bash
   docker-compose down
   ```

### Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create environment file** (optional)
   ```bash
   cp .env.example .env
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## 📁 Project Structure

```
blog-platform/
├── src/
│   ├── components/       # Reusable React components
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   ├── PostCard.tsx
│   │   ├── Pagination.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── MDXComponents.tsx
│   ├── context/          # React context providers
│   │   └── ThemeContext.tsx
│   ├── lib/              # Utility functions
│   │   └── posts.ts      # Blog post utilities
│   ├── pages/            # Next.js pages (Pages Router)
│   │   ├── _app.tsx
│   │   ├── _document.tsx
│   │   ├── index.tsx
│   │   ├── 404.tsx
│   │   ├── blog/
│   │   │   ├── index.tsx
│   │   │   └── [page].tsx
│   │   └── posts/
│   │       └── [slug].tsx
│   ├── styles/           # Global styles
│   │   └── globals.css
│   └── types/            # TypeScript type definitions
│       └── post.ts
├── posts/                # MDX blog posts
│   ├── getting-started-with-nextjs.mdx
│   ├── mastering-typescript.mdx
│   └── ... (12 sample posts)
├── scripts/              # Build-time scripts
│   ├── generate-sitemap.js
│   └── generate-rss.js
├── public/               # Static files (generated)
│   ├── sitemap.xml       # Auto-generated at build time
│   └── rss.xml           # Auto-generated at build time
├── Dockerfile            # Docker configuration
├── docker-compose.yml    # Docker Compose configuration
├── .env.example          # Environment variables template
└── package.json          # Dependencies and scripts
```

## 🌐 Environment Variables

Create a `.env` file based on `.env.example`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Premium Dev Blog
NEXT_PUBLIC_SITE_DESCRIPTION=A high-performance, SEO-optimized blog platform
NEXT_PUBLIC_SITE_AUTHOR=Your Name
```

## 📝 Creating Blog Posts

Blog posts are stored in the `/posts` directory as `.mdx` files. Each post must include frontmatter:

```mdx
---
title: 'Your Post Title'
date: '2024-01-15'
author: 'Author Name'
tags: ['Tag1', 'Tag2', 'Tag3']
excerpt: 'A brief description of your post for SEO and previews'
coverImage: '/images/cover.jpg' # Optional
---

## Your Content Here

Write your post content using **Markdown** and JSX!

\`\`\`javascript
// Code blocks are syntax highlighted
const example = 'Hello World';
\`\`\`
```

## 🏗️ Architecture Decisions

### Why Next.js Pages Router?

- **Clear SSG Implementation**: `getStaticProps` and `getStaticPaths` provide explicit data fetching
- **Proven Stability**: Battle-tested routing system
- **File-based Routing**: Intuitive page structure

### Why Tailwind CSS?

- **Utility-First**: Rapid UI development with utility classes
- **Dark Mode**: Built-in dark mode support with `dark:` prefix
- **Customization**: Easy to extend with custom colors and utilities
- **Performance**: Only includes used styles in production

### Why MDX?

- **Flexibility**: Combine Markdown simplicity with React components
- **Developer Experience**: Write content in familiar Markdown syntax
- **Extensibility**: Embed interactive components in blog posts

### Docker Optimization

- **Multi-stage Build**: Reduces final image size
- **Alpine Linux**: Minimal base image for security and size
- **Non-root User**: Enhanced security
- **Health Checks**: Ensures service availability

## 🔍 SEO Features

- **Meta Tags**: Dynamic title, description for every page
- **Open Graph**: Rich social media previews
- **Twitter Cards**: Optimized Twitter sharing
- **Sitemap**: Auto-generated `sitemap.xml`
- **RSS Feed**: Auto-generated `rss.xml`
- **Semantic HTML**: Proper use of `<article>`, `<nav>`, `<main>`
- **Structured Data**: JSON-LD for articles

## 🧪 Testing Data Attributes

All interactive elements include `data-testid` attributes for automated testing:

- `data-testid="post-list"` - Post listing container
- `data-testid="post-card-{slug}"` - Individual post cards
- `data-testid="read-more-{slug}"` - Read more links
- `data-testid="pagination"` - Pagination container
- `data-testid="pagination-next"` - Next page button
- `data-testid="pagination-prev"` - Previous page button
- `data-testid="pagination-page-{n}"` - Page number links
- `data-testid="blog-post"` - Blog post article container
- `data-testid="post-title"` - Post title heading
- `data-testid="post-content"` - Post content container
- `data-testid="reading-time"` - Reading time indicator
- `data-testid="code-block"` - Code blocks
- `data-testid="optimized-image"` - Optimized images
- `data-testid="theme-toggle"` - Theme toggle button
- `data-testid="not-found-message"` - 404 page message

## 🚀 Performance

- **Static Generation**: All pages pre-rendered at build time
- **Image Optimization**: Automatic WebP conversion and responsive images
- **Code Splitting**: Automatic code splitting per page
- **Font Optimization**: Automatic font loading optimization
- **CSS Optimization**: Purged unused Tailwind styles
- **Bundle Analysis**: `npm run analyze` to visualize bundle size
- **Lazy Loading**: Automatic image lazy loading
- **Font Optimization**: `next/font` for self-hosted Google Fonts

## ♿ Accessibility
- **ARIA Labels**: Added to all interactive elements (pagination, buttons, links)
- **Semantic HTML**: Proper heading hierarchy and landmark regions
- **Keyboard Navigation**: Fully accessible via keyboard
- **Color Contrast**: Verified for both light and dark modes

## 🧪 Testing
- **Framework**: Jest + React Testing Library
- **Unit Tests**: Sample tests for Homepage and Components
- **Mocking**: CSS modules and environment variables mocked
- **Command**: `npm test` to run test suite

## 📦 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (includes sitemap and RSS generation)
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework  
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) - MDX processing
- [next-seo](https://github.com/garmeeh/next-seo) - SEO optimization
- [highlight.js](https://highlightjs.org/) - Syntax highlighting

## 📞 Support

For support, please open an issue in the repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
