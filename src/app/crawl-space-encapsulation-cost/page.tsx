import Link from "next/link";
import { CostEstimator } from "@/components/CostEstimator";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuickAnswer } from "@/components/QuickAnswer";
import { costFaqs } from "@/content/faqs";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crawl Space Encapsulation Cost in Fort Mill, Rock Hill & Charlotte",
  description:
    "Published crawl space encapsulation cost ranges for Fort Mill, Rock Hill, and Charlotte, plus an instant ballpark estimator and free moisture inspection request.",
  path: "/crawl-space-encapsulation-cost",
});

const quickAnswer =
  "Crawl space encapsulation cost in Fort Mill, Rock Hill, and Charlotte usually starts around $2,000 to $4,500 for a vapor barrier and about $6,000 to $15,000 for full encapsulation with a dehumidifier. Drainage, sump pumps, mold cleaning, and joist repair add to that range. Use the estimator for a ballpark, then book a free inspection for a written price.";

export default function CostPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Crawl space encapsulation cost estimate",
          description:
            "Published market ranges and a ballpark estimator for crawl space encapsulation in the Fort Mill and Charlotte area.",
          path: "/crawl-space-encapsulation-cost",
        })}
      />
      <JsonLd data={faqJsonLd(costFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Encapsulation cost", path: "/crawl-space-encapsulation-cost" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / Encapsulation cost
          </p>
          <h1>Crawl space encapsulation cost in Fort Mill, Rock Hill, and Charlotte</h1>
          <QuickAnswer>{quickAnswer}</QuickAnswer>
        </div>
      </section>
      <section className="section prose">
        <h2>Published market ranges</h2>
        <p>
          These are planning ranges for typical single-family crawl spaces in this metro, not
          a bid. Access, square footage, standing water, and wood damage change the price.
        </p>
        <table className="price-table">
          <thead>
            <tr>
              <th>Scope</th>
              <th>Typical range</th>
              <th>What moves the price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vapor barrier installation</td>
              <td>$2,000–$4,500</td>
              <td>Square footage, 12-mil vs 20-mil, pier detailing</td>
            </tr>
            <tr>
              <td>Full encapsulation + dehumidifier</td>
              <td>$6,000–$15,000</td>
              <td>Wall liner, vent sealing, dehumidifier size, access</td>
            </tr>
            <tr>
              <td>Drainage, sump, or mold add-ons</td>
              <td>Quoted after inspection</td>
              <td>Standing water, discharge path, cleaning, insulation removal</td>
            </tr>
          </tbody>
        </table>
        <h2>Why two houses on the same street get different numbers</h2>
        <p>
          One crawl space may be dry with a missing liner. The next may have mud, wet
          fiberglass, and a soft sill. Square footage matters, but moisture source and access
          matter more. That is why the estimator is a ballpark and the inspection is the quote.
        </p>
      </section>
      <section className="section">
        <CostEstimator />
      </section>
      <section className="section">
        <h2>Crawl space cost FAQs</h2>
        <FaqList faqs={costFaqs} />
      </section>
      <CtaBand />
    </>
  );
}
