import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { PublicSources } from "@/components/PublicSources";
import { QuickAnswer } from "@/components/QuickAnswer";
import { getLocation, locations } from "@/content/locations";
import { services } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return pageMetadata({
    title: location.title,
    description: location.description,
    path: `/locations/${location.slug}`,
  });
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: `Crawl space repair in ${location.name}, ${location.state}`,
          description: location.description,
          path: `/locations/${location.slug}`,
          areaServed: [`${location.name}, ${location.state}`],
        })}
      />
      <JsonLd data={faqJsonLd(location.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/locations" },
          { name: `${location.name}, ${location.state}`, path: `/locations/${location.slug}` },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / <Link href="/locations">Service areas</Link> /{" "}
            {location.name}
          </p>
          <h1>{location.h1}</h1>
          <QuickAnswer>{location.quickAnswer}</QuickAnswer>
        </div>
      </section>
      <section className="section two-col">
        <article className="prose">
          {location.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {location.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
          <h2>Neighborhoods and areas we inspect</h2>
          <ul className="plain-list">
            {location.neighborhoods.map((neighborhood) => (
              <li key={neighborhood}>{neighborhood}</li>
            ))}
          </ul>
          {location.slug === "tega-cay-sc" ? (
            <p>
              Lake Wylie shoreline and village homes are covered on the{" "}
              <Link href="/locations/lake-wylie-sc">Lake Wylie crawl space page</Link>.
            </p>
          ) : null}
          {location.slug === "lake-wylie-sc" ? (
            <p>
              Peninsula homes in Tega Cay are covered on the{" "}
              <Link href="/locations/tega-cay-sc">Tega Cay crawl space page</Link>.
            </p>
          ) : null}
          <h2>Crawl space services in {location.name}</h2>
          <ul className="plain-list">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  {service.name} for {location.name} homes
                </Link>
              </li>
            ))}
          </ul>
          <PublicSources />
          <h2>{location.name} crawl space FAQs</h2>
          <FaqList faqs={location.faqs} />
        </article>
        <aside>
          <h2>Free inspection in {location.name}</h2>
          <LeadForm
            defaultTown={
              location.slug === "tega-cay-sc"
                ? "Tega Cay"
                : location.slug === "lake-wylie-sc"
                  ? "Lake Wylie"
                  : location.slug === "south-charlotte-nc"
                    ? "South Charlotte"
                    : location.name === "Charlotte"
                      ? "Charlotte"
                      : location.name
            }
            sourcePage={`/locations/${location.slug}`}
          />
        </aside>
      </section>
      <CtaBand title={`Book a free moisture inspection in ${location.name}`} />
    </>
  );
}
