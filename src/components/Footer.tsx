import Link from "next/link";
import { site } from "@/config/site";
import { locations } from "@/content/locations";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p>{site.tagline}</p>
          <p>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>{site.hours}</p>
        </div>
        <div>
          <p className="footer-heading">Services</p>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="footer-heading">Service areas</p>
          {locations.map((location) => (
            <Link key={location.slug} href={`/locations/${location.slug}`}>
              {location.name}, {location.state}
            </Link>
          ))}
          <Link href="/crawl-space-encapsulation-cost">Encapsulation cost guide</Link>
        </div>
        <div>
          <p className="footer-heading">Company</p>
          <Link href="/about">How we work</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Free moisture inspection</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
      <p className="footer-note">
        {site.name} serves homeowners in Fort Mill, Rock Hill, Charlotte, and nearby towns.
        Inspection findings are based on the conditions observed that day.
      </p>
    </footer>
  );
}
