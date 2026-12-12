// Service-area data. Split out of site.ts purely for file size — site.ts
// re-exports `areas` so it stays the single import point for site content.
//
// Every entry must carry genuinely distinct copy. These pages exist to rank for
// "<service> in <locality>" searches, and Google demotes sets of location pages
// that differ only by the place name (its "doorway pages" guidance). Landmarks,
// propertyMix, intro and faqs are what keep each page substantive — do not
// template them.
//
// Only state what is true of the locality. Leave a landmark or PIN code out
// rather than guess it (Pashan ships without one until it is confirmed). No
// drive times, distances, project counts or client names. Only Kondhwa — the
// shop's own locality — may say the business is based there.

export type AreaRegion = "South & Central Pune" | "East Pune" | "West Pune";

export type Area = {
  slug: string;
  name: string;
  /** Used in <title> where the full name would push it past ~60 chars. */
  shortName?: string;
  region: AreaRegion;
  /** Short line used on cards, the home page and meta descriptions. */
  blurb: string;
  /** 2–3 sentences of area-specific body copy. Unique per area. */
  intro: string;
  /** What the building stock looks like here — drives film recommendations. */
  propertyMix: string;
  /** Real, recognisable local landmarks. Used in copy and for local relevance. */
  landmarks: string[];
  /** May be empty where the PIN code is not yet confirmed. */
  postalCodes: string[];
  /** Service slugs most in demand here, most relevant first. */
  topServices: string[];
  /** Slugs of neighbouring areas, for internal linking. */
  nearby: string[];
  /** Area-specific Q&A — feeds FAQPage schema. Must be unique per area. */
  faqs: { q: string; a: string }[];
  /**
   * Other names this page also targets — an official spelling, or the roads
   * and annexes a locality is searched by — so one strong page covers them
   * instead of several thin ones. Each becomes a Place in the page's schema.
   */
  covers?: string[];
  /** City hub page — aggregates the localities beneath it. */
  isHub?: boolean;
};

