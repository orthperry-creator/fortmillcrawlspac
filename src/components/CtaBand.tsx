import Link from "next/link";
import { site } from "@/config/site";

export function CtaBand({
  title = "Book a free moisture inspection",
  body = site.inspectionPromise,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="cta-band">
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <div className="cta-band-actions">
        <a className="btn btn-amber" href={`tel:${site.phoneTel}`}>
          Call {site.phoneDisplay}
        </a>
        <Link className="btn btn-light" href="/contact">
          Request inspection
        </Link>
      </div>
    </section>
  );
}
