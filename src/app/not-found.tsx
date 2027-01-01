import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Page Not Found | Fort Mill Crawl Space Help Guide",
  description:
    "That crawl space page is not on this site. Open Fort Mill services, town pages, or the cost guide, or book a free moisture inspection today.",
  path: "/404",
});

export default function NotFound() {
  return (
    <section className="section prose">
      <h1>Page not found</h1>
      <p>That crawl space page is not on this site. These pages cover the main services and towns.</p>
      <ul className="plain-list">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/services">Crawl space services</Link>
        </li>
        <li>
          <Link href="/locations">Service areas</Link>
        </li>
        <li>
          <Link href="/crawl-space-encapsulation-cost">Encapsulation cost guide</Link>
        </li>
        <li>
          <Link href="/blog">Homeowner guides</Link>
        </li>
        <li>
          <Link href="/contact">Book a free inspection</Link>
        </li>
      </ul>
    </section>
  );
}
