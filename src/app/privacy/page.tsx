import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/config/site";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy for Fort Mill Crawl Space Inquiries",
  description: "Read how Fort Mill Crawl Space uses inspection request details, lead IDs, and visit attribution. Questions can go to inspections@fortmillcrawlspace.com.",
  path: "/privacy",
});

const faqs = [
  {
    question: "What happens to an inspection request?",
    answer:
      "Name, phone, email, town, symptoms, and notes are stored and emailed to the business owner so the request is not lost and can be scheduled or sent to a local service partner.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <section className="section prose">
        <p className="crumbs">
          <Link href="/">Home</Link> / Privacy
        </p>
        <h1>Privacy</h1>
        <p>
          When you request a free moisture inspection, {site.name} stores your name, phone,
          email, town, ZIP, service, symptoms, and notes so the request is not lost. Those
          details are used to schedule and follow up on the inspection.
        </p>
        <p>
          The request is emailed to the business owner at {site.leadNotifyEmail} so it can be
          scheduled or sent to a local service partner. The email includes a lead ID, the page
          where the form was sent, the first landing page, the referrer, and any campaign
          parameters from the visit. If a lead webhook is configured, the same request may also
          be forwarded to that destination. We do not sell inspection requests. Questions can go to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
