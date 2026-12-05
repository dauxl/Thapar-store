import type { Metadata } from "next";

type PageMeta = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
};

// Mirrors the head() meta each route had: title, description, og:*, twitter:card.
export function pageMetadata({ title, description, ogTitle, ogDescription }: PageMeta): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
    },
    twitter: { card: "summary_large_image" },
  };
}
