import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { QuickAnswer } from "@/components/QuickAnswer";
import { RichText } from "@/components/RichText";
import { site } from "@/config/site";
import {
  blogPosts,
  formatBlogDate,
  getPost,
  postPath,
  readingTimeMinutes,
} from "@/data/blog";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: postPath(post.slug),
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = postPath(post.slug);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          path,
          published: post.published,
          updated: post.updated,
        })}
      />
      <JsonLd data={faqJsonLd(post.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {post.h1}
          </p>
          <p className="blog-meta blog-meta-hero">
            {formatBlogDate(post.published)} · {readingTimeMinutes(post)} min read
          </p>
          <h1>{post.h1}</h1>
          <ul className="blog-tags blog-tags-hero">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <QuickAnswer>{post.quickAnswer}</QuickAnswer>
        </div>
      </section>
      <section className="section two-col">
        <article className="prose">
          {post.intro.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
          {post.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.bullets ? (
                <ul className="plain-list">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <h2>Related crawl space guides</h2>
          <ul className="plain-list">
            {blogPosts
              .filter((item) => item.slug !== post.slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link href={postPath(item.slug)}>{item.h1}</Link>
                </li>
              ))}
          </ul>
          <h2>Related crawl space pages</h2>
          <ul className="plain-list">
            {post.relatedLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <h2>Frequently asked questions</h2>
          <FaqList faqs={post.faqs} />
        </article>
        <aside>
          <h2>Book a free moisture inspection</h2>
          <p>
            Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or send the form.
            Humidity, wood-moisture, and drainage notes first. No obligation to hire.
          </p>
          <LeadForm sourcePage={path} />
        </aside>
      </section>
      <CtaBand
        title="Book a free moisture inspection"
        body={`Call ${site.phoneDisplay}. ${site.inspectionPromise}`}
      />
    </>
  );
}
