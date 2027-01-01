import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locations } from "@/content/locations";
import { services } from "@/content/services";
import { blogPosts, postPath } from "@/data/blog";

const siteUpdated = new Date("2027-01-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/contact",
    "/privacy",
    "/services",
    "/locations",
    "/crawl-space-encapsulation-cost",
    "/blog",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${site.url}${path || "/"}`,
      lastModified: siteUpdated,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      lastModified: siteUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...locations.map((location) => ({
      url: `${site.url}/locations/${location.slug}`,
      lastModified: siteUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${site.url}${postPath(post.slug)}`,
      lastModified: new Date(`${post.updated}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
