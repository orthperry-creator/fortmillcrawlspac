import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuickAnswer } from "@/components/QuickAnswer";
import { services } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crawl Space Services in Fort Mill, Rock Hill & Charlotte",
  description:
    "Crawl space encapsulation, vapor barriers, dehumidifiers, mold remediation, waterproofing, drainage, insulation, structural repair, and real estate inspections.",
  path: "/services",
});

const faqs = [
  {
    question: "Which crawl space service do I need?",
    answer:
      "Start with the symptom. Musty odor and high humidity often point to encapsulation and a dehumidifier. Standing water points to drainage. Sagging floors point to joist or sill repair. A moisture inspection sorts those apart.",
  },
];

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Crawl space services",
          description:
            "Crawl space encapsulation, vapor barriers, dehumidifiers, mold remediation, waterproofing, drainage, insulation, structural repair, and real estate inspections.",
          path: "/services",
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / Services
          </p>
          <h1>Crawl space services for Fort Mill and the Charlotte metro</h1>
          <QuickAnswer>
            Most wet crawl spaces in Fort Mill, Rock Hill, and Charlotte need a combination of
            moisture control and, when wood is damaged, structural repair. Encapsulation,
            vapor barriers, dehumidifiers, drainage, mold cleaning, insulation, and joist work
            are separate scopes. A free inspection decides which ones your house actually needs.
          </QuickAnswer>
        </div>
      </section>
      <section className="section">
        <div className="card-grid">
          {services.map((service) => (
            <article className="card" key={service.slug}>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <Link href={`/services/${service.slug}`}>Open {service.shortName} page</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Service FAQs</h2>
        <FaqList faqs={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
