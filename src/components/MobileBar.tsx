import Link from "next/link";
import { site } from "@/config/site";

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a className="btn btn-navy" href={`tel:${site.phoneTel}`}>
        Call {site.phoneDisplay}
      </a>
      <Link className="btn btn-amber" href="/contact">
        Free inspection
      </Link>
    </div>
  );
}
