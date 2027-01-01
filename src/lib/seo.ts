import type { Metadata } from "next";
import { site } from "@/config/site";

const ogImage = {
  url: `${site.url}/og.jpg`,
  width: 1200,
  height: 630,
  alt: "Fort Mill Crawl Space encapsulated crawl space illustration",
};

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = `${site.url}${input.path === "/" ? "" : input.path}`;
  const type = input.type ?? "website";
  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: { canonical: url || site.url },
    openGraph: {
      title: input.title,
      description: input.description,
      url: url || site.url,
      siteName: site.name,
      locale: "en_US",
      type,
      images: [ogImage],
      ...(type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage.url],
    },
  };
}
