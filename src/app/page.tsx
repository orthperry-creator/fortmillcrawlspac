import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { QuickAnswer } from "@/components/QuickAnswer";
import { site } from "@/config/site";
import { homeFaqs } from "@/content/faqs";
import { locations } from "@/content/locations";
import { services } from "@/content/services";
import { blogPosts, formatBlogDate, postPath, readingTimeMinutes } from "@/data/blog";
import { homeAreaImage, homeHero, homePhotoCreditLine, homeServiceImages } from "@/data/home-media";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crawl Space Encapsulation in Fort Mill & Rock Hill",
  description:
    "Crawl space encapsulation and repair for Fort Mill, Rock Hill, and nearby towns. Book a free moisture inspection with humidity and wood-moisture notes.",
  path: "/",
});

const quickAnswer =
  "Crawl space encapsulation in Fort Mill, Rock Hill, and Charlotte typically costs about $6,000 to $15,000 when a sealed liner and dehumidifier are included. A vapor barrier alone often runs $2,000 to $4,500. Humid Piedmont summers and red clay soils keep many local crawl spaces wet. Book a free moisture inspection to get a written scope for your home.";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Crawl space encapsulation and repair",
          description: site.description,
          path: "/",
        })}
      />
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <link
        rel="preload"
        as="image"
        href={homeHero.desktopSrc}
        media="(min-width: 761px)"
      />
      <link
        rel="preload"
        as="image"
        href={homeHero.mobileSrc}
        media="(max-width: 760px)"
      />
      <section className="hero hero-photo">
        <picture className="hero-picture">
          <source
            media="(max-width: 760px)"
            srcSet={homeHero.mobileSrc}
            width={homeHero.mobileWidth}
            height={homeHero.mobileHeight}
          />
          <img
            src={homeHero.desktopSrc}
            width={homeHero.desktopWidth}
            height={homeHero.desktopHeight}
            alt={homeHero.alt}
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </picture>
        <div className="hero-inner">
          <p>Fort Mill · Rock Hill · Charlotte · York County</p>
          <h1>Crawl space repair for wet Carolina Piedmont homes</h1>
          <p>
            Encapsulation, vapor barriers, dehumidifiers, mold treatment, waterproofing, and
            joist repair for homeowners in Fort Mill, Rock Hill, Charlotte, Tega Cay, Indian
            Land, and Lake Wylie.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-amber" href="/contact">
              Book free moisture inspection
            </Link>
            <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>
              Call {site.phoneDisplay}
            </a>
          </div>
          <p className="hero-disclosure">
            AI illustration of a fictional encapsulated crawl space. This image does not show a
            company job.
          </p>
          <div className="hero-points">
            <div>
              <strong>Free moisture inspection</strong>
              <p>Humidity, wood moisture, drainage, and a plain-language scope.</p>
            </div>
            <div>
              <strong>Published cost ranges</strong>
              <p>Vapor barriers, encapsulation, and add-ons explained before you book.</p>
            </div>
            <div>
              <strong>Written repair scope</strong>
              <p>Humidity and wood-moisture notes first, then a clear recommendation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <QuickAnswer>{quickAnswer}</QuickAnswer>
        <h2>Crawl space services across the Charlotte metro</h2>
        <p className="lede">
          Start with what you’ve noticed at home. Puddles after a storm point to a different
          problem than dripping air ducts on a hot afternoon. Choose a service below or book a
          free moisture inspection if you’re unsure where to start.
        </p>
        <div className="card-grid">
          {services.map((service) => {
            const image = homeServiceImages[service.slug];
            return (
              <article className="card service-card" key={service.slug}>
                {image ? (
                  <figure className="service-card-media">
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      {image.kind === "ai" ? (
                        <span>AI illustration. Fictional example, not a company job.</span>
                      ) : (
                        <a href={image.guide} rel="noopener noreferrer">
                          {image.credit}
                        </a>
                      )}
                    </figcaption>
                  </figure>
                ) : null}
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <Link href={`/services/${service.slug}`}>Read about {service.shortName}</Link>
              </article>
            );
          })}
        </div>
        <p className="photo-credit-line">
          {homePhotoCreditLine}{" "}
          <a href="https://basc.pnnl.gov/help" rel="noopener noreferrer">
            DOE image reuse
          </a>
          . These photographs illustrate crawl space conditions. They are not Fort Mill Crawl
          Space jobs.
        </p>
      </section>

      <section className="section">
        <h2>How a crawl space inspection works</h2>
        <div className="three-col">
          {[
            ["1", "Measure", "We record humidity, wood moisture, standing water, and insulation condition."],
            ["2", "Explain", "You hear whether the issue is vapor, bulk water, mold, or structure."],
            ["3", "Scope", "If a repair is warranted, you get a written range before any work starts."],
          ].map(([num, title, body]) => (
            <article className="card process-step" key={title}>
              <span className="step-num">{num}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="area-intro">
          <div>
            <h2>Local crawl space pages</h2>
            <p className="lede">
              These pages cover Fort Mill, Rock Hill, Indian Land, Tega Cay, Lake Wylie, and
              South Charlotte, plus Charlotte. The house photo is an AI illustration of a
              fictional home. It is not a specific neighborhood, address, or company project.
            </p>
          </div>
          <figure className="area-photo">
            <img
              src={homeAreaImage.src}
              alt={homeAreaImage.alt}
              width={homeAreaImage.width}
              height={homeAreaImage.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>AI illustration. Fictional home, not a local listing or job.</figcaption>
          </figure>
        </div>
        <div className="card-grid">
          {locations.map((location) => (
            <article className="card" key={location.slug}>
              <h3>
                {location.name}, {location.state}
              </h3>
              <p>{location.description}</p>
              <Link href={`/locations/${location.slug}`}>
                Crawl space help in {location.name}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Crawl space homeowner guides</h2>
        <p className="lede">
          Plain-language articles on encapsulation, cost, moisture, and inspections for Fort
          Mill and nearby towns.
        </p>
        <div className="card-grid">
          {blogPosts.map((post) => (
            <article className="card" key={post.slug}>
              <p className="blog-meta">
                {formatBlogDate(post.published)} · {readingTimeMinutes(post)} min read
              </p>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <Link href={postPath(post.slug)}>Read the guide</Link>
            </article>
          ))}
        </div>
        <p>
          <Link href="/blog">See all crawl space articles</Link>
        </p>
      </section>

      <section className="section two-col">
        <div>
          <h2>Crawl space questions homeowners ask first</h2>
          <FaqList faqs={homeFaqs} />
        </div>
        <div>
          <h2>Request a free inspection</h2>
          <LeadForm sourcePage="/" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
