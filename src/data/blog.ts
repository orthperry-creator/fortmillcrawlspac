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
  {
    slug: "sc-cl-100-nc-wdir-crawl-space-moisture-home-sales",
    title:
      "Crawl Space Moisture & Wood Damage in Home Sales: SC CL-100 and NC Wood Destroying Insect Report (WDIR) Guide for Fort Mill, Tega Cay, Indian Land, Rock Hill, Lake Wylie & South Charlotte",
    description:
      "What the SC CL-100 and NC WDIR report about crawl space moisture and wood damage, why Piedmont clay and humidity cause findings, and what buyers and sellers can do before closing.",
    h1: "Crawl space moisture and wood damage in Carolina home sales: SC CL-100 and NC WDIR guide",
    published: "2026-12-29",
    updated: "2026-12-29",
    tags: [
      "CL-100",
      "WDIR",
      "Home sales",
      "Moisture",
      "Fort Mill",
      "Charlotte",
    ],
    keywords: [
      "SC CL-100",
      "NC WDIR",
      "wood destroying insect report",
      "crawl space moisture home sale",
      "CL-100 wood moisture 20 percent",
      "WDIR conducive conditions",
      "Fort Mill CL-100 crawl space",
      "Charlotte WDIR crawl space",
      "Tega Cay CL-100",
      "South Charlotte WDIR",
    ],
    quickAnswer:
      "South Carolina sales use the official CL-100 wood infestation report from a licensed pest professional. It records wood-destroying insects, decay fungi below the first main floor, and excessive moisture, including wood at 20% moisture or higher or standing water. North Carolina sales use the WDIR 100, which reports wood-destroying insects and conditions conducive to termites, including crawl space wood at 20% moisture or higher. A separate moisture inspection shows what is wet, what is damaged, and which repair belongs in a Fort Mill, Tega Cay, Indian Land, Rock Hill, Lake Wylie, or South Charlotte closing.",
    intro: [
      "A Carolina closing often turns on two notes that sound similar and answer different questions. The home inspection may say the crawl space is damp. The pest report may mark excessive moisture, wood-destroying fungi, or conditions conducive to termites. Buyers, sellers, and agents then have to decide what those notes mean for wood, money, and the calendar.",
      "This guide explains the South Carolina CL-100, the North Carolina Wood-Destroying Insect Report, the moisture and wood findings those forms record, why red clay and humid summers produce them, what each side can do before closing, and planning cost ranges for common fixes. The ranges match this site’s published figures and vary by home.",
    ],
    sections: [
      {
        heading: "Which report your sale uses: SC CL-100 or NC WDIR",
        body: [
          "The state line decides the form. Fort Mill, Tega Cay, Indian Land, Rock Hill, and Lake Wylie sales use South Carolina paperwork. Charlotte and South Charlotte sales use North Carolina paperwork. Crawl spaces can look the same on both sides of the line. The official pest report does not.",
          "South Carolina’s official wood infestation report is commonly called the CL-100. [S.C. Code of Regulations 27-1085](https://www.law.cornell.edu/regulations/south-carolina/R-27-1085) requires that a wood infestation report issued for a sale or mortgage come from a Category 7A licensee covered by a pest control business license, on the most current official form. Clemson’s [Department of Pesticide Regulation](https://www.clemson.edu/public/regulatory/pesticide-regulation/) licenses that work. Chapter 27 is also published by the [South Carolina Legislature](https://www.scstatehouse.gov/coderegs/Chapter%2027.pdf).",
          "North Carolina uses Form No. WDIR 100. The [NCDA&CS homebuyer guide](https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/structural/consumer-information/homeowners-guide-wood-destroying-insect-report) says only a Structural Pest Control Division licensee, or someone working for a licensee, may issue it, and that it is the only legal form for this purpose. The [Structural Pest Control Section](https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/structural) administers those rules. An [example WDIR-100](https://www.ncagr.gov/divisions/structural-pests-and-pesticides/wdir-100-example-form) is posted by the Department. NCPMA’s [WDIR accreditation](https://www.ncpestmanagement.org/aws/NCPMA/pt/sp/wdir) is a training credential beside the state license.",
          "Fort Mill Crawl Space does not issue a CL-100 or a WDIR. A crawl space moisture inspection documents humidity, wood moisture, drainage, mold staining, and repair needs so you can respond to the official report. Local notes for [Fort Mill](/locations/fort-mill-sc), [Tega Cay](/locations/tega-cay-sc), [Indian Land](/locations/indian-land-sc), [Rock Hill](/locations/rock-hill-sc), [Lake Wylie](/locations/lake-wylie-sc), [Charlotte](/locations/charlotte-nc), and [South Charlotte](/locations/south-charlotte-nc) cover the housing and water conditions behind those findings.",
        ],
        bullets: [
          "South Carolina sales: official wood infestation report, commonly called the CL-100",
          "North Carolina sales: official WDIR 100 wood-destroying insect information report",
          "Licensed pest professionals issue both official reports",
          "A moisture inspection records humidity, wood, drainage, and repair scope",
        ],
      },
      {
        heading: "What a South Carolina CL-100 records about moisture and wood",
        body: [
          "Regulation 27-1085 sets a minimum inspection of accessible interior and exterior areas, including crawl spaces, attics, and utility areas. The inspector sounds and probes visible damage, takes representative wood moisture readings around the crawl space perimeter and center, and reports visible wood-destroying insects and insect damage. Below the first main living-area floor, the inspector also reports wood-destroying fungi and decay, whether active or not.",
          "Excessive moisture conditions exist any time wood moisture-content readings reach or exceed 20%, or standing water is present in the crawl space or around the foundation. Wood-decay fungi become active, and decay damage occurs, at 28% wood moisture and above. The report must disclose the substructure moisture readings, plus decay, active decay fungi, or excessive moisture below the first main floor. Damage is reported whether or not it needs repair.",
          "The CL-100 is not a warranty against future infestation, and it does not obligate the issuing company to correct reported damage. It is also not a report on health-related fungi. Musty odor and surface mold can still matter in a sale. They sit outside the CL-100’s assigned job. [EPA mold guidance](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home) states that moisture control is the key to mold control, and that water-damaged areas should be dried within 24 to 48 hours.",
          "The regulation also describes how excessive wood moisture is normally corrected: a polyethylene vapor barrier over the crawl space soil, or additional foundation vents. Poor drainage and a constant influx of water may require a sump pump and drain system. Fungicidal sprays for wood-destroying fungi may not be applied until the excessive moisture has been physically corrected. In this humid climate, adding vents is often a weaker drying plan. The official sequence is still clear: stop the water and the wet wood first, then treat fungi.",
        ],
      },
      {
        heading: "What a North Carolina WDIR records, and what it leaves out",
        body: [
          "The North Carolina WDIR is an insect report with a moisture-related duty. The NCDA&CS guide says the inspector must report visible wood-destroying insects and conditions conducive to subterranean termites. At a minimum, wood in direct soil contact, cellulose debris under a structure, and excessively wet wood — 20% moisture or greater — must be reported as conducive conditions. Wood-decay fungi may also be listed. Low wood-to-soil clearance, excessive crawl space moisture, construction flaws, or improper grading can also be conducive.",
          "The WDIR reports visible presence or absence at the time of inspection. The inspector is not required to report the presence or extent of damage, although if insects are in the wooden members, some damage must be assumed. The WDIR will not reveal wood-decay fungi or wildlife. Structural, electrical, plumbing, and roof issues sit outside the form, except where a leak creates a conducive condition. The [WDIR-100 enforcement policy](https://www.ncagr.gov/divisions/structural-pests-and-pesticides/wdir-100-enforcement-policy/open) requires sale reports to use the WDIR 100 and requires excessively wet crawl space wood, measured with a moisture meter, to be reported.",
          "That difference matters on the Charlotte side of the state line. A South Charlotte or Ballantyne buyer can receive a WDIR that flags 20% wood moisture and still need a separate look at decay, sill plates, joists, and the subfloor. Ask where the reading was taken, whether the wood is sound, and what is keeping it wet.",
        ],
      },
      {
        heading: "How the two reports treat moisture, fungi, and damage",
        body: [
          "Both states use 20% wood moisture as a reporting line. After that, the forms diverge. South Carolina’s CL-100 requires moisture readings, excessive-moisture disclosure, and decay-fungi findings below the first main floor. North Carolina’s WDIR requires excessively wet wood to be reported as a conducive condition for subterranean termites, and it does not require a wood-rot report. Asking only whether the termite letter was clear can miss the moisture note that drives the repair conversation.",
          "A moisture inspection measures relative humidity, wood moisture at representative joists and sills, standing water or silt lines, vapor-barrier coverage, insulation, visible fungal growth, duct condensation, grade, and obvious framing problems. Those notes help you and your agent understand a repair. They sit beside the CL-100 or the WDIR, the general home inspection, and any structural evaluation.",
          "Read the inaccessible-area list on either form. Insulation, stored items, low clearance, and a sealed hatch can hide the wood the transaction depends on. If the crawl space could not be entered, treat the moisture question as open until someone can measure it.",
        ],
        bullets: [
          "20% wood moisture is a reporting threshold in both states",
          "SC CL-100: moisture readings, excessive moisture, and decay fungi below the first main floor",
          "NC WDIR: 20% wood moisture is a conducive condition; wood rot is not a required finding",
          "Ask for the moisture range, locations, and inaccessible areas",
        ],
      },
      {
        heading: "Why Piedmont red clay and humidity produce these findings",
        body: [
          "Fort Mill, Rock Hill, Tega Cay, Indian Land, Lake Wylie, and South Charlotte sit on Piedmont red clay that drains slowly. After a summer storm, water can sit at the foundation even when the yard looks ordinary a day later. Many houses were built with open foundation vents meant to dry the crawl space. In this climate, July air is often wetter than the crawl space. Warm humid air enters the vents, hits cooler joists, ducts, and masonry, and leaves condensation behind.",
          "That combination is why a CL-100 or WDIR can show elevated wood moisture even when nobody has seen a puddle. Soil vapor rises through bare dirt. Humid outdoor air wets the framing from above. Short downspouts and settled lots send roof water to the foundation. Lake Wylie lots can add a rising water table. Tega Cay adds lake humidity and shade. Older Rock Hill crawl spaces add low clearance and damp sills. Newer Indian Land and Fort Mill houses can still have a thin or incomplete ground cover.",
          "The [U.S. Department of Energy Building America Solution Center](https://basc.pnnl.gov/), maintained with work from [Pacific Northwest National Laboratory](https://www.pnnl.gov/), recommends a continuous polyethylene ground cover and notes that crawl space moisture can promote mold and rot along floor joists and rim joists. Its [unvented crawl space guide](https://basc.pnnl.gov/resource-guides/unvented-insulated-crawlspaces) explains that closed crawl spaces reduce condensation from humid vent air. Its [water-management guide](https://basc.pnnl.gov/resource-guides/water-management-existing-crawlspace-floor) says bulk water and drainage should be addressed before a vented crawl space is closed. Confirm current forms with the issuing agency before you rely on a report in a live transaction.",
        ],
      },
      {
        heading: "What buyers and sellers can do before closing",
        body: [
          "Sellers have the longer runway. Before listing, open the hatch, look for standing water, fallen insulation, a torn liner, and stained sills, and book a moisture inspection if the first floor smells musty or a previous report mentioned damp wood. Repairing a known moisture problem before photos and showings is usually cleaner than negotiating it later. Keep invoices, photos, and any later pest report together.",
          "Buyers should order the official pest report early, read the moisture and inaccessible-area notes, and use the inspection period to get a repair scope if wood moisture, decay, standing water, or conducive conditions are marked. Ask whether the 20% reading was one joist or a range, whether the wood is still solid, and whether water is entering from grade, groundwater, plumbing, or humid air.",
          "Agents can keep the two reports in separate lanes. The licensed pest professional owns the CL-100 or WDIR. A moisture inspection owns humidity, wood condition, and the written scope. Deadlines are tight. Call with the inspection date and the property address. See [real estate crawl space inspections](/services/real-estate-crawl-space-inspections) for what those moisture notes include. The broader [encapsulation homeowner guide](/blog/crawl-space-encapsulation-homeowner-guide) covers how a sealed crawl space works after the transaction questions are answered.",
        ],
        bullets: [
          "Sellers: inspect and repair known moisture issues before listing when the calendar allows",
          "Buyers: read moisture, decay, conducive-condition, and inaccessible-area notes",
          "Keep the official pest report separate from the moisture and repair scope",
          "A dry April visit does not show how the crawl space will read in August",
        ],
      },
      {
        heading: "Planning cost ranges for common fixes after a moisture finding",
        body: [
          "Once the official report and a moisture inspection agree on the cause, the repair conversation becomes practical. The figures below are planning estimates for typical single-family crawl spaces in this metro. They vary by home. Square footage, crawl height, pier count, standing water, access, and wood damage all move the number.",
          "A crawl space vapor barrier commonly runs about $2,000 to $4,500. Full encapsulation with a dehumidifier commonly runs about $6,000 to $15,000. A dehumidifier is usually part of that sealed-system range; this site does not publish a separate dehumidifier-only price. Drainage, sump pumps, mold cleaning, wet-insulation removal, and wood repair are quoted after inspection. Use the [encapsulation cost guide](/crawl-space-encapsulation-cost) for the published table and estimator, then get a written scope from a free moisture inspection.",
          "Match the repair to the finding. Standing water points to [crawl space drainage](/services/crawl-space-drainage) or [waterproofing](/services/crawl-space-waterproofing) before any liner. Bare soil and vapor point to [vapor barrier installation](/services/vapor-barrier-installation). High humidity after the soil is covered points to [encapsulation](/services/crawl-space-encapsulation) and a [crawl space dehumidifier](/services/crawl-space-dehumidifiers). Soft sills, joists, or a bouncy floor point to [structural joist repair](/services/structural-joist-repair) after the wood is drying. Visible growth belongs with [mold remediation](/services/crawl-space-mold-remediation) after the moisture source is identified.",
        ],
      },
      {
        heading: "How to use the reports without stalling the closing",
        body: [
          "Start with the official form, then fill the gaps it is designed to leave. If the CL-100 marks excessive moisture or decay, or the WDIR marks 20% wood moisture or another conducive condition, get the locations and a moisture inspection before anyone argues about a credit. If the crawl space was inaccessible, schedule access. If water is standing, drain and dry the space before a liner. If wood is soft, check structure after the moisture source is identified.",
          "The useful closing file is short: the official pest report, moisture and wood readings, photos, and a written repair scope if work is needed. Call (803) 735-6960 or request the free inspection.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is an SC CL-100?",
        answer:
          "The CL-100 is the common name for South Carolina’s official wood infestation report. A Category 7A licensed pest professional inspects accessible areas, including the crawl space, and reports wood-destroying insects, decay fungi below the first main floor, wood moisture readings, and excessive moisture. It is used for a sale or mortgage and records findings on the inspection date.",
      },
      {
        question: "What is an NC WDIR?",
        answer:
          "The North Carolina WDIR is Form WDIR 100, the official wood-destroying insect information report. A licensed pest professional reports visible wood-destroying insects and conditions conducive to subterranean termites, including crawl space wood at 20% moisture or higher. Wood rot is not a required finding, and the form is not a structural damage report.",
      },
      {
        question: "Does 20% wood moisture mean the joists must be replaced before closing?",
        answer:
          "A 20% reading is a moisture finding. In South Carolina, 20% or higher is excessive moisture, and decay fungi become active at 28% and above. In North Carolina, 20% or higher is a conducive condition for subterranean termites. Ask where the reading was taken, what is keeping the wood wet, and whether decay or lost strength was found. Replacement depends on wood condition.",
      },
      {
        question: "Does a crawl space moisture inspection replace a CL-100 or WDIR?",
        answer:
          "Official SC CL-100 and NC WDIR reports are issued by licensed pest professionals. A moisture inspection documents humidity, wood moisture, drainage, mold staining, and repair needs. The two records answer different questions and often sit in the same transaction file.",
      },
      {
        question: "Why do Fort Mill and South Charlotte crawl spaces get moisture findings so often?",
        answer:
          "Both sides of the state line share humid summers and red clay that drains slowly. Open foundation vents often bring wet outdoor air into the crawl space, and storm water can sit at the foundation. Those conditions raise wood moisture even when the living space looks dry.",
      },
      {
        question: "How much do common crawl space fixes cost after a moisture finding?",
        answer:
          "Planning estimates on this site are about $2,000 to $4,500 for a vapor barrier and about $6,000 to $15,000 for full encapsulation with a dehumidifier. Drainage, mold cleaning, and wood repair are quoted after inspection because they vary by home. These figures are planning ranges that vary by house.",
      },
    ],
    relatedLinks: [
      { href: "/services/real-estate-crawl-space-inspections", label: "Real estate crawl space inspections" },
      { href: "/services/crawl-space-encapsulation", label: "Crawl space encapsulation" },
      { href: "/crawl-space-encapsulation-cost", label: "Encapsulation cost guide" },
      { href: "/services/vapor-barrier-installation", label: "Vapor barrier installation" },
      { href: "/services/crawl-space-dehumidifiers", label: "Crawl space dehumidifiers" },
      { href: "/services/crawl-space-waterproofing", label: "Crawl space waterproofing" },
      { href: "/services/crawl-space-drainage", label: "Crawl space drainage" },
      { href: "/services/crawl-space-mold-remediation", label: "Crawl space mold remediation" },
      { href: "/services/structural-joist-repair", label: "Structural joist repair" },
      { href: "/locations/fort-mill-sc", label: "Fort Mill crawl space help" },
      { href: "/locations/tega-cay-sc", label: "Tega Cay crawl space help" },
      { href: "/locations/indian-land-sc", label: "Indian Land crawl space help" },
      { href: "/locations/rock-hill-sc", label: "Rock Hill crawl space help" },
      { href: "/locations/lake-wylie-sc", label: "Lake Wylie crawl space help" },
      { href: "/locations/charlotte-nc", label: "Charlotte crawl space help" },
      { href: "/locations/south-charlotte-nc", label: "South Charlotte crawl space help" },
      { href: "/blog/crawl-space-encapsulation-homeowner-guide", label: "Crawl space encapsulation homeowner guide" },
      { href: "/contact", label: "Free moisture inspection" },
    ],
  },
  {
    slug: "winter-crawl-space-vents-frozen-pipes-fort-mill-charlotte",
    title:
      "Winter Crawl Space Care in Fort Mill, Rock Hill & South Charlotte: Vents, Frozen Pipes, Insulation and Winter Humidity",
    description:
      "Should you close crawl space vents in winter in Fort Mill, Rock Hill, and South Charlotte? A January guide to frozen pipes, pipe insulation, heat cable, fallen fiberglass, winter moisture, and what to check after a freeze.",
    h1: "Winter crawl space care for Fort Mill, Rock Hill, and South Charlotte homes",
    published: "2027-01-01",
    updated: "2027-01-01",
    tags: [
      "Winter",
      "Frozen pipes",
      "Vents",
      "Insulation",
      "Fort Mill",
      "Charlotte",
    ],
    keywords: [
      "close crawl space vents in winter",
      "crawl space frozen pipes",
      "winter crawl space moisture Fort Mill",
      "crawl space insulation Rock Hill",
      "crawl space heat tape Charlotte",
      "pipe insulation Charlotte",
      "crawl space vents Piedmont",
    ],
    quickAnswer:
      "In Fort Mill, Rock Hill, Tega Cay, Indian Land, Lake Wylie, and South Charlotte, closing crawl space vents for a January freeze can protect pipes for a night. It is not a moisture repair. York, Lancaster, and Mecklenburg counties are IECC Climate Zone 3A, mixed-humid. Winter rain, red clay, and soil vapor keep crawl spaces wet after the cold snap. Sleeve exposed pipes or use listed heat cable, keep house heat on, and do not treat cardboard over vents as encapsulation. If insulation is down, wood is wet, or a pipe froze, book a free moisture inspection. Full encapsulation with a dehumidifier commonly costs about $6,000 to $15,000 as a planning range that varies by home.",
    intro: [
      "January in the Carolina Piedmont is mild most weeks and hard for a few nights. Homeowners in Fort Mill, Tega Cay, Indian Land, Rock Hill, Lake Wylie, and South Charlotte ask whether crawl space vents should be closed, whether pipes will freeze, and why insulation is on the dirt when the first floor feels cold. A vented crawl space is open to outdoor air, so a cold snap and a wet week both show up under the house.",
      "This guide covers vents in this climate, frozen-pipe risk, pipe insulation and vent covers versus encapsulation, fallen subfloor insulation, winter moisture, dryer vents and space heaters, what to check after a freeze, and when to call a pro. Dollar figures are planning estimates. They vary by home and require an on-site inspection. Encapsulation and vapor-barrier ranges match this site’s published figures.",
    ],
    sections: [
      {
        heading: "Should you close crawl space vents in winter in the Piedmont?",
        body: [
          "Closing vents for a freeze night can reduce cold air on exposed pipes. Leaving vents as the year-round drying plan is a poor fit for Climate Zone 3A. York and Lancaster counties in South Carolina, and Mecklenburg County in North Carolina, are IECC zone 3A. The [2021 IECC climate-zone table](https://codes.iccsafe.org/content/IECC2021P3/chapter-3-re-general-requirements) lists those counties as 3A. The DOE Building America county guide from [Pacific Northwest National Laboratory](https://www.pnnl.gov/) lists them as mixed-humid. See the [OSTI record](https://www.osti.gov/biblio/1893981) and [PDF tables](https://www.osti.gov/servlets/purl/1893981/). DOE’s [climate-zone definitions](https://www.energy.gov/cmei/buildings/climate-zones) describe mixed-humid as more than 20 inches of annual precipitation and winter months that average below 45°F.",
          "[NWS climate records for Charlotte](https://www.weather.gov/gsp/cltcli) show January nights near freezing, with occasional harder cold. The [1991–2020 January normals](https://www.weather.gov/media/gsp/Climate/CLT/CLTJANNORM.pdf) put the average high near 52°F and the average low near 32°F. Pipes can freeze on the colder nights. Clay and rain keep feeding moisture on the milder days.",
          "The DOE [insulation renovation guide](https://www.energy.gov/sites/prod/files/2013/11/f5/insulation_guide.pdf) says that in humid zones, outside flood-prone areas, Building America scientists recommend closing crawl space vents before adding insulation, because vent air can deposit moisture that leads to mold and wood rot. The [Building America unvented crawl space guide](https://basc.pnnl.gov/resource-guides/unvented-insulated-crawlspaces) notes that humid vent air can condense on cooler joists. DOE’s [innovation summary](https://www.energy.gov/cmei/buildings/articles/unvented-conditioned-crawlspaces-building-america-top-innovation) records that outdoor air in humid climates is often wetter than crawl space air.",
          "Foam or insulated covers can be part of a closed crawl space. Cardboard is a temporary freeze tactic. It does not cover the soil or control humidity. [IRC R408.3](https://codes.iccsafe.org/s/IRC2021P2/part-iii-building-planning-and-construction/IRC2021P2-Pt03-Ch04-SecR408.3) allows an unvented crawl space when exposed earth has a continuous Class I vapor retarder, joints are overlapped and sealed or taped, and the edges extend up the stem wall. The same section requires a drying method such as exhaust, conditioned air, a permitted existing plenum, or dehumidification. Local codes control the job. A [public excerpt of R408.3](https://up.codes/s/unvented-crawl-space) helps with reading; confirm the edition your jurisdiction enforces.",
        ],
        bullets: [
          "Zone 3A mixed-humid: winter cold and year-round moisture both matter",
          "Temporary vent covers can slow freeze air; they are not encapsulation",
          "An unvented crawl space needs a continuous ground cover and a drying method",
          "Drain bulk water before vents are sealed for good",
        ],
      },
      {
        heading: "Crawl space frozen pipes: why Piedmont houses still freeze",
        body: [
          "Crawl space frozen pipes are an occasional hard-freeze problem here. A house in Rock Hill or South Charlotte can go weeks without a scare, then lose a supply line on a night in the teens if the crawl space is open or the heat was set back hard. Water expands as it freezes and can split pipe. The [American Red Cross frozen-pipe guide](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm/frozen-pipes.html) lists crawl spaces among the unheated areas where supply pipes freeze most often.",
          "The Red Cross recommends insulating pipes in unheated areas, considering pipe sleeves or UL-listed heat tape or heat cable, keeping the thermostat steady on very cold nights, letting a cold faucet drip, and leaving heat at no lower than 55°F if you will be away. Drain outdoor hose bibs and leave the outside valve open so leftover water can expand. Those steps protect pipes. They do not dry the crawl space.",
          "Open vents, missing rim-joist sealing, and pipes near an outside wall see outdoor air first. A pipe buried in fallen wet fiberglass stays colder. Lake Wylie and Tega Cay add wind and shade. Older Rock Hill crawl spaces add low clearance. Newer Fort Mill and Indian Land houses can still have an unprotected run or a hose bib that was never winterized.",
          "If a faucet only trickles, keep it open and warm the frozen section with a heating pad, hair dryer, space heater kept away from flammables, or hot towels. Do not use an open flame. If you cannot reach the frozen section safely, call a licensed plumber. After one pipe freezes, check the others.",
        ],
      },
      {
        heading: "Pipe insulation, heat cable, and vent covers versus full encapsulation",
        body: [
          "Pipe insulation and vent covers are the usual January purchases. Full encapsulation is the year-round moisture system. They solve different problems.",
          "Foam pipe sleeves slow heat loss from a supply line. They do not warm the whole crawl space or stop soil vapor. Listed heat cable adds heat along a vulnerable pipe when insulation alone is not enough. Vent covers cut the draft that hits pipes near the foundation wall. The Building America unvented guide describes sealing rigid foam into vent openings after the floor and walls have a vapor retarder.",
          "Vent covers alone leave the dirt open. The [encapsulation service page](/services/crawl-space-encapsulation) describes the closed system: liner, sealed vents, sealed rim joists, and humidity control. The [vapor barrier installation page](/services/vapor-barrier-installation) covers the ground cover Building America says every crawl space should have. See the [capillary-break guide](https://basc.pnnl.gov/resource-guides/capillary-break-crawlspace-floors-polyethylene-lapped-walls-and-piers-or-secured).",
          "Use the smaller steps when the crawl space is otherwise dry and the only complaint is a cold pipe. Move to encapsulation when humidity stays high, insulation is wet, or a musty first floor returns. The [encapsulation homeowner guide](/blog/crawl-space-encapsulation-homeowner-guide) covers that sealed system.",
        ],
        bullets: [
          "Pipe sleeves and listed heat cable protect a line; they do not dry soil",
          "Vent covers reduce a draft; they are not a vapor barrier",
          "Encapsulation closes vents as part of a lined, humidity-controlled space",
          "Standing water still has to be drained before a liner goes down",
        ],
      },
      {
        heading: "Crawl space insulation in Rock Hill, Fort Mill, and Charlotte",
        body: [
          "Crawl space insulation in Rock Hill, Fort Mill, and Charlotte fails in winter when fiberglass batts sit in a damp, vented cavity. The batts absorb moisture, lose loft, and fall onto the soil. Cold floors in January often mean the insulation is no longer against the subfloor. Wet batts also hold water against the wood.",
          "DOE’s insulation guide explains the condensation path. Fiberglass between floor joists is cool on the underside. If those surfaces drop below the dew point, condensation forms. Damp batts insulate poorly, and damp joists can rot. In humid zones the guide recommends closing the crawl space and insulating the walls after moisture is under control. The Building America unvented guide notes that a closed, insulated crawl space can help protect pipes from cold.",
          "Putting fallen batts back up without asking why they fell usually repeats the failure. Wet, moldy, or crumbled batts should come out. On a sealed crawl space, insulation usually moves to the foundation walls and rim joists. The [crawl space insulation page](/services/crawl-space-insulation) covers that sequence.",
        ],
      },
      {
        heading: "Winter crawl space moisture in Fort Mill: rain, red clay, and the water table",
        body: [
          "Winter crawl space moisture in Fort Mill does not leave because the air feels drier upstairs. Red clay drains slowly. January rain still ponds at short downspouts. Soil vapor still rises through bare dirt. The [Building America ground-cover guide](https://basc.pnnl.gov/resource-guides/capillary-break-crawlspace-floors-polyethylene-lapped-walls-and-piers-or-secured) says a polyethylene ground cover belongs in vented and unvented crawl spaces. The [water-management guide](https://basc.pnnl.gov/resource-guides/water-management-existing-crawlspace-floor) says drainage comes before a vented crawl space is sealed, and notes sump pumps where a rising water table can wet the floor.",
          "Fort Mill homes often have open vents and downspouts that dump beside the foundation. Tega Cay adds lake humidity and slopes that send runoff toward the house. Indian Land sits on the same clay. Rock Hill adds older, lower crawl spaces. Lake Wylie lots can take groundwater after winter rain. South Charlotte shares the clay across the state line. See [Fort Mill](/locations/fort-mill-sc), [Tega Cay](/locations/tega-cay-sc), [Indian Land](/locations/indian-land-sc), [Rock Hill](/locations/rock-hill-sc), [Lake Wylie](/locations/lake-wylie-sc), and [South Charlotte](/locations/south-charlotte-nc).",
          "[EPA mold guidance](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home) states that moisture control is the key to mold control, that wet materials should be dried within 24 to 48 hours, and that indoor humidity should stay below 60 percent. EPA also says to cover cold water pipes with insulation to help prevent condensation.",
          "If winter rain leaves standing water, start with drainage. [Crawl space waterproofing](/services/crawl-space-waterproofing) covers bulk water, drains, and sump pumps. After the water is managed, a [crawl space dehumidifier](/services/crawl-space-dehumidifiers) belongs in a closed crawl space that still runs wet.",
        ],
      },
      {
        heading: "Space heaters, dryer vents, and other winter moisture sources",
        body: [
          "EPA’s mold guide says to vent clothes dryers and kerosene heaters outdoors where possible, because those appliances add water vapor. A dryer that dumps into the crawl space wets joists and insulation. Cold outdoor air does not cancel that moisture.",
          "The Red Cross allows a portable space heater, kept away from flammables, as one way to thaw a frozen pipe. An open-flame or unvented combustion heater in a crawl space is a fire and moisture risk. Do not leave a heater unattended around fallen fiberglass. Do not use a kerosene or propane heater to thaw pipes.",
          "A deep nighttime setback on a hard freeze leaves crawl space pipes closer to outdoor temperature. Holding a steady thermostat, and leaving heat at 55°F or higher when away, protects pipes. It does not replace insulating exposed lines.",
        ],
      },
      {
        heading: "What to check after a freeze",
        body: [
          "After a hard freeze, run each faucet and check hose bibs. Look for new ceiling stains or wet carpet near exterior walls. If you can enter the crawl space safely, look for split pipe, ice, wet soil, and soaked insulation. A pipe can split as it thaws.",
          "Then look past the pipe. Check vent covers, fallen batts, a torn ground cover, standing water, and condensation on ducts. If wood looks stained or the first floor smells musty, book a moisture inspection.",
          "If a pipe burst, shut off the water if you can do so safely. EPA’s 24-to-48-hour drying window still applies. Do not close the crawl space over standing water from a burst line.",
        ],
        bullets: [
          "Test faucets, hose bibs, and the laundry after a freeze",
          "Watch for leaks as frozen pipes thaw",
          "Look for wet insulation, torn liner, and standing water",
          "Dry wet materials promptly; do not seal over a leak",
        ],
      },
      {
        heading: "Planning cost ranges for winter crawl space work",
        body: [
          "These figures are planning estimates. They vary by home, access, and pipe length, and they are not a bid. An on-site inspection is required for a written price. Encapsulation and vapor-barrier ranges match the [encapsulation cost guide](/crawl-space-encapsulation-cost).",
          "DIY foam pipe insulation is often about $20 to $150 in materials for accessible exposed runs. Retail insulated vent covers often run about $15 to $50 per vent. Professional pipe insulation often plans around $200 to $800. Listed heat cable often plans around $300 to $1,200. This site does not publish a separate price for those items.",
          "Removing wet or fallen insulation is a published estimator add-on of about $600 to $2,200. Replacing subfloor insulation is quoted after inspection. A vapor barrier commonly runs about $2,000 to $4,500. Full encapsulation with a dehumidifier commonly runs about $6,000 to $15,000. Drainage and wood repair are quoted after inspection.",
        ],
      },
      {
        heading: "When to call a pro",
        body: [
          "Call a plumber for a frozen or burst pipe you cannot thaw safely. Book a moisture inspection when insulation is down, wood looks wet, vents were closed without a liner, or a freeze leak soaked the space. Do not seal vents over standing water.",
          "A winter inspection measures humidity and wood moisture and says whether the problem is freeze risk, bulk water, soil vapor, or failed insulation. If a sale is underway, the [CL-100 and WDIR home-sale guide](/blog/sc-cl-100-nc-wdir-crawl-space-moisture-home-sales) covers that paperwork.",
          "Call (803) 735-6960 or request the free inspection. There is no obligation to hire after the visit.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I close crawl space vents in winter in Fort Mill or Charlotte?",
        answer:
          "Closing vents for a hard freeze can reduce cold air on exposed pipes. Leaving vents as the year-round drying plan is a poor fit for Climate Zone 3A. A lasting closed crawl space needs a continuous ground cover, sealed vents, and a drying method after drainage is under control. Cardboard over vents is not encapsulation.",
      },
      {
        question: "Can crawl space pipes freeze in Rock Hill or South Charlotte?",
        answer:
          "Yes. Piedmont winters are often mild, and hard freezes still happen. Open vents, pipes near the foundation wall, and missing insulation raise the risk. Insulate exposed supply lines, consider listed heat cable on vulnerable runs, keep house heat on, and drain outdoor hose bibs before a cold snap.",
      },
      {
        question: "Is pipe insulation or heat tape enough, or do I need encapsulation?",
        answer:
          "Pipe sleeves and listed heat cable protect a line from freezing. They do not cover soil, stop winter rain at the foundation, or control humidity. Encapsulation is the moisture system when the crawl space stays wet, insulation fails, or the first floor smells musty. An inspection decides which scope matches the house.",
      },
      {
        question: "Why is crawl space insulation falling down in winter?",
        answer:
          "Fiberglass batts in a damp, vented crawl space absorb moisture, lose loft, and drop onto the soil. Cold floors in January are often a sign the batts are no longer against the subfloor. Wet or moldy insulation should come out. New insulation belongs after the crawl space can stay dry.",
      },
      {
        question: "Does winter crawl space moisture go away when summer humidity ends?",
        answer:
          "No. Rain, red clay, soil vapor, and a high water table still wet crawl spaces in winter. Short downspouts and negative grade send water to the foundation. A dry-looking January week does not prove the wood is dry. Humidity and wood-moisture readings tell the clearer story.",
      },
      {
        question: "How much does winter crawl space work cost?",
        answer:
          "Planning estimates vary by home and require an on-site inspection. DIY pipe sleeves are often about $20 to $150 in materials. Professional pipe insulation often plans around $200 to $800, and listed heat cable around $300 to $1,200. A vapor barrier commonly runs about $2,000 to $4,500. Full encapsulation with a dehumidifier commonly runs about $6,000 to $15,000. Drainage and wood repair are quoted after inspection.",
      },
    ],
    relatedLinks: [
      { href: "/services/crawl-space-insulation", label: "Crawl space insulation" },
      { href: "/services/crawl-space-encapsulation", label: "Crawl space encapsulation" },
      { href: "/services/crawl-space-dehumidifiers", label: "Crawl space dehumidifiers" },
      { href: "/services/vapor-barrier-installation", label: "Vapor barrier installation" },
      { href: "/services/crawl-space-waterproofing", label: "Crawl space waterproofing" },
      { href: "/crawl-space-encapsulation-cost", label: "Encapsulation cost guide" },
      { href: "/locations/fort-mill-sc", label: "Fort Mill crawl space help" },
      { href: "/locations/rock-hill-sc", label: "Rock Hill crawl space help" },
      { href: "/locations/indian-land-sc", label: "Indian Land crawl space help" },
      { href: "/locations/tega-cay-sc", label: "Tega Cay crawl space help" },
      { href: "/locations/lake-wylie-sc", label: "Lake Wylie crawl space help" },
      { href: "/locations/south-charlotte-nc", label: "South Charlotte crawl space help" },
      { href: "/blog/crawl-space-encapsulation-homeowner-guide", label: "Crawl space encapsulation homeowner guide" },
      { href: "/blog/sc-cl-100-nc-wdir-crawl-space-moisture-home-sales", label: "SC CL-100 and NC WDIR home-sale guide" },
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
