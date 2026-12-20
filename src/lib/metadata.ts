import type { Metadata } from "next";

interface PageInfo {
    title: string;
    description: string;
    path: string;
    image: { url: string; width: number; height: number; alt: string };
}

export function pageMetadata({ title, description, path, image }: PageInfo): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            siteName: "José Acosta",
            title,
            description,
            url: path,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}
