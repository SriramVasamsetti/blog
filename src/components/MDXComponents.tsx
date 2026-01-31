/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from 'next/image';

const MDXComponents = {
    pre: (props: any) => (
        <pre {...props} data-testid="code-block" className="relative p-4 rounded-lg bg-[#1a1b26] overflow-x-auto my-4 border border-gray-700/50" />
    ),

    code: (props: any) => (
        <code {...props} className="text-sm font-mono" />
    ),
    img: (props: any) => (
        <Image
            {...props}
            data-testid="optimized-image"
            width={800}
            height={600}
            alt={props.alt || ''}
            className="rounded-lg my-6"
        />
    ),
    h1: (props: any) => (
        <h1 {...props} className="text-4xl font-bold mt-8 mb-4 text-gray-900 dark:text-gray-100" />
    ),
    h2: (props: any) => (
        <h2 {...props} className="text-3xl font-bold mt-8 mb-4 text-gray-900 dark:text-gray-100" />
    ),
    h3: (props: any) => (
        <h3 {...props} className="text-2xl font-bold mt-6 mb-3 text-gray-900 dark:text-gray-100" />
    ),
    p: (props: any) => (
        <p {...props} className="my-4 text-gray-700 dark:text-gray-300 leading-relaxed" />
    ),
    ul: (props: any) => (
        <ul {...props} className="my-4 ml-6 list-disc text-gray-700 dark:text-gray-300" />
    ),
    ol: (props: any) => (
        <ol {...props} className="my-4 ml-6 list-decimal text-gray-700 dark:text-gray-300" />
    ),
    li: (props: any) => (
        <li {...props} className="my-2" />
    ),
    strong: (props: any) => (
        <strong {...props} className="font-bold text-gray-900 dark:text-gray-100" />
    ),
    a: (props: any) => (
        <a {...props} className="text-blue-600 dark:text-blue-400 hover:underline" />
    ),
    blockquote: (props: any) => (
        <blockquote {...props} className="border-l-4 border-blue-500 pl-4 italic my-4 text-gray-700 dark:text-gray-300" />
    ),
};

export default MDXComponents;
