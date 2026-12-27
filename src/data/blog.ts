import type { FaqItem } from "@/content/types";

export type BlogSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type BlogLink = {
  href: string;
  label: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  published: string;
  updated: string;
  tags: string[];
  keywords: string[];
  quickAnswer: string;
  intro: string[];
  sections: BlogSection[];
  faqs: FaqItem[];
  relatedLinks: BlogLink[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "crawl-space-encapsulation-homeowner-guide",
    title: "Crawl Space Encapsulation Guide for Fort Mill, Rock Hill & Charlotte",
    description:
      "A homeowner guide to crawl space encapsulation, cost, vapor barriers, dehumidifiers, moisture control, waterproofing, mold, insulation, repair, and inspections in the Carolina Piedmont.",
    h1: "Crawl space encapsulation guide for Fort Mill and the Charlotte metro",
    published: "2026-12-26",
    updated: "2026-12-26",
    tags: [
      "Encapsulation",
      "Moisture control",
      "Fort Mill",
      "Rock Hill",
      "Charlotte",
    ],
    keywords: [
      "crawl space encapsulation",
      "crawl space encapsulation cost",
      "crawl space vapor barrier",
      "crawl space dehumidifier",
      "crawl space moisture control",
      "crawl space waterproofing",
      "crawl space mold remediation",
      "crawl space insulation",
      "crawl space repair",
      "crawl space inspection",
    ],
    quickAnswer:
      "Crawl space encapsulation seals the soil, foundation walls, and vents so humid outdoor air and ground moisture stay out of a Fort Mill, Rock Hill, Tega Cay, Indian Land, or Charlotte home. Full encapsulation with a dehumidifier commonly costs about $6,000 to $15,000. A vapor barrier alone often runs $2,000 to $4,500. Start with a free moisture inspection so the scope matches the water, mold, and wood conditions actually in the crawl space.",
    intro: [
      "If the first floor smells musty in July, the fiberglass under the house is falling down, or a home inspector wrote “damp crawl space,” you are dealing with a Carolina Piedmont moisture problem, not a cosmetic one. Fort Mill, Rock Hill, Tega Cay, Indian Land, and the Charlotte metro sit on red clay that drains slowly. Summers stay humid for months. Many houses were built with open foundation vents that were supposed to dry the crawl space and often do the opposite.",
      "This guide walks through crawl space encapsulation and the related jobs homeowners search for most: cost, vapor barriers, dehumidifiers, moisture control, waterproofing, mold, insulation, structural repair, and inspections, including how those findings sit next to a South Carolina CL-100. The numbers below match the published ranges on this site. They are planning ranges, not a bid for your house.",
    ],
    sections: [
      {
        heading: "Crawl space encapsulation: what sealing actually changes",
        body: [
          "Crawl space encapsulation is a closed-system repair. A reinforced liner covers the soil and usually runs up the foundation walls. Seams are overlapped and taped. Vents are closed. Rim joists are air-sealed. When the space still cannot hold a stable humidity level, a crawl-space-rated dehumidifier finishes the job. The goal is wood, insulation, and indoor air that stay dry through a humid Carolina summer.",
          "A vented crawl space depends on outdoor air to carry moisture away. In a dry climate that can work. In Fort Mill and Charlotte, July air is often wetter than the crawl space. Warm humid air enters the vents, hits cooler joists, ducts, and masonry, and leaves condensation behind. That is why closing the vents without a liner and humidity control is not encapsulation, and why a liner laid loosely on dirt is not encapsulation either.",
          "Encapsulation is usually the right conversation when humidity stays high, insulation is wet, ducts sweat, or a musty odor shows up upstairs. It is the wrong first step if water is standing on the soil. Bulk water has to be managed before a sealed liner can last. Read the local service pages for [Fort Mill](/locations/fort-mill-sc), [Rock Hill](/locations/rock-hill-sc), [Charlotte](/locations/charlotte-nc), [Tega Cay and Lake Wylie](/locations/tega-cay-lake-wylie-sc), and [Indian Land](/locations/indian-land-sc) if you want town-specific notes, then compare them with the [encapsulation service page](/services/crawl-space-encapsulation).",
        ],
        bullets: [
          "Soil and wall liner, not a scrap of plastic over part of the dirt",
          "Closed vents and sealed rim joists so outdoor air is no longer the drying plan",
          "Humidity control when the sealed space still runs wet in summer",
          "Drainage first if water ponds after rain",
        ],
      },
      {
        heading: "Crawl space encapsulation cost in this metro",
        body: [
          "Crawl space encapsulation cost in Fort Mill, Rock Hill, and Charlotte usually starts around $2,000 to $4,500 for a vapor barrier and about $6,000 to $15,000 for full encapsulation with a dehumidifier. Drainage, sump pumps, mold cleaning, wet-insulation removal, and joist repair are quoted after inspection because those conditions vary widely from house to house.",
          "Two homes on the same street can land in different parts of that range. Square footage, crawl height, pier count, rock or debris, a failing existing liner, and whether anyone can actually work in the space all change labor. A low quote that skips wall coverage, vent sealing, or humidity control is often a different product, not a better price for the same job.",
          "Use the [encapsulation cost guide](/crawl-space-encapsulation-cost) for the published table and ballpark estimator. Treat the estimator as a planning range. The free moisture inspection is what turns that range into a written scope for your crawl space.",
        ],
      },
      {
        heading: "Crawl space vapor barrier: 6-mil vs 12-mil vs 20-mil",
        body: [
          "A crawl space vapor barrier is the liner that slows moisture moving out of the soil. Thickness and installation quality both matter. A 6-mil sheet is thin polyethylene. It shows up in older homes and big-box rolls. It punctures easily, tears at piers, and is a poor long-term ground cover when people or technicians have to crawl the space.",
          "A 12-mil liner is a common residential choice for a clean, accessible crawl space with light traffic. A 20-mil reinforced liner is thicker and more puncture resistant. It holds up better when the soil is uneven, storage or service traffic is likely, or the encapsulation is meant to last as a finished floor. Reinforcement matters as much as the mil number: a reinforced 12-mil or 20-mil sheet resists tearing better than an unreinforced film of the same thickness.",
          "The liner has to be detailed, not just rolled out. Seams need overlap and tape. Piers need wraps. The sheet should reach the walls, and on a full encapsulation it should continue up the foundation. Penetrations for plumbing and wiring need to be sealed. A 20-mil scrap that leaves bare dirt at the edges will still feed humidity into the joists. See [vapor barrier installation](/services/vapor-barrier-installation) for how a soil cover differs from full encapsulation.",
        ],
      },
      {
        heading: "Crawl space dehumidifier: sizing, drainage, and why portable units fall short",
        body: [
          "A crawl space dehumidifier is built for a dirty, unconditioned cavity, not a bedroom. Sizing depends on cubic volume, how tight the encapsulation is, and how much moisture still enters through leaks and masonry. An undersized unit runs constantly and still loses the humidity battle in August. An oversized unit that cannot drain will shut down or dump water back into the space.",
          "Drainage is not optional. The unit needs a condensate line to a sump, a condensate pump, or a gravity drain to daylight or an approved receptor. A bucket that someone has to empty is not a crawl space plan. Filters need access. The unit should sit on the liner or a pad, not in mud.",
          "Portable household dehumidifiers are the usual DIY attempt. They ice up or overheat in crawl space conditions, hold little water, and are rarely ducted or drained. They can take the edge off a small area for a short time. They do not replace a sealed crawl space and a unit meant to run through a humid season. Details are on the [crawl space dehumidifier page](/services/crawl-space-dehumidifiers).",
        ],
      },
      {
        heading: "Crawl space moisture control and the 55% humidity target",
        body: [
          "Crawl space moisture control is the daily result of the whole system: drainage, liner, air sealing, and dehumidification. A practical target used by many building-science references is to keep crawl space relative humidity under 55%. Above that, wood moisture climbs, musty odor becomes more likely, and mold has a friendlier surface. Brief seasonal spikes can happen. A crawl space that sits at 70% or higher for weeks is not under control.",
          "Condensation is the summer signature here. Ducts sweat. The underside of the subfloor feels damp. Insulation holds water and then sags. In shoulder seasons the crawl space can look better for a few weeks, which is why a single dry visit in April can miss the real problem. Wood moisture meters and a hygrometer reading tell a clearer story than a glance from the access hatch.",
          "Moisture also rides the stack effect. Air leaks at the rim joist, plumbing holes, and the crawl access let damp crawl air move into first-floor rooms. Homeowners often notice the smell upstairs before they ever open the hatch. Moisture control is finished when humidity, wood readings, and indoor odor all move in the right direction, not when a plastic sheet is visible from the hatch.",
        ],
      },
      {
        heading: "Crawl space waterproofing: standing water, drains, and sump pumps",
        body: [
          "Crawl space waterproofing deals with liquid water, not just humid air. After a Piedmont storm, red clay sheds slowly. Downspouts that dump next to the foundation, negative grade, and clogged drains send water under the house. Standing water wets piers, saturates insulation, and makes encapsulation fail from below.",
          "Interior drainage is the usual crawl space answer when water enters at the footing or through the soil. A French drain collects water along the interior perimeter and carries it to a sump. The sump pump lifts that water out to a discharge point away from the foundation. Exterior grading and downspout extensions still matter; a pump cannot outrun a roof that dumps against the wall.",
          "Waterproofing and encapsulation are partners. Drain and dry the space, then seal it. Installing a liner over mud traps water against wood and hides the next flood. If you have seen puddles, silt lines, or a sump that never runs because it was never installed, start with [crawl space waterproofing](/services/crawl-space-waterproofing) and a moisture inspection.",
        ],
      },
      {
        heading: "Crawl space mold remediation and musty smells upstairs",
        body: [
          "Crawl space mold remediation starts with moisture, not fragrance. Musty smells upstairs are often crawl air moving into the living space. Wood-destroying fungi need wet wood. Surface mold and staining on joists, sills, and the subfloor are signs the crawl space has stayed damp long enough for growth.",
          "Safe treatment means finding the water source, removing wet insulation that cannot be cleaned, drying the wood, and cleaning affected surfaces with methods suited to the material. Fogging a wet crawl space and leaving the vents open usually fails. So does painting over staining while humidity stays high. People with mold sensitivity should stay out of the work area and follow the inspector’s access notes.",
          "Encapsulation helps because it lowers the humidity that mold needs. It is not a substitute for cleaning active growth or replacing wood that has lost strength. If the odor is in the house or you can see growth from the hatch, use the [mold remediation page](/services/crawl-space-mold-remediation) and book an inspection before anyone starts demolition.",
        ],
      },
      {
        heading: "Crawl space insulation: wet batts vs sealed walls and rim joists",
        body: [
          "Crawl space insulation fails here when fiberglass batts sit in a damp, vented cavity. Batts absorb moisture, lose R-value, and fall onto the soil. Wet insulation then holds water against the subfloor and becomes a mold surface. Replacing batts without fixing humidity usually repeats the same failure in a season or two.",
          "In a sealed crawl space, the insulation strategy changes. The floor above can stay uninsulated in many designs because the crawl space itself is brought closer to indoor conditions. The foundation walls and rim joists become the thermal and air boundary. Rim joist sealing stops a major leak path. Wall insulation, when specified, belongs on a dry foundation, not over damp masonry with open vents.",
          "If you can see fallen batts from the hatch, plan on removal as part of the moisture repair. New insulation only makes sense after the crawl space can stay dry. The [crawl space insulation page](/services/crawl-space-insulation) covers that sequence.",
        ],
      },
      {
        heading: "Crawl space repair for bouncy floors, joists, and subfloors",
        body: [
          "Crawl space repair is the structural side of chronic moisture. Joists, girders, sills, and the subfloor are wood. When wood moisture stays high, fasteners loosen, members cup or sag, and floors feel bouncy. In worse cases, fungal decay softens the ends of joists where they sit on a damp sill.",
          "The repair order matters. Dry the crawl space, then sister or replace damaged members, add support where spans or piers are inadequate, and fix the subfloor if it has delaminated. Jacking a wet floor without moisture control puts the new work back into the same conditions. Encapsulation without checking structure can hide a joist that already needs help.",
          "Tell the inspector if a hallway dips, tile has cracked, or a door started rubbing after a wet summer. Those are clues, not a diagnosis. [Structural joist repair](/services/structural-joist-repair) is scoped after moisture readings and a look at the framing, not from the symptom alone.",
        ],
      },
      {
        heading: "Crawl space inspection, including SC CL-100 real estate reports",
        body: [
          "A crawl space inspection should measure, not just glance. A proper moisture and structural visit checks access and clearance, relative humidity, wood moisture at representative joists and sills, standing water or silt lines, vapor barrier coverage, insulation, visible fungal growth, duct condensation, drainage and grade, and obvious framing problems. You should leave with readings and a plain-language explanation, not a one-word “damp.”",
          "In a South Carolina sale, buyers and sellers also hear about the CL-100. The official SC CL-100 is a wood-destroying insect report issued by a licensed pest professional. It is not the same document as a moisture inspection. A damp crawl space, damaged sills, or conducive conditions often show up around that paperwork. Moisture notes help you and your agent understand what a repair would include. They do not replace the CL-100. North Carolina transactions use a WDIR in a similar supporting role.",
          "Sellers can inspect before listing. Buyers can inspect during the option or due-diligence window. Either way, the useful output is the same: what is wet, what is damaged, and what should happen first. See [real estate crawl space inspections](/services/real-estate-crawl-space-inspections) and [book a free moisture inspection](/contact) if a closing or a musty house is already on the calendar.",
        ],
      },
      {
        heading: "How to decide what your house needs first",
        body: [
          "Start with the symptom, then confirm it under the house. Standing water points to waterproofing. Musty odor and high humidity point to encapsulation and a dehumidifier. Fallen insulation points to moisture plus insulation removal. Bouncy floors point to a structural check after the wood is drying. A pending sale points to an inspection with notes you can share.",
          "Most wet Piedmont crawl spaces need more than one of those pieces. The inspection is how you avoid buying a dehumidifier for a drainage problem, or a liner for a joist that is already soft. Call (803) 735-6960 or request the free inspection. There is no obligation to hire after the visit.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is crawl space encapsulation?",
        answer:
          "Crawl space encapsulation seals the soil, foundation walls, and vents so ground moisture and humid outdoor air stay out of the house. A complete system usually includes a reinforced liner, closed vents, sealed rim joists, and a dehumidifier when humidity still runs high.",
      },
      {
        question: "How much does crawl space encapsulation cost in Fort Mill?",
        answer:
          "A vapor barrier alone often runs about $2,000 to $4,500. Full encapsulation with a dehumidifier commonly costs about $6,000 to $15,000. Drainage, mold cleaning, insulation removal, and joist repair can add to that range. The free inspection produces a written scope for the house.",
      },
      {
        question: "Is a 6-mil crawl space vapor barrier enough?",
        answer:
          "A 6-mil sheet is thin and easy to puncture. Most encapsulation work in this area uses a 12-mil or 20-mil reinforced liner, detailed at seams, piers, and walls. Thickness only helps if the liner is continuous and sealed.",
      },
      {
        question: "Do I need a crawl space dehumidifier after encapsulation?",
        answer:
          "Many Fort Mill, Rock Hill, and Charlotte homes do. The liner stops soil moisture. A crawl-space-rated dehumidifier with a real drain removes moisture that still enters through leaks, especially in summer. A portable household unit is not a substitute.",
      },
      {
        question: "What humidity should a crawl space stay under?",
        answer:
          "A common moisture-control target is relative humidity under 55%. Readings that sit well above that for long stretches support mold, wet insulation, and rising wood moisture. One dry day in a mild week does not prove the crawl space is under control.",
      },
      {
        question: "Should crawl space vents stay open in South Carolina?",
        answer:
          "In this humid climate, open vents often bring in more moisture than they remove during summer. A sealed crawl space with a liner and humidity control is usually more reliable than leaving vents open year-round.",
      },
      {
        question: "Does a moisture inspection replace an SC CL-100?",
        answer:
          "No. The official South Carolina CL-100 is a wood-destroying insect report issued by a licensed pest professional. A crawl space moisture inspection documents humidity, wood moisture, drainage, mold, and repair needs. The two reports answer different questions and often sit in the same transaction file.",
      },
      {
        question: "When should sagging floors be repaired?",
        answer:
          "Repair sagging or bouncy floors after the moisture source is identified. Joists, sills, and subfloors that stayed wet can lose strength. Drying the crawl space first keeps new structural work from sitting in the same damp conditions.",
      },
    ],
    relatedLinks: [
      { href: "/services/crawl-space-encapsulation", label: "Crawl space encapsulation" },
      { href: "/crawl-space-encapsulation-cost", label: "Encapsulation cost guide" },
      { href: "/services/vapor-barrier-installation", label: "Vapor barrier installation" },
      { href: "/services/crawl-space-dehumidifiers", label: "Crawl space dehumidifiers" },
      { href: "/services/crawl-space-waterproofing", label: "Crawl space waterproofing" },
      { href: "/services/crawl-space-mold-remediation", label: "Crawl space mold remediation" },
      { href: "/services/crawl-space-insulation", label: "Crawl space insulation" },
      { href: "/services/structural-joist-repair", label: "Structural joist repair" },
      { href: "/services/real-estate-crawl-space-inspections", label: "Real estate crawl space inspections" },
      { href: "/locations/fort-mill-sc", label: "Fort Mill crawl space help" },
      { href: "/locations/rock-hill-sc", label: "Rock Hill crawl space help" },
      { href: "/locations/charlotte-nc", label: "Charlotte crawl space help" },
      { href: "/contact", label: "Free moisture inspection" },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function postPath(slug: string): string {
  return `/blog/${slug}`;
}

function collectText(post: BlogPost): string {
  return [
    post.quickAnswer,
    ...post.intro,
    ...post.sections.flatMap((section) => [section.heading, ...section.body, ...(section.bullets ?? [])]),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
}

export function readingTimeMinutes(post: BlogPost): number {
  const words = collectText(post)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatBlogDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
