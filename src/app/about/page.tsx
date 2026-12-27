import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuickAnswer } from "@/components/QuickAnswer";
import { site } from "@/config/site";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How Fort Mill Crawl Space Inspections and Repairs Work",
  description:
    "How Fort Mill Crawl Space inspects moisture, writes a scope, and repairs crawl spaces without invented reviews or license claims.",
  path: "/about",
});

const faqs = [
  {
    question: "Why are there no customer reviews on this site?",
    answer:
      "This site does not invent testimonials, star ratings, or years-in-business claims. Trust is built with a documented inspection, a written scope, and local building-science explanations.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Crawl space inspection and repair process",
          description: site.description,
          path: "/about",
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How we work", path: "/about" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <h1>How we inspect and repair crawl spaces</h1>
          <QuickAnswer>
            Fort Mill Crawl Space starts with a free moisture inspection, then a written scope
            if a repair is warranted. We explain humidity, wood moisture, drainage, and
            structure in plain language. This site does not invent reviews, star ratings, or
            license numbers. The inspection notes are the proof of what your crawl space needs.
          </QuickAnswer>
        </div>
      </section>
      <section className="section prose">
        <h2>What we will and will not claim</h2>
        <p>
          {site.inspectionPromise} We do not publish fabricated testimonials or years-in-business
          claims. When a tracking phone number, partner license, or insurance certificate is
          ready, it belongs in the site config and on this page as a real credential.
        </p>
        <h2>The repair sequence</h2>
        <ol className="plain-list">
          <li>Find the moisture source: soil vapor, humid air, runoff, groundwater, or a leak.</li>
          <li>Dry the crawl space and repair damaged wood if structure is involved.</li>
          <li>Install the liner, seal, and humidity control the readings support.</li>
          <li>Walk the finished scope and record humidity after the work.</li>
        </ol>
        <h2>Piedmont building science, briefly</h2>
        <p>
          Red clay drains slowly. Summer dew points stay high. Open crawl space vents often
          admit more moisture than they remove. Wood that stays wet can decay. Those facts
          drive the recommendations on every service and city page.
        </p>
        <h2>About FAQs</h2>
        <FaqList faqs={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
