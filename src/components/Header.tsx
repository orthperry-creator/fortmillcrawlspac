import Link from "next/link";
import { site } from "@/config/site";
import { locations } from "@/content/locations";
import { services } from "@/content/services";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            FM
          </span>
          <span>
            <strong>{site.name}</strong>
            <small>Fort Mill · Rock Hill · Charlotte</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          <details>
            <summary>Services</summary>
            <div className="nav-panel">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  {service.name}
                </Link>
              ))}
            </div>
          </details>
          <details>
            <summary>Service areas</summary>
            <div className="nav-panel">
              {locations.map((location) => (
                <Link key={location.slug} href={`/locations/${location.slug}`}>
                  {location.name}, {location.state}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/crawl-space-encapsulation-cost">Cost guide</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">How we work</Link>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
          <Link className="btn btn-amber" href="/contact">
            Free inspection
          </Link>
        </div>
      </div>
    </header>
  );
}
