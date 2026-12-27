export type ReferencePhoto = {
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  credit: string;
  guide: string;
};

export type ComparisonPanel = {
  src: string;
  mobileSrc: string;
  alt: string;
};

export type ServiceComparison = {
  heading: string;
  title: string;
  caption: string;
  beforeLabel: string;
  afterLabel: string;
  staticSrc: string;
  staticWidth: number;
  staticHeight: number;
  staticAlt: string;
  before: ComparisonPanel;
  after: ComparisonPanel;
  width: number;
  height: number;
};

export type ServiceMedia = {
  comparison?: ServiceComparison;
  photos: ReferencePhoto[];
};

const photos = {
  standingWater: {
    src: "/images/photos/standing-water-in-crawl-space.webp",
    width: 705,
    height: 528,
    title: "Standing water",
    alt: "Water covers the ground around concrete block piers in a crawl space.",
    credit: "Courtesy of the U.S. Department of Energy. Source: Armin Rudd, Building Science Corporation.",
    guide: "https://basc.pnnl.gov/resource-guides/water-management-existing-crawlspace-floor",
  },
  exposedSoil: {
    src: "/images/photos/exposed-soil-brick-foundation.webp",
    width: 1000,
    height: 753,
    title: "Exposed ground",
    alt: "Loose plastic leaves damp soil exposed along a brick foundation in North Carolina.",
    credit: "Courtesy of the U.S. Department of Energy. Source: Cyrus Dastur and Bruce Davis.",
    guide: "https://basc.pnnl.gov/diy-guides/look-crawlspace-moisture-issues",
  },
  saggingInsulation: {
    src: "/images/photos/sagging-crawl-space-insulation.webp",
    width: 1000,
    height: 750,
    title: "Loose insulation",
    alt: "Fiberglass insulation hangs below the floor joists in a damp crawl space.",
    credit: "Courtesy of the U.S. Department of Energy. Source: Steve Easley & Associates.",
    guide: "https://basc.pnnl.gov/diy-guides/look-crawlspace-moisture-issues",
  },
  continuousLiner: {
    src: "/images/photos/continuous-crawl-space-liner.webp",
    width: 636,
    height: 476,
    title: "A continuous liner",
    alt: "A white vapor barrier covers the ground and extends around a block pier beneath insulated ducts.",
    credit: "Courtesy of the U.S. Department of Energy. Source: Advanced Energy.",
    guide:
      "https://basc.pnnl.gov/resource-guides/capillary-break-crawlspace-floors-polyethylene-lapped-walls-and-piers-or-secured",
  },
  pierWrap: {
    src: "/images/photos/vapor-barrier-around-pier.webp",
    width: 1000,
    height: 750,
    title: "Wrapping a support pier",
    alt: "A white liner wraps the base of a support pier below the ductwork.",
    credit: "Courtesy of the U.S. Department of Energy. Source: Habitat for Humanity of Catawba Valley.",
    guide: "https://basc.pnnl.gov/resource-guides/unvented-insulated-crawlspaces",
  },
  sealedDucts: {
    src: "/images/photos/sealed-crawl-space-ducts.webp",
    width: 1000,
    height: 663,
    title: "A sealed crawl space",
    alt: "A continuous floor liner and foil-faced wall insulation surround ductwork in a sealed crawl space.",
    credit: "Courtesy of the U.S. Department of Energy. Source: Addison Homes.",
    guide: "https://basc.pnnl.gov/resource-guides/unvented-insulated-crawlspaces",
  },
} as const;

export const serviceMedia: Record<string, ServiceMedia> = {
  "crawl-space-encapsulation": {
    comparison: {
      heading: "What does encapsulation look like?",
      title: "Block foundation",
      caption: "AI illustration of crawl space encapsulation. This example shows a fictional home.",
      beforeLabel: "Torn plastic exposes soil beside the concrete piers.",
      afterLabel: "A continuous white liner covers the soil and wraps the piers.",
      staticSrc: "/images/comparisons/ai-block-encapsulation.webp",
      staticWidth: 1248,
      staticHeight: 1244,
      staticAlt:
        "AI illustration of a fictional block foundation crawl space. Before: torn plastic exposes soil beside the concrete piers. After: a continuous white liner covers the soil and wraps the piers.",
      before: {
        src: "/images/slider/ai-block-before.webp",
        mobileSrc: "/images/slider/ai-block-before-640.webp",
        alt: "AI illustration, before encapsulation. Torn plastic exposes soil beside the concrete piers.",
      },
      after: {
        src: "/images/slider/ai-block-after.webp",
        mobileSrc: "/images/slider/ai-block-after-640.webp",
        alt: "AI illustration, after encapsulation. A continuous white liner covers the soil and wraps the piers.",
      },
      width: 1248,
      height: 622,
    },
    photos: [photos.continuousLiner, photos.sealedDucts],
  },
  "vapor-barrier-installation": {
    comparison: {
      heading: "How the liner fits around a pier",
      title: "Brick foundation",
      caption: "AI illustration of crawl space encapsulation. This example shows a fictional home.",
      beforeLabel: "Damp earth and loose plastic surround a brick pier.",
      afterLabel: "A fitted liner seals the soil around the brickwork.",
      staticSrc: "/images/comparisons/ai-brick-encapsulation.webp",
      staticWidth: 1248,
      staticHeight: 1244,
      staticAlt:
        "AI illustration of a fictional brick foundation crawl space. Before: damp earth and loose plastic surround a brick pier. After: a fitted liner seals the soil around the brickwork.",
      before: {
        src: "/images/slider/ai-brick-before.webp",
        mobileSrc: "/images/slider/ai-brick-before-640.webp",
        alt: "AI illustration, before encapsulation. Damp earth and loose plastic surround a brick pier.",
      },
      after: {
        src: "/images/slider/ai-brick-after.webp",
        mobileSrc: "/images/slider/ai-brick-after-640.webp",
        alt: "AI illustration, after encapsulation. A fitted liner seals the soil around the brickwork.",
      },
      width: 1248,
      height: 622,
    },
    photos: [photos.exposedSoil, photos.pierWrap],
  },
  "crawl-space-waterproofing": {
    photos: [photos.standingWater],
  },
  "crawl-space-insulation": {
    photos: [photos.saggingInsulation],
  },
};
