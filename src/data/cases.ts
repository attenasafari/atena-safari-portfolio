export type CaseSection = {
  id: string;
  title: string;
  body: string;
  bullets?: string[];
};

export type CaseMetric = {
  label: string;
  value: string;
  /** Extra wording shown with the value, such as "percentage points". */
  hint?: string;
};

export type AdoptionRow = {
  feature: string;
  before: string;
  after: string;
};

export type MessagingExample = {
  label: string;
  before: string;
  after: string;
};

export type MessagingChapter = {
  intro: string;
  method: string[];
  principles: { title: string; body: string }[];
  examplesNote?: string;
  examples: MessagingExample[];
};

export type CaseVisual = {
  src: string;
  label: string;
  state?: string;
  caption: string;
  alt: string;
  badgeColor: string;
  width: number;
  height: number;
  /** Landscape documentation uses the full card; phone screens stay in a device frame. */
  layout?: "wide" | "device";
};

export type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  company: string;
  role: string;
  timeframe: string;
  summary: string;
  accent: string;
  tags: string[];
  featured?: boolean;
  /** Parent overview vs story case */
  kind?: "overview" | "case";
  parentSlug?: string;
  childSlugs?: string[];
  outcomeTeaser: string;
  metrics?: CaseMetric[];
  adoptionTable?: {
    caption: string;
    rows: AdoptionRow[];
  };
  messaging?: MessagingChapter;
  visuals?: CaseVisual[];
  visualsNote?: string;
  visualsTitle?: string;
  /** Shown at the end of the case. Existing outcome notes stay on the metrics block. */
  closingNote?: string;
  sections: CaseSection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "achareh-customer-home",
    title: "Find, book, manage — customer home",
    eyebrow: "Achareh · Client home",
    company: "Achareh",
    role: "Product Design Lead",
    timeframe: "2023 – Present",
    summary:
      "Designing and building Achareh’s customer home so people could find orders and get from search into add-order without hunting.",
    accent: "var(--accent-sky)",
    tags: ["Marketplace", "New build"],
    featured: true,
    kind: "case",
    outcomeTeaser: "Search usage +80% · bounce −10 pp",
    metrics: [
      { label: "Search bar usage", value: "+80%" },
      { label: "Time to find a service", value: "−1 minute" },
      { label: "Bounce rate", value: "−10 pp", hint: "percentage points" },
      { label: "Order management", value: "From first page" },
    ],
    visualsTitle: "Before → after → order status",
    visualsNote:
      "The previous customer home, the new home with My Orders in nav, and the order-status modal on home.",
    visuals: [
      {
        src: "/cases/achareh-customer-home/before-home.png",
        label: "Before",
        state: "Prior home",
        caption:
          "Compact top search; category grid and promo carousel. No bottom nav, no My Orders entry, and no order-status UI on home.",
        alt: "Achareh customer home before the new build — compact search bar and category grid without bottom navigation",
        badgeColor: "var(--accent-amber)",
        width: 446,
        height: 918,
      },
      {
        src: "/cases/achareh-customer-home/after-home-categories.png",
        label: "After — home",
        state: "After",
        caption:
          "Teal hero with search as the primary control; category grid below; bottom nav including My Orders so orders are findable from the first page.",
        alt: "Achareh customer home after the new build — teal hero with search, categories, and My Orders in bottom nav",
        badgeColor: "var(--accent-mint)",
        width: 750,
        height: 2366,
      },
      {
        src: "/cases/achareh-customer-home/after-order-status-modal.png",
        label: "After — order modal",
        state: "After",
        caption:
          "Order status on home — recent orders with progress, actions (e.g. rate the expert), and pro details, without leaving the first page.",
        alt: "Achareh customer home order status modal showing completed luxury cleaning order and expert rating prompt",
        badgeColor: "var(--accent-sky)",
        width: 375,
        height: 801,
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        body: "On Achareh’s customer home — a marketplace for home services — three frictions stacked on top of each other.",
        bullets: [
          "Users couldn’t find their orders.",
          "Search wasn’t findable on the home experience.",
          "Search didn’t get people into add-order fast enough.",
        ],
      },
      {
        id: "role",
        title: "Role",
        body: "Product Design Lead on the new customer home.",
      },
      {
        id: "decisions",
        title: "What changed",
        body: "Three product directions answered the problem.",
        bullets: [
          "Button navigation, including My Orders in the bottom nav.",
          "Search as the main hero action so people move into add-order faster.",
          "Current order status on home for recent orders — status, main actions, pro data.",
        ],
      },
      {
        id: "outcome",
        title: "Outcomes",
        body: "Results from the new customer home.",
        bullets: [
          "Search bar usage +80%",
          "Time-to-find-service −1 minute",
          "Bounce rate −10 pp",
          "Orders manageable from the first page",
        ],
      },
    ],
  },
  {
    slug: "moving-price-checkout",
    title: "See the price first — moving calculator",
    eyebrow: "Achareh · Moving · Web",
    company: "Achareh",
    role: "Product Design Lead",
    timeframe: "Customer · web",
    summary:
      "On Achareh’s moving service, a huge drop-off sat between checkout and submit while people hunted for price. A calculator helped — until it felt like a huge form. Realtime price brought adoption and checkout completion back.",
    accent: "var(--accent-coral)",
    tags: ["Moving", "Pricing", "Checkout"],
    kind: "case",
    outcomeTeaser: "Adoption 2% → 18% · drop-off −5%",
    metrics: [
      { label: "Feature adoption", value: "2% → 18%" },
      { label: "Checkout drop-off", value: "−5%" },
      { label: "Engagement", value: "Increased" },
    ],
    visualsTitle: "Before → after",
    visualsNote:
      "Moving calculator before (form + Calculate price) and after (realtime estimated cost).",
    visuals: [
      {
        src: "/cases/achareh-moving-calculator/before-calculate-button.png",
        label: "Before",
        state: "Form + calculate",
        caption:
          "Pickup, destination, and extra details as a long form. Price sits behind a bottom “Calculate price” action.",
        alt: "Achareh moving calculator before — multi-section form with Calculate price button",
        badgeColor: "var(--accent-amber)",
        width: 843,
        height: 1896,
      },
      {
        src: "/cases/achareh-moving-calculator/after-realtime-price.png",
        label: "After",
        state: "Realtime price",
        caption:
          "Estimated moving cost stays visible while users change floors, elevator, workers, and more — no calculate-submit step to get a number.",
        alt: "Achareh moving calculator after — sticky estimated cost with realtime inputs",
        badgeColor: "var(--accent-mint)",
        width: 1674,
        height: 3417,
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        body: "On Achareh customer web for moving, funnel review showed a huge drop-off between the checkout step and submit order — the moment users were trying to get a price. A moving calculator was added so people could check price before intent, but adoption stayed weak: users saw and started the feature, then stalled because it felt like a huge form.",
        bullets: [
          "Huge drop-off between checkout and submit while seeking price.",
          "Calculator existed, but form + calculate felt heavy.",
        ],
      },
      {
        id: "role",
        title: "Role",
        body: "Product Design Lead on this work.",
      },
      {
        id: "what-changed",
        title: "What changed",
        body: "After a session and data review, the UI shifted from a submit-form calculate pattern to realtime price calculation as inputs change.",
        bullets: [
          "Moving price calculator so users can check price before intent.",
          "Removed submit-form style calculate CTA.",
          "Calculate price realtime while configuring the move.",
        ],
      },
      {
        id: "outcome",
        title: "Outcomes",
        body: "Results from the realtime calculator redesign.",
        bullets: [
          "Feature adoption 2% → 18%",
          "Checkout drop-off reduced by 5%",
          "Engagement increased",
        ],
      },
    ],
  },
  {
    slug: "achareh-expert",
    title: "Achareh Expert",
    eyebrow: "Achareh · Expert platform",
    company: "Achareh",
    role: "Product Design Lead",
    timeframe: "Expert side",
    summary:
      "Expert-side product work spanning a new activity hub and clearer system messaging — so pros can find what they need and feel like partners, not blocked users.",
    accent: "var(--accent-lime)",
    tags: ["Expert tools", "Hub", "Messaging"],
    kind: "overview",
    childSlugs: ["achareh-my-desk", "achareh-expert-messages"],
    outcomeTeaser: "Two stories · hub + messaging",
    sections: [
      {
        id: "overview",
        title: "Overview",
        body: "On Achareh’s expert side, professionals needed a home for daily work and engagement — and system messages that didn’t feel cold or punitive. This case groups that work into two focused stories.",
        bullets: [
          "My Desk — a central hub for expert activities and engagement.",
          "Expert messages — research-led rewrites of system copy into partner language.",
        ],
      },
    ],
  },
  {
    slug: "achareh-my-desk",
    title: "My Desk — expert activity hub",
    eyebrow: "Achareh Expert · My Desk",
    company: "Achareh",
    role: "Product Design Lead",
    timeframe: "Expert platform",
    summary:
      "A new expert-side hub — My Desk — giving pros a central place for activities and engagement they didn’t have before.",
    accent: "var(--accent-lime)",
    tags: ["Expert tools", "Hub", "Engagement"],
    kind: "case",
    parentSlug: "achareh-expert",
    outcomeTeaser: "Page views +80% · adoption → 40%",
    metrics: [
      { label: "Page views", value: "+80%" },
      { label: "Avg. feature adoption", value: "→ 40%" },
    ],
    adoptionTable: {
      caption: "Feature-level adoption before → after the My Desk hub.",
      rows: [
        { feature: "Work Calendar", before: "2%", after: "10%" },
        { feature: "Customer Order", before: "5%", after: "45%" },
        { feature: "Saved Replies", before: "3%", after: "38%" },
        { feature: "Service Areas", before: "8%", after: "42%" },
        { feature: "Study Materials", before: "4%", after: "35%" },
        { feature: "Guides & Tutorials", before: "6%", after: "40%" },
        { feature: "Refer & earn", before: "2%", after: "28%" },
        { feature: "My Performance", before: "10%", after: "52%" },
        { feature: "Price List", before: "7%", after: "48%" },
        { feature: "Client Discounts", before: "4%", after: "36%" },
        { feature: "Experts Club", before: "12%", after: "55%" },
        { feature: "Finance", before: "15%", after: "50%" },
      ],
    },
    visualsTitle: "My Desk hub",
    visualsNote: "Expert-side My Desk hub — the central home for activities and engagement.",
    visuals: [
      {
        src: "/cases/achareh-my-desk/my-desk-hub.png",
        label: "My Desk",
        state: "Hub",
        caption:
          "Central hub for expert activities — club, finance, calendar, orders, guides, performance, and more.",
        alt: "Achareh My Desk hub showing Experts Club, Finance, and grid of expert activity shortcuts",
        badgeColor: "var(--accent-lime)",
        width: 1500,
        height: 3268,
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        body: "On the Achareh expert side, pros lacked a central place for their activities and engagement. My Desk was introduced as that hub.",
        bullets: [
          "No single home for expert activities before My Desk.",
          "Engagement activities needed a clear place on the expert side.",
        ],
      },
      {
        id: "role",
        title: "Role",
        body: "Product Design Lead at Achareh.",
      },
      {
        id: "what-changed",
        title: "What changed",
        body: "Shipped a new hub page — My Desk — as the central place for expert activities and engagement.",
        bullets: [
          "New My Desk hub covering expert activities and engagement they didn’t have before.",
          "Entry points into club, finance, calendar, orders, learning, and related tools.",
        ],
      },
      {
        id: "outcome",
        title: "Outcomes",
        body: "Results after launching the My Desk hub.",
        bullets: [
          "Page views +80%",
          "Average feature adoption for all features in My Desk increased to 40%",
        ],
      },
    ],
  },
  {
    slug: "achareh-expert-messages",
    title: "Expert messages — clearer tone",
    eyebrow: "Achareh Expert · Messaging",
    company: "Achareh",
    role: "Product Design Lead",
    timeframe: "Expert app",
    summary:
      "Experts understood many system messages — and still felt distrusted, limited, or punished. Research-led rewrites turned cold error language into partner copy.",
    accent: "var(--accent-mint)",
    tags: ["Messaging", "Research", "Tone"],
    kind: "case",
    parentSlug: "achareh-expert",
    outcomeTeaser: "Partner language for system messages",
    messaging: {
      intro:
        "System messages fire while experts browse and accept jobs. Cold “error” and quota language made a busy marketplace feel like a wall — even when the rule was clear.",
      method: [
        "Show message screenshots in context.",
        "Ask how experts feel when they see each message.",
        "Ask how they’d explain the situation to a colleague.",
        "Rewrite confusing or harsh copy into clearer partner language — without hiding the rule.",
      ],
      principles: [
        {
          title: "Marketplace, not failure",
          body: "Peers took the job; don’t call normal competition an “error.”",
        },
        {
          title: "Name the limit",
          body: "Whose quota, what refill, what to do next.",
        },
        {
          title: "Define the money",
          body: "One plain meaning for commission / balance / fee.",
        },
        {
          title: "Coach on exit",
          body: "Cancel reasons and fees without scaring people off.",
        },
        {
          title: "Match how experts talk",
          body: "Short lines; done / not done; status they can scan in My Desk (quota, credit, silver/gold progress).",
        },
      ],
      examplesNote: "Signature rewrite from Atena, plus directions that scale the same principles to quota limits.",
      examples: [
        {
          label: "Unavailable request",
          before: "Sorry, this request isn’t available right now.",
          after: "Your colleagues working on this project, maybe another time :)",
        },
        {
          label: "Proposal capacity full",
          before: "Dear expert, proposal capacity for this request is full.",
          after: "This request already has enough proposals. Browse other open requests.",
        },
        {
          label: "Personal proposal quota",
          before: "Unfortunately your proposal quota is finished.",
          after:
            "You’ve used this period’s proposals. Finish or close jobs in progress to free quota — then you can bid again.",
        },
      ],
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        body: "Experts understood many system messages — and still felt distrusted, limited, or punished. Cold error and quota language made a busy marketplace feel like a wall.",
      },
      {
        id: "role",
        title: "Role",
        body: "Product Design Lead — message audit and rewrite for the Achareh expert app.",
      },
      {
        id: "scope",
        title: "What the audit covered",
        body: "Unavailable jobs, per-request capacity, personal proposal quota, schedule conflicts, debt / wallet, employer credit, commission on success, cashless payment rules, customer cancel, connection errors, and cancel-fee warnings — plus how experts actually speak: short, binary, low ambiguity.",
      },
      {
        id: "outcome",
        title: "Outcomes",
        body: "A full rewrite system for expert-facing messages: marketplace framing, named limits, plain money language, and coach-on-exit copy that matches how experts talk — ready to ship across job and hub flows.",
      },
    ],
  },
  {
    slug: "achareh-design-system",
    title: "One design system, two audiences",
    eyebrow: "Achareh · Design system",
    company: "Achareh",
    role: "Product Design Lead",
    timeframe: "April 2023 – Present",
    summary:
      "A design system for both Achareh audiences — component library, design tokens, and documentation — including a color system for the expert sub-brand.",
    accent: "var(--accent-mint)",
    tags: ["Design system", "Color", "Tokens"],
    featured: true,
    kind: "case",
    outcomeTeaser: "Expert color system",
    visualsTitle: "Documentation and product",
    visualsNote:
      "Brand-book pages, the expert button set, category icons, and a service landing. Persian UI is translated in the captions. City names and phone numbers in the product screens are blurred.",
    closingNote:
      "Screens translated from the Persian app for this portfolio. Data shown is mock; results are shared as percentages under NDA.",
    visuals: [
      {
        src: "/cases/achareh-design-system/brandbook-cover.png",
        label: "Color brand book",
        state: "Cover",
        caption:
          "Experts sub-brand color brand book. Three roles: Expert Identity #09314A, Product Primary #00789A, and Main Brand / Logo #00BFA5.",
        alt: "Cover of the Achareh experts sub-brand color brand book with three color roles",
        badgeColor: "var(--accent-mint)",
        width: 1600,
        height: 900,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/brandbook-color-system.png",
        label: "Three roles",
        state: "Color system",
        caption:
          "Main Brand / Logo #00BFA5 is for the logo only and stays locked to the main brand. Product Primary #00789A is for buttons, active tabs, and UI emphasis. Expert Identity #09314A is for backgrounds, splash, and identity graphics.",
        alt: "Three expert color roles: logo green, product primary teal, and identity navy",
        badgeColor: "var(--accent-sky)",
        width: 1600,
        height: 900,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/brandbook-shades.png",
        label: "Shade scales",
        state: "50–900",
        caption:
          "Each role — Expert Identity, Product Primary, and Main Brand / Logo — has a shade scale from 50 to 900.",
        alt: "Shade scales from 50 to 900 for the three expert color roles",
        badgeColor: "var(--accent-sky)",
        width: 1600,
        height: 900,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/brandbook-rules.png",
        label: "Usage rules",
        state: "Do / don’t",
        caption:
          "Usage rules for the expert sub-brand. The logo stays the main-brand green. White text contrast is checked against WCAG 2.1.",
        alt: "Do and don’t rules for the expert sub-brand colors, including WCAG contrast notes",
        badgeColor: "var(--accent-amber)",
        width: 3840,
        height: 2160,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/product-web.png",
        label: "Web product",
        state: "Color in product",
        caption:
          "The same roles in the web product: Expert Identity on the background, Product Primary on the button, and the main-brand green on the logo only.",
        alt: "Expert web registration screen using navy background, teal button, and green logo",
        badgeColor: "var(--accent-mint)",
        width: 3840,
        height: 2160,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/product-app.png",
        label: "Expert app",
        state: "Color in product",
        caption:
          "Expert app screens: identity navy on the splash and background, Product Primary on buttons and the active tab, logo locked to the main-brand green. The city and neighborhood on the job cards are blurred.",
        alt: "Expert app screens showing the color roles, with location text blurred",
        badgeColor: "var(--accent-mint)",
        width: 3840,
        height: 2160,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/button-expert.png",
        label: "Button expert",
        state: "v01.02",
        caption:
          "Sheet titled Button V01.02. Columns are Default, Pressed, Disabled, Hover, and Focus. The sample label reads “Cancel order.”",
        alt: "Button V01.02 sheet with columns Default, Pressed, Disabled, Hover, and Focus. Sample buttons read Cancel order",
        badgeColor: "var(--accent-lime)",
        width: 1385,
        height: 1600,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/category-icons-strip.png",
        label: "Category icons",
        state: "Isometric",
        caption:
          "Isometric category icon strip. It shows more than the eight named categories (Cleaning, House, Repair, Moving, Car, Beauty, Organization, Others). The extra icons are not labeled in the image.",
        alt: "Horizontal strip of isometric category icons, more than eight, without labels",
        badgeColor: "var(--accent-amber)",
        width: 3600,
        height: 150,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/category-icons.png",
        label: "Icons in layouts",
        state: "Isometric",
        caption:
          "Isometric category icons — Cleaning, House, Repair, Moving, Car, Beauty, Organization, and Others — used across service layouts. Phone numbers in the page footer are blurred.",
        alt: "Isometric category icons placed in service page layouts, with footer phone numbers blurred",
        badgeColor: "var(--accent-coral)",
        width: 2000,
        height: 821,
        layout: "wide",
      },
      {
        src: "/cases/achareh-design-system/landing-dishwasher.png",
        label: "Service landing",
        state: "Shared template",
        caption:
          "A service landing (dishwasher repair) on the shared template. The city name in the header and in the price line, and the phone number in the header, are blurred.",
        alt: "Dishwasher repair landing page with the city name and header phone number blurred",
        badgeColor: "var(--accent-mint)",
        width: 780,
        height: 2680,
        layout: "device",
      },
    ],
    sections: [
      {
        id: "role",
        title: "Role",
        body: "Product Design Lead, with a 2-person design team. Own and scale the design system for both audiences (component library, design tokens, documentation) and work with frontend engineers on accurate implementation; kept 500+ service landing pages in 8 categories consistent.",
      },
      {
        id: "color",
        title: "Expert color roles",
        body: "The expert sub-brand uses three color roles. Each has a 50–900 shade scale.",
        bullets: [
          "Expert Identity #09314A — backgrounds, splash, and identity graphics.",
          "Product Primary #00789A — buttons, active tabs, and UI emphasis.",
          "Main Brand / Logo #00BFA5 — logo only, locked to the main brand.",
        ],
      },
      {
        id: "why",
        title: "Why the expert color changed",
        body: "The expert product should look more professional, and white text on the current color had poor contrast, checked against WCAG 2.1.",
      },
      {
        id: "tokens",
        title: "Tokens",
        body: "Figma Variables collections “Expert Color system” and “Client Color system”, with semantic tokens such as System/Primary/Primary and System/Primary/On Primary.",
      },
      {
        id: "button",
        title: "Expert button",
        body: "Component set “Button expert v01.02” with variants: type Filled or Outline; state Default, Pressed, or Disabled; size Bold, Medium, or Light; color scheme Brand or Semantic.",
      },
      {
        id: "icons",
        title: "Category icons",
        body: "Isometric category icons: Cleaning, House, Repair, Moving, Car, Beauty, Organization, and Others.",
      },
    ],
  },
  {
    slug: "780-ir",
    title: "Financial services for a fintech super app",
    eyebrow: "780.IR · Fintech",
    company: "780.IR",
    role: "Senior Product Designer",
    timeframe: "April 2022 – April 2023",
    summary:
      "780.IR is a fintech super app for everyday banking and financial needs: bill and tax payments, money transfers, bus and flight tickets, and hotel booking.",
    accent: "var(--accent-sky)",
    tags: ["Fintech"],
    kind: "case",
    outcomeTeaser: "Hotel-booking MVP",
    closingNote: "Screens are not shown under NDA.",
    sections: [
      {
        id: "product",
        title: "Product",
        body: "780.IR is a fintech super app for everyday banking and financial needs: bill and tax payments, money transfers, bus and flight tickets, and hotel booking.",
      },
      {
        id: "role",
        title: "Role",
        body: "Senior Product Designer, April 2022 – April 2023. I worked on the financial services, led 10 financial services on a 6-month timeline, and designed the hotel-booking MVP.",
      },
      {
        id: "screens",
        title: "Screens",
        body: "Screens are not shown under NDA.",
      },
    ],
  },
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getFeaturedCase(): CaseStudy {
  return caseStudies.find((c) => c.featured) ?? caseStudies[0];
}

/** Homepage order: moving calculator, My Desk, customer home, then the design system. */
const homeCaseOrder = [
  "moving-price-checkout",
  "achareh-my-desk",
  "achareh-customer-home",
  "achareh-design-system",
  "achareh-expert-messages",
  "780-ir",
];

export function getHomeCases(): CaseStudy[] {
  return homeCaseOrder
    .map((slug) => getCaseBySlug(slug))
    .filter((c): c is CaseStudy => Boolean(c));
}

export function getWorkListEntries(): CaseStudy[] {
  return caseStudies.filter((c) => !c.parentSlug);
}

export function getChildCases(parentSlug: string): CaseStudy[] {
  const parent = getCaseBySlug(parentSlug);
  if (!parent?.childSlugs) return [];
  return parent.childSlugs
    .map((slug) => getCaseBySlug(slug))
    .filter((c): c is CaseStudy => Boolean(c));
}

export function getSiblingCases(study: CaseStudy): CaseStudy[] {
  if (!study.parentSlug) return [];
  return getChildCases(study.parentSlug).filter((c) => c.slug !== study.slug);
}
