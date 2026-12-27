import Link from "next/link";
import { RichText } from "@/components/RichText";
import type { FaqItem } from "@/content/types";

export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <details key={faq.question} className="faq-item">
          <summary>{faq.question}</summary>
          <p>
            <RichText text={faq.answer} />
          </p>
          {faq.links && faq.links.length > 0 ? (
            <p className="faq-links">
              {faq.links.map((link) =>
                link.href.startsWith("/") ? (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.href} href={link.href} rel="noopener noreferrer">
                    {link.label}
                  </a>
                ),
              )}
            </p>
          ) : null}
        </details>
      ))}
    </div>
  );
}