export const areas: Area[] = [
  // ── Hub ─────────────────────────────────────────────────────────────────
  {
    slug: "pune",
    name: "Pune",
    region: "South & Central Pune",
    isHub: true,
    blurb: "Window film, glass stickers and blinds across Pune, from Kharadi to Wakad.",
    intro:
      "We're based in Kondhwa and fit window film, glass stickers and blinds across Pune: the IT floors and new towers around Kharadi and Viman Nagar, the bungalows and lanes of Koregaon Park, the offices and colleges of Shivaji Nagar, and the high-rise societies that run west through Baner, Balewadi and Wakad. The site visit and written quote are free anywhere on the list.",
    propertyMix:
      "Pune's buildings range from old wadas and bungalows in the centre, through the housing societies of the 1980s and 90s, to the glass-heavy towers and IT campuses of the newer suburbs — which is why film is chosen per building, not per city.",
    landmarks: [
      "Shaniwar Wada",
      "Pune Railway Station",
      "Pune International Airport",
      "Mula and Mutha rivers",
    ],
    postalCodes: ["411001", "411014", "411045", "411048", "411057"],
    topServices: [
      "sun-control-film",
      "frosted-glass-film",
      "residential-window-film",
      "window-blinds",
    ],
    nearby: ["kondhwa", "nibm", "hadapsar", "kharadi", "viman-nagar", "baner", "wakad"],
    faqs: [
      {
        q: "Which parts of Pune do you cover?",
        a: "The localities on our areas page: Kondhwa, NIBM, Market Yard, Gangadham, Shivaji Nagar and Nanded City in the south and centre; Kharadi, Viman Nagar, Kalyani Nagar, Koregaon Park and Hadapsar in the east; and Baner, Balewadi, Pashan, Aundh and Wakad in the west. If your area is not listed, call and ask.",
      },
      {
        q: "Do you charge for a site visit in Pune?",
        a: "No. Measurement and advice are free anywhere we cover, and you get a written, itemised quote before committing to anything. There is no obligation to go ahead.",
      },
    ],
  },

  // ── South & Central Pune ────────────────────────────────────────────────
  {
    slug: "kondhwa",
    name: "Kondhwa",
    region: "South & Central Pune",
    blurb: "Our home base — free site visits across Kondhwa Budruk and Kondhwa Khurd.",
    intro:
      "Our shop is in Sant Dnyaneshwar Nagar, so Kondhwa is the area we know best. It is a mixed one: busy shopfronts and clinics along Kondhwa Road, gated housing societies through Kondhwa Budruk, and newer towers on the stretch towards NIBM.",
    propertyMix:
      "Housing societies with sliding aluminium windows, ground-floor shops and clinics with plate-glass fronts along Kondhwa Road, and newer high-rise flats with wide balcony doors towards NIBM.",
    landmarks: ["Kondhwa Road", "Katraj–Kondhwa Road", "Kausar Baug", "Lullanagar Chowk"],
    postalCodes: ["411048"],
    topServices: [
      "sun-control-film",
      "residential-window-film",
      "printed-glass-film",
      "window-blinds",
    ],
    nearby: ["nibm", "gangadham", "market-yard", "hadapsar", "pune"],
    faqs: [
      {
        q: "Can I see film samples before booking a job in Kondhwa?",
        a: "Yes. Samples come to the site visit so you can hold them against your own glass, in your own light — the only fair way to judge a shade. The visit and the written quote are free.",
      },
      {
        q: "Which film suits a shopfront on Kondhwa Road?",
        a: "It depends on what the glass has to do. Printed vinyl, or a frosted band carrying your name and timings, turns the glass into signage; sun control film keeps a sunny shop cooler and stops stock in the window fading. Many shopfronts combine the two.",
      },
    ],
  },
  {
    slug: "nibm",
    name: "NIBM",
    region: "South & Central Pune",
    covers: ["NIBM Road", "NIBM Annexe"],
    blurb: "Gated societies on NIBM Road and in NIBM Annexe, including Raheja Vistas.",
    intro:
      "NIBM takes its name from the National Institute of Bank Management campus on the road, and the area around it has grown into a large residential belt — gated towers along NIBM Road and NIBM Annexe, with Mohammadwadi and Undri beyond. Upper-floor flats here often open onto wide balconies, which is where the heat and glare come in.",
    propertyMix:
      "Mostly newer gated high-rise societies, with full-height sliding doors to balconies and large living-room windows.",
    landmarks: [
      "National Institute of Bank Management campus",
      "NIBM Annexe",
      "Raheja Vistas",
      "Mohammadwadi",
    ],
    postalCodes: ["411048", "411060"],
    topServices: [
      "sun-control-film",
      "one-way-privacy-film",
      "window-blinds",
      "residential-window-film",
    ],
    nearby: ["kondhwa", "hadapsar", "gangadham", "pune"],
    faqs: [
      {
        q: "Do you work in Raheja Vistas in NIBM Annexe?",
        a: "Yes. Like most gated societies in NIBM Annexe, Raheja Vistas has its own rules for outside contractors. Tell us your building when you book, and access is arranged with the management office before the site visit.",
      },
      {
        q: "Will film change how my NIBM building looks from outside?",
        a: "If your society has rules about the outside appearance of the building, choose carefully: neutral and light sun control films change the look of the glass very little from outside, while mirror finishes are clearly visible. We show samples against your own glass at the site visit so you can judge.",
      },
    ],
  },
  {
    slug: "market-yard",
    name: "Market Yard",
    region: "South & Central Pune",
    blurb: "Traders' offices, shops and godowns around the Market Yard wholesale market.",
    intro:
      "Market Yard is built around Pune's main wholesale market for produce and groceries, so much of the glass here belongs to traders' offices, shops and the commercial buildings that serve them. What these buildings need is practical: privacy for a cabin, a front that shows the firm's name, and heat control for an office that takes the afternoon sun.",
    propertyMix:
      "Commercial buildings with traders' offices and cabins, shops along the market roads, warehouse offices, and housing societies on the Gultekdi and Bibwewadi side.",
    landmarks: ["Shri Chhatrapati Shivaji Market Yard", "Gultekdi", "Bibwewadi"],
    postalCodes: ["411037"],
    topServices: [
      "frosted-glass-film",
      "printed-glass-film",
      "sun-control-film",
      "safety-security-film",
    ],
    nearby: ["gangadham", "kondhwa", "shivaji-nagar"],
    faqs: [
      {
        q: "Can film make a trading office cabin in Market Yard private?",
        a: "Yes. A frosted band at seated eye level lets staff see out over the top while visitors cannot read screens or papers through the glass. Full frosting suits a cabin that needs complete privacy.",
      },
      {
        q: "Is safety film worth it for shop glass on a busy market road?",
        a: "Safety film holds glass together if it is hit or breaks, so it stays in the frame instead of falling as shards onto the pavement. On a road with constant loading and unloading, that matters for passers-by as much as for the shop.",
      },
    ],
  },
  {
    slug: "gangadham",
    name: "Gangadham",
    region: "South & Central Pune",
    blurb: "Housing societies and shops around Gangadham Chowk on Bibwewadi–Kondhwa Road.",
    intro:
      "Gangadham is a residential area around Gangadham Chowk on the Bibwewadi–Kondhwa Road, next to Market Yard. It is mostly flats in housing societies, with shops and clinics at street level along the main road, and buildings that sit close enough together for neighbours to see in.",
    propertyMix:
      "Mid-rise and high-rise housing societies with sliding windows and balconies, plus street-level shops and clinics along Bibwewadi–Kondhwa Road.",
    landmarks: ["Gangadham Chowk", "Bibwewadi–Kondhwa Road", "Market Yard"],
    postalCodes: ["411037"],
    topServices: [
      "residential-window-film",
      "window-blinds",
      "one-way-privacy-film",
      "mirror-glass-stickers",
    ],
    nearby: ["market-yard", "kondhwa", "nibm"],
    faqs: [
      {
        q: "My Gangadham flat faces the next building — film or blinds?",
        a: "If you want privacy all day without thinking about it, one-way or frosted film on the lower part of the window does it. If you want the view back in the evening, blinds give you that control. Many flats use film on bathroom and bedroom glass and blinds in the living room.",
      },
      {
        q: "Do you work with housing societies around Gangadham Chowk?",
        a: "Yes. For a single flat, access is arranged through the society office; for common areas such as lobby doors and stairwell windows, we quote the society directly.",
      },
    ],
  },
  {
    slug: "shivaji-nagar",
    name: "Shivaji Nagar",
    region: "South & Central Pune",
    covers: ["Shivajinagar"],
    blurb: "Offices, colleges and shops around FC Road, JM Road and Shivajinagar station.",
    intro:
      "Shivaji Nagar is central Pune's office and college district: Fergusson College Road and Jangli Maharaj Road with their shops and cafés, institutions such as the College of Engineering Pune, and office buildings near Shivajinagar station. That makes the glass here mostly commercial — cabins that need privacy, offices that want branding, and shopfronts that need to be noticed.",
    propertyMix:
      "Office buildings and commercial complexes, shops and cafés along FC Road and JM Road, institutional buildings, and older apartment buildings on the side streets.",
    landmarks: [
      "Fergusson College Road",
      "Jangli Maharaj Road",
      "College of Engineering Pune",
      "Shivajinagar railway station",
    ],
    postalCodes: ["411005"],
    topServices: [
      "office-glass-branding",
      "frosted-glass-film",
      "printed-glass-film",
      "safety-security-film",
    ],
    nearby: ["aundh", "pashan", "koregaon-park"],
    faqs: [
      {
        q: "Can you film an office in an older Shivaji Nagar commercial building?",
        a: "Yes. Glass in older buildings can vary from window to window, so each pane is checked before a film is recommended. Where the building allows it, fitting can happen outside office hours.",
      },
      {
        q: "Can film be used on college or classroom glass?",
        a: "Yes — frosted film on classroom and lab doors, and safety film on low glass in corridors, are both standard in institutions. The work is planned around timetables so rooms are not out of use during teaching.",
      },
    ],
  },
  {
    slug: "nanded-city",
    name: "Nanded City",
    region: "South & Central Pune",
    blurb: "Township flats and shops in Nanded City, off Sinhagad Road.",
    intro:
      "Nanded City is a large planned township off Sinhagad Road, with apartment towers and its own shops and services. Because the towers follow repeating plans, the same window sizes come up across many flats — useful when several neighbours want the same film.",
    propertyMix:
      "Township apartment towers built to repeating floor plans, with sliding windows and balcony doors, plus the township's shops and commercial units.",
    landmarks: ["Sinhagad Road", "Nanded City township", "Dhayari"],
    postalCodes: ["411041"],
    topServices: [
      "sun-control-film",
      "residential-window-film",
      "window-blinds",
      "printed-glass-film",
    ],
    nearby: ["market-yard", "gangadham", "pune"],
    faqs: [
      {
        q: "Can several flats in a Nanded City building book together?",
        a: "Yes. Flats built to the same plan usually share window sizes, so when neighbours book together the measuring and fitting can be planned in one go. Each flat still gets its own written quote.",
      },
      {
        q: "Can you fit film for shops inside the township?",
        a: "Yes — printed vinyl for names and timings, frosted film for clinic or office privacy, and sun control film for fronts that take direct sun. Township commercial units can have their own signage rules, so check those before settling on a design.",
      },
    ],
  },

  // ── East Pune ───────────────────────────────────────────────────────────
  {
    slug: "kharadi",
    name: "Kharadi",
    region: "East Pune",
    blurb: "EON IT Park, World Trade Center and the towers along Kharadi Bypass.",
    intro:
      "Kharadi grew up around its IT parks, and much of it is new glass: office floors in EON IT Park and World Trade Center Pune, and residential towers along Kharadi Bypass and off Nagar Road. Big glazed façades and wide balcony doors catch a lot of sun, so heat and glare are the usual complaints.",
    propertyMix:
      "Glass-façade office buildings and IT campuses, newer high-rise residential towers with full-height sliding doors, and ground-floor retail along the main roads.",
    landmarks: ["EON IT Park", "World Trade Center Pune", "Kharadi Bypass", "Nagar Road"],
    postalCodes: ["411014"],
    topServices: [
      "sun-control-film",
      "office-glass-branding",
      "commercial-glass-film",
      "one-way-privacy-film",
    ],
    nearby: ["viman-nagar", "kalyani-nagar", "hadapsar"],
    faqs: [
      {
        q: "Can you work in an IT park office in Kharadi?",
        a: "Yes. IT parks have their own permits, security passes and permitted working hours, so the schedule is agreed with the building's facility management first. Partition and cabin film is fitted in sections so the floor keeps working.",
      },
      {
        q: "Is sun control film worth it for a new flat in Kharadi?",
        a: "For west- and south-facing rooms with large glass doors, usually yes. A light, neutral grade cuts heat and glare and keeps the view; you can compare shades against your own glass at the free site visit.",
      },
    ],
  },
  {
    slug: "viman-nagar",
    name: "Viman Nagar",
    region: "East Pune",
    blurb: "Flats, offices and shops by the airport, Phoenix Marketcity and Nagar Road.",
    intro:
      "Viman Nagar sits beside Pune airport and mixes established housing societies with offices, cafés and shops around Phoenix Marketcity and Nagar Road. Flats here want privacy from close neighbours and relief from glare; shops and restaurants want their glass to do some of the selling.",
    propertyMix:
      "Mid-rise and high-rise housing societies, office buildings and showrooms along Nagar Road, and restaurants and cafés with glass frontages.",
    landmarks: [
      "Pune International Airport",
      "Phoenix Marketcity",
      "Symbiosis, Viman Nagar",
      "Nagar Road",
    ],
    postalCodes: ["411014"],
    topServices: [
      "one-way-privacy-film",
      "printed-glass-film",
      "decorative-glass-film",
      "window-blinds",
    ],
    nearby: ["kharadi", "kalyani-nagar", "koregaon-park"],
    faqs: [
      {
        q: "Does window film reduce aircraft noise in Viman Nagar?",
        a: "Not in any useful way — window film is too thin to change how much sound comes through glass. It is worth fitting for heat, glare, privacy and safety, but noise needs different glazing. Better to know that before you book.",
      },
      {
        q: "Can you print our café or shop name on the glass?",
        a: "Yes. Printed vinyl on the glass front can carry your name, logo, opening hours or menu highlights, and it comes off cleanly when the design changes. The glass is measured, a proof is sent for approval, and then it is fitted.",
      },
    ],
  },
  {
    slug: "kalyani-nagar",
    name: "Kalyani Nagar",
    region: "East Pune",
    blurb: "Riverside apartments, offices and restaurants across Kalyani Nagar.",
    intro:
      "Kalyani Nagar lies on the north bank of the Mula–Mutha river, with apartment buildings on quiet lanes, offices, and a busy strip of restaurants and cafés. Flats with open views over the river want daylight without the glare; restaurants want privacy for diners without losing the look of an open front.",
    propertyMix:
      "Mid-rise apartment buildings and some bungalows, office buildings, and restaurant and café frontages with large glass areas.",
    landmarks: [
      "Mula–Mutha river",
      "Bishop's School, Kalyani Nagar",
      "Aga Khan Palace",
      "Nagar Road",
    ],
    postalCodes: ["411006"],
    topServices: [
      "frosted-glass-film",
      "decorative-glass-film",
      "sun-control-film",
      "uv-protection-film",
    ],
    nearby: ["viman-nagar", "koregaon-park", "kharadi"],
    faqs: [
      {
        q: "Can film give restaurant diners privacy without blacking out the front?",
        a: "Yes — a frosted or patterned band at seated eye level screens diners from the street while the glass above stays clear, so the front still looks open. A gradient film does the same with a softer edge.",
      },
      {
        q: "Our flat looks over the river — what helps with glare?",
        a: "An open view means more sky in the window, and in the late afternoon that light comes in low and bright. A neutral sun control film cuts the glare and heat while keeping the view clear, and UV film alone protects furnishings without any visible change.",
      },
    ],
  },
  {
    slug: "koregaon-park",
    name: "Koregaon Park",
    region: "East Pune",
    blurb: "Bungalows, restaurants and boutiques along the lanes off North Main Road.",
    intro:
      "Koregaon Park is lanes and trees: older bungalows behind compound walls, newer apartment blocks, and the restaurants, cafés and boutiques along North Main Road and the numbered lanes off it. Older bungalows tend to have generous windows and older frames, and businesses here care about how a front looks as much as what the film does.",
    propertyMix:
      "Independent bungalows with older window frames, low- and mid-rise apartment buildings, and restaurant, café and boutique frontages.",
    landmarks: [
      "North Main Road",
      "Osho International Meditation Resort",
      "German Bakery",
      "Koregaon Park lanes",
    ],
    postalCodes: ["411001"],
    topServices: [
      "decorative-glass-film",
      "safety-security-film",
      "uv-protection-film",
      "printed-glass-film",
    ],
    nearby: ["kalyani-nagar", "viman-nagar", "shivaji-nagar", "hadapsar"],
    faqs: [
      {
        q: "Can film go on old glass in a Koregaon Park bungalow?",
        a: "Usually, yes. The glass and frame are checked first — older single panes, wooden frames and any chips or cracks affect which film is safe to use. On old or thin glass, a lighter film or a clear safety film is often the better choice than a dark tint.",
      },
      {
        q: "Will safety film help with ground-floor bungalow windows?",
        a: "It makes glass much harder to get through quickly and holds it together if it breaks, which matters for ground-floor windows and glass doors onto a garden. It is no substitute for grilles or locks, but it adds a layer that is invisible from outside.",
      },
    ],
  },
  {
    slug: "hadapsar",
    name: "Hadapsar",
    region: "East Pune",
    blurb: "Magarpatta, Amanora and the older Hadapsar neighbourhoods on Solapur Road.",
    intro:
      "Hadapsar covers very different kinds of glass: the offices and apartment towers of Magarpatta City and Amanora Park Town, the older residential lanes of Hadapsar itself, and factory offices in the industrial estate. That range is why each building is looked at on site rather than quoted from a phone call.",
    propertyMix:
      "Township towers with large sliding windows in Magarpatta and Amanora, glass-fronted IT and office buildings, older independent houses and societies in Hadapsar village, and industrial units in the Hadapsar Industrial Estate.",
    landmarks: [
      "Magarpatta City",
      "Amanora Park Town",
      "Hadapsar Industrial Estate",
      "Pune–Solapur Road",
    ],
    postalCodes: ["411013", "411028"],
    topServices: [
      "frosted-glass-film",
      "office-glass-branding",
      "sun-control-film",
      "safety-security-film",
    ],
    nearby: ["nibm", "kondhwa", "kharadi", "koregaon-park"],
    faqs: [
      {
        q: "Do you fit film in factory offices in Hadapsar Industrial Estate?",
        a: "Yes. Factory offices and cabins often sit beside the shop floor, so frosted film for privacy and safety film on internal glass both make sense. Sun control film helps where an office has a large window onto the yard.",
      },
      {
        q: "Can film help a flat that faces Solapur Road?",
        a: "On a busy road the issues are usually glare and people looking in. One-way or frosted film handles the privacy, and sun control film cuts glare and heat on the sunny side. Film does not reduce traffic noise, which is worth knowing before you choose.",
      },
    ],
  },

  // ── West Pune ───────────────────────────────────────────────────────────
  {
    slug: "baner",
    name: "Baner",
    region: "West Pune",
    blurb: "Baner Road offices and cafés, Baner Hill and the high-rise societies around them.",
    intro:
      "Baner has grown from a village into one of west Pune's busiest areas, and most of what stands here now is recent: high-rise societies below Baner Hill, office buildings and showrooms along Baner Road, and a long run of cafés and restaurants. Big windows and balcony doors on the upper floors take the full afternoon sun.",
    propertyMix:
      "High-rise residential societies with large sliding doors, office buildings and showrooms along Baner Road, and restaurant and café frontages.",
    landmarks: ["Baner Road", "Baner Hill", "Baner–Pashan Link Road", "Balewadi High Street"],
    postalCodes: ["411045"],
    topServices: [
      "sun-control-film",
      "one-way-privacy-film",
      "office-glass-branding",
      "window-blinds",
    ],
    nearby: ["balewadi", "pashan", "aundh", "wakad"],
    faqs: [
      {
        q: "Can you brand a showroom or office on Baner Road?",
        a: "Yes — printed and decorative film for the frontage, frosted bands with your logo on internal glass, and privacy for cabins and meeting rooms. Street-facing glass on a main road often needs sun control film too, so the display and the staff are not baking by afternoon.",
      },
      {
        q: "Can film stop people in the next Baner tower seeing in?",
        a: "By day, yes — one-way reflective film lets you see out while the outside sees a mirror. After dark the effect reverses once your lights are on, so for night-time privacy pair it with frosted film on the lower glass or with blinds.",
      },
    ],
  },
  {
    slug: "balewadi",
    name: "Balewadi",
    region: "West Pune",
    blurb: "Societies, offices and restaurants around Balewadi High Street and the stadium.",
    intro:
      "Balewadi is known for the Shree Shiv Chhatrapati Sports Complex and, more recently, Balewadi High Street with its restaurants and offices. Around them are newer high-rise societies, many with glass balcony railings and wide sliding doors, and commercial buildings with glazed fronts.",
    propertyMix:
      "Newer high-rise residential societies, mixed-use and office buildings, and restaurant frontages on and around Balewadi High Street.",
    landmarks: ["Shree Shiv Chhatrapati Sports Complex", "Balewadi High Street", "Balewadi Phata"],
    postalCodes: ["411045"],
    topServices: [
      "frosted-glass-film",
      "printed-glass-film",
      "sun-control-film",
      "residential-window-film",
    ],
    nearby: ["baner", "wakad", "aundh"],
    faqs: [
      {
        q: "Can film go on glass balcony railings in Balewadi towers?",
        a: "Yes — frosted or patterned film on balcony railing glass screens the balcony from neighbouring towers while still letting light through. Railing glass is outdoors, so the film used is one rated for exterior use.",
      },
      {
        q: "Do you fit film for offices and restaurants around Balewadi High Street?",
        a: "Yes — frosted bands with a logo for cabins and meeting rooms, sun control film for glazed fronts that face the afternoon sun, and printed vinyl that carries a restaurant's name and timings on the glass.",
      },
    ],
  },
  {
    slug: "pashan",
    name: "Pashan",
    region: "West Pune",
    blurb: "Quieter residential lanes near Pashan Lake, NCL and IISER Pune.",
    intro:
      "Pashan is greener and quieter than its neighbours, with Pashan Lake, the National Chemical Laboratory and IISER Pune close by, and a mix of bungalows and mid-rise societies. Homes with open, green views usually want to keep the view and lose the glare, rather than block anything out.",
    propertyMix:
      "Independent bungalows and mid-rise housing societies, with research and teaching campuses nearby.",
    landmarks: ["Pashan Lake", "National Chemical Laboratory", "IISER Pune", "Pashan–Sus Road"],
    // PIN code not confirmed (sources disagree) — left out rather than guessed.
    postalCodes: [],
    topServices: [
      "uv-protection-film",
      "sun-control-film",
      "frosted-glass-film",
      "safety-security-film",
    ],
    nearby: ["baner", "aundh", "shivaji-nagar"],
    faqs: [
      {
        q: "Which film keeps a green view in Pashan but cuts the glare?",
        a: "A clear or light neutral film. UV film is almost invisible and slows fading; a light sun control film adds glare and heat reduction while the view stays natural. Darker films change the colour of what you see outside, which matters most when the view is the reason for the window.",
      },
      {
        q: "Can you quote for institutes and labs around Pashan?",
        a: "Yes — frosted film for lab and office doors, safety film on low glass, and UV film where samples or documents sit near windows. Campuses have their own procurement and access rules, and the quote follows whatever process the institute uses.",
      },
    ],
  },
  {
    slug: "aundh",
    name: "Aundh",
    region: "West Pune",
    blurb: "Established societies, shops and offices around ITI Road and Parihar Chowk.",
    intro:
      "Aundh is one of west Pune's established neighbourhoods: older housing societies and bungalows on tree-lined roads, a busy shopping stretch around ITI Road and Parihar Chowk, and newer offices and apartments towards Bremen Chowk. The older buildings bring a mix of frames and glass types, so each job starts with a proper look at the glass.",
    propertyMix:
      "Established housing societies and independent houses, retail frontages along ITI Road and DP Road, and newer office and residential buildings.",
    landmarks: ["ITI Road", "Parihar Chowk", "Bremen Chowk", "Westend Mall"],
    postalCodes: ["411007"],
    topServices: [
      "residential-window-film",
      "frosted-glass-film",
      "printed-glass-film",
      "mirror-glass-stickers",
    ],
    nearby: ["baner", "pashan", "shivaji-nagar", "wakad"],
    faqs: [
      {
        q: "Some windows in my Aundh flat already have old film — can you match it?",
        a: "Old film that has bubbled, peeled or faded is best removed, and then the whole room is refitted so every pane matches. Removal and refitting are quoted together after the site visit.",
      },
      {
        q: "Do you fit film and stickers for shops on ITI Road?",
        a: "Yes — printed vinyl for names, offers and timings, frosted film for changing rooms and back offices, and mirror stickers for interiors where a glass mirror would be too heavy. Anything printed is proofed before it is made.",
      },
    ],
  },
  {
    slug: "wakad",
    name: "Wakad",
    region: "West Pune",
    blurb: "High-rise societies around Dange Chowk and Bhumkar Chowk, next to Hinjewadi.",
    intro:
      "Wakad, in Pimpri-Chinchwad, grew quickly as a place to live for people working in the Hinjewadi IT park next door. Most of it is newer high-rise societies, with shops and offices around Dange Chowk and Bhumkar Chowk, and upper-floor flats whose large sliding doors and balconies let in the heat and glare.",
    propertyMix:
      "Newer high-rise residential societies with large sliding doors and balconies, plus commercial buildings and shops around the main chowks.",
    landmarks: ["Dange Chowk", "Bhumkar Chowk", "Rajiv Gandhi Infotech Park, Hinjewadi"],
    postalCodes: ["411057"],
    topServices: [
      "sun-control-film",
      "window-blinds",
      "safety-security-film",
      "residential-window-film",
    ],
    nearby: ["balewadi", "baner", "aundh"],
    faqs: [
      {
        q: "Do you cover Wakad even though it is in Pimpri-Chinchwad?",
        a: "Yes. Wakad comes under the Pimpri-Chinchwad municipal corporation rather than Pune's, but it is on our list, and the free site visit and written quote work exactly as they do everywhere else we cover.",
      },
      {
        q: "We work from home in Wakad — what helps with screen glare?",
        a: "Sun control film cuts glare on screens without making the room dark, and blinds let you shut the sun out completely during calls. For a home office on the sunny side, many people use both.",
      },
    ],
  },
];

/** Region order on /areas — the shop's own region first. */
export const AREA_REGIONS: AreaRegion[] = ["South & Central Pune", "East Pune", "West Pune"];

export function areasByRegion(region: AreaRegion): Area[] {
  return areas.filter((a) => a.region === region && !a.isHub);
}

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

/** Locality pages only — the city hub is not a locality of its own. Drives
 *  every "N areas covered" count on the site. */
export const localities: Area[] = areas.filter((a) => !a.isHub);
