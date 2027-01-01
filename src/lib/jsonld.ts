import { site } from "@/config/site";
import type { FaqItem } from "@/content/types";

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: site.phoneTel,
    email: site.email,
    description: site.description,
    image: `${site.url}/og.jpg`,
    areaServed: [
      "Fort Mill, SC",
      "Rock Hill, SC",
      "Indian Land, SC",
      "Tega Cay, SC",
      "Lake Wylie, SC",
      "South Charlotte, NC",
    ].map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    priceRange: "$$",
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": `${site.url}/#business` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      },
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated: string;
}) {
  const url = `${site.url}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    datePublished: input.published,
    dateModified: input.updated,
    mainEntityOfPage: url,
    url,
    image: `${site.url}/og.jpg`,
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@id": `${site.url}/#business`,
    },
  };
}

export function collectionPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  posts: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: `${site.url}${input.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: site.name,
      url: site.url,
    },
    hasPart: input.posts.map((post) => ({
      "@type": "BlogPosting",
      name: post.name,
      url: `${site.url}${post.path}`,
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${site.url}${input.path}`,
    provider: {
      "@id": `${site.url}/#business`,
    },
    areaServed: (input.areaServed ?? site.serviceAreas).map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    serviceType: input.name,
  };
}
