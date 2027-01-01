import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { QuickAnswer } from "@/components/QuickAnswer";
import { site } from "@/config/site";
import { blogPosts, formatBlogDate, postPath, readingTimeMinutes } from "@/data/blog";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crawl Space Blog for Fort Mill, Rock Hill & Charlotte",
  description:
    "Homeowner guides on crawl space encapsulation, cost, vapor barriers, dehumidifiers, moisture, mold, insulation, repair, inspections, winter vents and frozen pipes, and SC CL-100 / NC WDIR home-sale prep in the Carolina Piedmont.",
  path: "/blog",
});

const quickAnswer =
  "The Fort Mill Crawl Space blog explains crawl space encapsulation, cost, vapor barriers, dehumidifiers, moisture control, waterproofing, mold, insulation, repair, inspections, winter vents and frozen pipes, and how crawl space moisture shows up on SC CL-100 and NC WDIR home-sale reports. Start with a homeowner guide, then book a free moisture inspection if your crawl space is wet, musty, or part of a sale.";

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Crawl space blog",
          description:
            "Homeowner guides on crawl space encapsulation, repair, and home-sale moisture reports for Fort Mill and the Charlotte metro.",
          path: "/blog",
          posts: blogPosts.map((post) => ({
            name: post.title,
            path: postPath(post.slug),
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / Blog
          </p>
          <h1>Crawl space guides for Carolina Piedmont homes</h1>
          <QuickAnswer>{quickAnswer}</QuickAnswer>
        </div>
      </section>
      <section className="section">
        <div className="card-grid">
          {blogPosts.map((post) => (
            <article className="card" key={post.slug}>
              <p className="blog-meta">
                {formatBlogDate(post.published)} · {readingTimeMinutes(post)} min read
              </p>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <ul className="blog-tags">
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link href={postPath(post.slug)}>Read the guide</Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand
        title="Book a free moisture inspection"
        body={`${site.inspectionPromise} Call ${site.phoneDisplay}.`}
      />
    </>
  );
}
