export type HomeCardImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  kind: "ai" | "reference";
  credit?: string;
  guide?: string;
};

export const homeHero = {
  desktopSrc: "/images/home/hero/ai-encapsulated-crawl-space-wide.webp",
  desktopWidth: 1840,
  desktopHeight: 855,
  mobileSrc: "/images/home/hero/ai-encapsulated-crawl-space-mobile.webp",
  mobileWidth: 960,
  mobileHeight: 720,
  alt: "A white liner covers the ground and wraps masonry piers beneath wood joists.",
  mobileAlt: "A white liner wraps a support pier beneath wooden floor joists.",
};

export const homeServiceImages: Record<string, HomeCardImage> = {
  "crawl-space-encapsulation": {
    src: "/images/home/services/encapsulation.webp",
    width: 720,
    height: 480,
    alt: "Sealed crawl space with insulated walls, overhead ducts and a continuous floor liner.",
    kind: "reference",
    credit: "Courtesy of the U.S. Department of Energy. Source: Addison Homes.",
    guide: "https://basc.pnnl.gov/resource-guides/unvented-insulated-crawlspaces",
  },
  "vapor-barrier-installation": {
    src: "/images/home/services/vapor-barrier.webp",
    width: 630,
    height: 420,
    alt: "A white vapor barrier continues around the base of a concrete block pier.",
    kind: "reference",
    credit: "Courtesy of the U.S. Department of Energy. Source: Advanced Energy.",
    guide:
      "https://basc.pnnl.gov/resource-guides/capillary-break-crawlspace-floors-polyethylene-lapped-walls-and-piers-or-secured",
  },
  "crawl-space-dehumidifiers": {
    src: "/images/home/services/ai-dehumidifier.webp",
    width: 756,
    height: 504,
    alt: "A compact crawl space dehumidifier rests on blocks above the liner.",
    kind: "ai",
  },
  "crawl-space-mold-remediation": {
    src: "/images/home/services/ai-joist-staining.webp",
    width: 756,
    height: 504,
    alt: "Dark and pale spots on a wooden floor joist underneath a house.",
    kind: "ai",
  },
  "crawl-space-waterproofing": {
    src: "/images/home/services/ai-sump-pump.webp",
    width: 756,
    height: 504,
    alt: "A covered sump pump basin with a discharge pipe beside a block wall.",
    kind: "ai",
  },
  "structural-joist-repair": {
    src: "/images/home/services/ai-joist-repair.webp",
    width: 756,
    height: 504,
    alt: "New lumber fastened alongside an existing floor joist.",
    kind: "ai",
  },
  "crawl-space-insulation": {
    src: "/images/home/services/loose-insulation.webp",
    width: 750,
    height: 500,
    alt: "Loose fiberglass insulation hangs below the floor joists.",
    kind: "reference",
    credit: "Courtesy of the U.S. Department of Energy. Source: Steve Easley & Associates.",
    guide: "https://basc.pnnl.gov/diy-guides/look-crawlspace-moisture-issues",
  },
  "real-estate-crawl-space-inspections": {
    src: "/images/home/services/inspection.webp",
    width: 750,
    height: 500,
    alt: "An inspector in coveralls, a respirator and a headlamp examines a low crawl space.",
    kind: "reference",
    credit: "Courtesy of the U.S. Department of Energy. Source: Edward Louie Photography, PNNL.",
    guide: "https://basc.pnnl.gov/diy-guides/look-crawlspace-moisture-issues",
  },
};

export const homeAreaImage = {
  src: "/images/home/areas/ai-carolina-home.webp",
  width: 1200,
  height: 675,
  alt: "A two-story house with a shaded front porch and a crawl space access door in the brick foundation.",
};

export const homePhotoCreditLine =
  "Reference photos courtesy of the U.S. Department of Energy. Sources include Addison Homes, Advanced Energy, Steve Easley & Associates and Edward Louie Photography / PNNL.";
