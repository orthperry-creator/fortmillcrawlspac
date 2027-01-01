import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { QuickAnswer } from "@/components/QuickAnswer";
import { site } from "@/config/site";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crawl Space Moisture Inspection Process, Fort Mill SC",
  description:
    "See how a Fort Mill crawl space inspection measures humidity and wood moisture, then explains a written repair scope. Book a free inspection.",
  path: "/about",
});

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
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How we work", path: "/about" },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / How we work
          </p>
          <h1>How we inspect and repair crawl spaces</h1>
          <QuickAnswer>
            We measure humidity and wood moisture, check for standing water and look at the
            condition of your insulation. We’ll explain what we found and what may be causing
            it. If repairs make sense, you’ll get a written scope and price range to review
            before you decide. There’s no obligation to hire us.
          </QuickAnswer>
        </div>
      </section>
      <section className="section prose">
        <h2>What you’ll learn from your free inspection</h2>
        <p>
          We measure humidity and wood moisture, check for standing water and look at the
          condition of your insulation. We’ll explain what we found and what may be causing it.
          If repairs make sense, you’ll get a written scope and price range to review before you
          decide. There’s no obligation to hire us.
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
      </section>
      <CtaBand />
    </>
  );
}
