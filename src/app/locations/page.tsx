import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuickAnswer } from "@/components/QuickAnswer";
import { locations } from "@/content/locations";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crawl Space Service Area Pages near Fort Mill, SC",
  description:
    "Find crawl space repair pages for Fort Mill, Rock Hill, Indian Land, Tega Cay, Lake Wylie, and South Charlotte. Book a free moisture inspection.",
  path: "/locations",
});

const faqs = [
  {
    question: "Which towns do you serve for crawl space repair?",
    answer:
      "Fort Mill, Rock Hill, Charlotte, Tega Cay, Lake Wylie, Indian Land, Pineville, Matthews, and nearby York County and South Charlotte towns.",
  },
];

export default function LocationsIndexPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Crawl space repair across the Fort Mill and Charlotte service area",
          description:
            "Crawl space encapsulation and moisture repair for Fort Mill, Rock Hill, Charlotte, and nearby towns.",
          path: "/locations",
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/locations" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / Service areas
          </p>
          <h1>Crawl space service areas around Fort Mill</h1>
          <QuickAnswer>
            We inspect and repair crawl spaces in Fort Mill, Rock Hill, Charlotte, Tega Cay,
            Lake Wylie, and Indian Land, plus nearby Pineville and Matthews. Each town page
            covers local soils, housing stock, and humidity, because a lakefront crawl space
            is not the same job as a 1990s Fort Mill vented crawl space.
          </QuickAnswer>
        </div>
      </section>
      <section className="section">
        <div className="card-grid">
          {locations.map((location) => (
            <article className="card" key={location.slug}>
              <h2>
                {location.name}, {location.state}
              </h2>
              <p>{location.description}</p>
              <Link href={`/locations/${location.slug}`}>
                {location.name} crawl space page
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Service area FAQs</h2>
        <FaqList faqs={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
