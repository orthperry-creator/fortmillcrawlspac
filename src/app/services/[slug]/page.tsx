import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { PublicSources } from "@/components/PublicSources";
import { QuickAnswer } from "@/components/QuickAnswer";
import { ServiceMedia } from "@/components/ServiceMedia";
import { locations } from "@/content/locations";
import { getService, services } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: service.description,
          path: `/services/${service.slug}`,
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="crumbs">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
          </p>
          <h1>{service.h1}</h1>
          <QuickAnswer>{service.quickAnswer}</QuickAnswer>
        </div>
      </section>
      <section className="section two-col">
        <article className="prose">
          {service.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ServiceMedia slug={service.slug} />
          {service.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
          <h2>Signs this service may be needed</h2>
          <ul className="check-list">
            {service.signs.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
          <h2>What the scope usually includes</h2>
          <ul className="plain-list">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <PublicSources />
          <h2>{service.name} FAQs</h2>
          <FaqList faqs={service.faqs} />
          <h2>{service.name} in nearby towns</h2>
          <ul className="plain-list">
            {locations.map((location) => (
              <li key={location.slug}>
                <Link href={`/locations/${location.slug}`}>
                  {service.name} in {location.name}, {location.state}
                </Link>
              </li>
            ))}
          </ul>
          {related.length > 0 ? (
            <>
              <h2>Related crawl space services</h2>
              <ul className="plain-list">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services/${item.slug}`}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </article>
        <aside>
          <h2>Book a free moisture inspection</h2>
          <LeadForm defaultService={service.name} sourcePage={`/services/${service.slug}`} />
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
