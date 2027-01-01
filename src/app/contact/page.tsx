import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { QuickAnswer } from "@/components/QuickAnswer";
import { site } from "@/config/site";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Free Crawl Space Inspection in Fort Mill, SC",
  description:
    "Request a free crawl space moisture inspection in Fort Mill, Rock Hill, or Tega Cay. Call (803) 735-6960 or send the form to schedule a visit.",
  path: "/contact",
});

const faqs = [
  {
    question: "Is the crawl space inspection really free?",
    answer:
      "Yes. The moisture inspection is free and there is no obligation to hire. You get humidity and wood-moisture findings and a repair recommendation if one is warranted.",
  },
  {
    question: "What towns can request an inspection?",
    answer:
      "Fort Mill, Rock Hill, Charlotte, Tega Cay, Indian Land, Lake Wylie, Pineville, Matthews, and nearby towns listed on the form.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Free crawl space moisture inspection",
          description: "Free crawl space moisture inspection for Fort Mill and nearby towns.",
          path: "/contact",
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free inspection", path: "/contact" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / Free inspection
          </p>
          <h1>Book a free crawl space moisture inspection</h1>
          <QuickAnswer>
            {`A free moisture inspection is the next step if your Fort Mill, Rock Hill, or Charlotte crawl space is musty, wet, humid, or showing sagging floors. Call ${site.phoneDisplay} or send the form with your town, symptoms, and the service you think you need. We use those details only to schedule the visit.`}
          </QuickAnswer>
        </div>
      </section>
      <section className="section two-col">
        <div>
          <h2>What to have ready</h2>
          <ul className="plain-list">
            <li>Town and ZIP</li>
            <li>Symptoms such as standing water, musty odor, or sagging floors</li>
            <li>Whether the house is listed, under contract, or owner-occupied</li>
            <li>Any deadline from a buyer, seller, or agent</li>
          </ul>
          <p>
            Prefer to talk? Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or
            email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
        <LeadForm sourcePage="/contact" />
      </section>
      <section className="section">
        <h2>Inspection FAQs</h2>
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
