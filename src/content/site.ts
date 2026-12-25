// Skald — every word on the site lives here.
//
// RULE: anything marked `sample: true` is placeholder content written to show the design.
// It renders with a small "Sample" tag. Replace it with the client's real numbers, clients
// and quotes, then set `sample: false` (or delete the item). Never ship invented results.

// ---------------------------------------------------------------- contact
export const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://skald-media.vercel.app").origin;
const number = (process.env.NEXT_PUBLIC_WHATSAPP || "916362351909").replace(/\D/g, "");
export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "interrootlabs@gmail.com",
  whatsapp: number ? `https://wa.me/${number}` : "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  city: "Bengaluru, India",
};

export const BRAND = {
  name: "Skald",
  tagline: ["Content", "Social media", "Websites", "SEO", "Google Ads", "Meta Ads", "Local search"],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "DartIt", href: "/dartit" },
  { label: "Work", href: "/work" },
  { label: "Method", href: "/#method" },
  { label: "About", href: "/about" },
];

// ---------------------------------------------------------------- hero
export const hero = {
  lineA: "Your brand,",
  lineB: "seen",
  rotating: ["on film.", "on social.", "on Google.", "online."],
  note: {
    before: "One Bengaluru crew for ",
    hl1: "content, websites and SEO",
    mid: ". We run Google and Meta ads to bring you enquiries.",
  },
  cta: "Start a project",
};

// ---------------------------------------------------------------- services
export type Service = {
  slug: string;
  short: string;
  title: string;
  line: string;
  body: string;
  includes: string[];
  steps: { title: string; body: string }[];
  outcomes: string[];
  frame: { label: string; caption: string };
  faq: { q: string; a: string }[];
};

// TODO(client): confirm every line below (what's included, steps, FAQ answers) matches how he
// actually works: revision rounds, travel, platforms, approvals, ad spend.
export const services: Service[] = [
  {
    slug: "production",
    short: "Shoot",
    title: "Photo & video production",
    line: "A shoot crew that turns up with a script, not just a camera.",
    body: "Brand films, reels, product and lifestyle photography, founder content. We plan every shoot day around the posts and ads it has to feed, so nothing we film sits on a hard drive.",
    includes: [
      "Creative direction and shot lists",
      "Reels, short films and ad creatives",
      "Product, food and lifestyle photography",
      "Founder and team content",
      "Location scouting, styling and talent",
      "Lighting, audio and on-set direction",
    ],
    steps: [
      { title: "Brief", body: "What the content has to do: sell, explain, or make people feel something." },
      { title: "Script & shot list", body: "Hooks, scenes and every shot written down before we leave the studio." },
      { title: "Shoot day", body: "One focused day that films weeks of content, in vertical and horizontal." },
    ],
    outcomes: ["A library of content for weeks, from one day", "Ads and organic posts from the same shoot", "A look people recognise as yours"],
    frame: { label: "Shoot day", caption: "On set" },
    faq: [
      { q: "How much content comes out of one shoot day?", a: "It depends on the brief. We plan the shot list against your calendar, so a single day usually feeds several weeks of posts and ads." },
      { q: "Do you shoot outside our city?", a: "Yes. Travel is planned and quoted with the shoot." },
    ],
  },
  {
    slug: "post-production",
    short: "Edit",
    title: "Editing & post-production",
    line: "Editors who cut for the first three seconds and the last frame.",
    body: "Reels, ads, long-form, captions, colour, sound and motion graphics. Every edit is built for the platform it lives on, with versions ready for testing.",
    includes: [
      "Short-form reels and stories",
      "Ad cuts and hook variations for testing",
      "Colour grading and sound design",
      "Motion graphics and on-screen type",
      "Captions and subtitles",
      "YouTube and long-form edits",
    ],
    steps: [
      { title: "Rough cut", body: "Story first: we lock the structure before polishing anything." },
      { title: "Hooks & versions", body: "Several openings per edit, so the ads have something to test." },
      { title: "Finish", body: "Colour, sound, type and captions, exported for each platform." },
    ],
    outcomes: ["Edits that hold attention past the first swipe", "Ad variations ready to test", "A consistent house style"],
    frame: { label: "Cut 04", caption: "Edit suite" },
    faq: [
      { q: "Can you edit footage we already have?", a: "Yes. Send us your raw footage and we’ll tell you what we can make from it." },
      { q: "How many revisions do we get?", a: "Revision rounds are agreed per project before we start." },
    ],
  },
  {
    slug: "social-media",
    short: "Post",
    title: "Social media management",
    line: "Your profiles, planned a month ahead and run every day.",
    body: "Strategy, content pillars, calendars, copy, posting and community. We run Instagram, Facebook and LinkedIn so they look like one brand telling one story.",
    includes: [
      "Profile audit and content strategy",
      "Monthly content calendar",
      "Captions, carousels and stories",
      "Scheduling and posting",
      "Comment and DM management",
      "Monthly report and next-month plan",
    ],
    steps: [
      { title: "Audit", body: "What’s working, what isn’t, and what your competitors do better." },
      { title: "Plan", body: "Pillars, formats and a calendar you approve before the month starts." },
      { title: "Run", body: "We post, reply, watch the numbers and adjust every week." },
    ],
    outcomes: ["Profiles that look like a bigger brand", "A posting rhythm that never slips", "Followers who become customers"],
    frame: { label: "The grid", caption: "Planned month" },
    faq: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook and LinkedIn. Others on request." },
      { q: "Do we approve posts before they go live?", a: "Yes. You approve the calendar each month, and we keep a shared board you can check any time." },
    ],
  },
  {
    slug: "website-development",
    short: "Build",
    title: "Website design & development",
    line: "Make the next step obvious.",
    body: "From a first visit on a phone to a booking or enquiry, we design the route around your customers. We build business websites, campaign pages and online stores for brands in Bengaluru and beyond.",
    includes: [
      "Custom design for mobile and desktop",
      "Landing pages and e-commerce",
      "WhatsApp, forms and CRM connections",
      "Search-friendly page structure",
      "Speed and accessibility checks",
      "Launch support and maintenance options"
    ],
    steps: [
      {
        title: "Map",
        body: "Choose the action each page should lead to and sketch the path there."
      },
      {
        title: "Build",
        body: "Review the layout, copy and working pages on real screen sizes."
      },
      {
        title: "Launch",
        body: "Check links, test enquiries, connect the domain and hand over access."
      }
    ],
    outcomes: [
      "A responsive website",
      "Clear paths to book, buy or enquire",
      "Launch checklist and handover"
    ],
    frame: {
      label: "Browser",
      caption: "Mobile to desktop"
    },
    faq: [
      {
        q: "Is SEO included?",
        a: "We include page titles, headings and a crawlable structure. Ongoing keyword research and content updates are separate."
      },
      {
        q: "Can you improve our existing site?",
        a: "Yes. We review the platform and the pages where customers drop off before recommending changes."
      }
    ]
  },
  {
    slug: "seo",
    short: "Rank",
    title: "Search engine optimisation (SEO)",
    line: "Meet customers at the question they ask.",
    body: "We research the terms people use for your products and services, fix barriers to discovery and build pages that answer those searches.",
    includes: [
      "Search intent and keyword research",
      "Technical SEO audits",
      "Page titles, copy and internal links",
      "Local service pages",
      "Search Console setup",
      "Organic traffic and enquiry reports"
    ],
    steps: [
      {
        title: "Audit",
        body: "Check which pages Google can discover and where customers land."
      },
      {
        title: "Improve",
        body: "Fix technical issues and make the most relevant pages more useful."
      },
      {
        title: "Review",
        body: "Compare clicks, queries and qualified enquiries over time."
      }
    ],
    outcomes: [
      "Prioritised fixes",
      "A content plan based on searches",
      "Reporting by landing page"
    ],
    frame: {
      label: "Search",
      caption: "Organic discovery"
    },
    faq: [
      {
        q: "Do you guarantee first place?",
        a: "No. We report progress against a baseline and explain the changes behind it."
      },
      {
        q: "Can we start with an audit?",
        a: "Yes. We can scope an audit independently of ongoing SEO."
      }
    ]
  },
  {
    slug: "google-business-profile",
    short: "Local",
    title: "Google Business Profile management",
    line: "Help nearby customers find your door.",
    body: "We help eligible local businesses present accurate information on Google Search and Maps, from the right service area to holiday hours and booking links.",
    includes: [
      "Profile setup or claim support",
      "Verification guidance",
      "Services, categories and opening hours",
      "Photo and post updates",
      "Review response support",
      "Calls, directions and website clicks"
    ],
    steps: [
      {
        title: "Check",
        body: "Review eligibility, ownership and existing listings."
      },
      {
        title: "Complete",
        body: "Work with you on verification and publish accurate details."
      },
      {
        title: "Maintain",
        body: "Keep hours, photos and services current and review customer actions."
      }
    ],
    outcomes: [
      "Consistent business details",
      "A maintained Maps listing",
      "A record of customer interactions"
    ],
    frame: {
      label: "Maps",
      caption: "Nearby businesses"
    },
    faq: [
      {
        q: "Can you guarantee verification?",
        a: "Google controls verification. We guide you through the steps Google offers your business."
      },
      {
        q: "Who owns the profile?",
        a: "You retain ownership and invite us as a manager."
      }
    ]
  },
  {
    slug: "google-ads",
    short: "Advertise",
    title: "Google Ads management",
    line: "Reach people searching for your offer.",
    body: "We connect search terms to focused ads and landing pages. Together we review which enquiries turn into real opportunities before changing the budget.",
    includes: [
      "Search campaigns and keyword planning",
      "Location targeting and negative keywords",
      "Form and call conversion tracking",
      "Landing page reviews",
      "Display and YouTube options",
      "Spend and cost per lead reporting"
    ],
    steps: [
      {
        title: "Define",
        body: "Agree on a budget, service area and what counts as a qualified enquiry."
      },
      {
        title: "Launch",
        body: "Test conversion actions and match ads to the relevant pages."
      },
      {
        title: "Refine",
        body: "Review search terms, exclude poor matches and compare lead quality."
      }
    ],
    outcomes: [
      "A campaign in your account",
      "Visibility into spend",
      "A plan for the next test"
    ],
    frame: {
      label: "Google Ads",
      caption: "Search campaign"
    },
    faq: [
      {
        q: "Does your fee include ad spend?",
        a: "No. You pay Google directly for media. Our proposal lists management fees separately."
      },
      {
        q: "Do we need a new landing page?",
        a: "Only if the current page cannot support the offer. We assess it before suggesting a build."
      }
    ]
  },
  {
    slug: "meta-ads",
    short: "Grow",
    title: "Meta Ads management",
    line: "Test the creative. Track the enquiries.",
    body: "Campaign strategy, creative testing, audiences, pixel and tracking setup, and reporting you can read. Our own crew makes the creatives, so there’s always a fresh one to test.",
    includes: [
      "Account, pixel and conversion setup",
      "Campaign and audience strategy",
      "Creative testing with our own edits",
      "Landing page and offer advice",
      "Daily monitoring and weekly optimisation",
      "Plain-language reporting",
    ],
    steps: [
      { title: "Set up", body: "Tracking that tells the truth: pixel, events and a clean account." },
      { title: "Test", body: "Several creatives and audiences at once, small budgets, fast reads." },
      { title: "Scale", body: "Put the budget behind what works, keep refreshing what tires." },
    ],
    outcomes: ["Leads and sales you can trace to a campaign", "Creative that never goes stale", "Spend that follows results"],
    frame: { label: "Ads manager", caption: "Live campaigns" },
    faq: [
      { q: "Is ad spend included in your fee?", a: "No. Ad spend is paid directly to Meta from your account. Our fee covers strategy, creatives and management." },
      { q: "How soon will we see results?", a: "Testing starts in the first weeks. How fast it scales depends on your offer, budget and market. We’ll give you an honest read on the first call." },
    ],
  },
];

// Six homepage panels, with individual detail pages for search and advertising.
export const crafts = services.filter(s => !["google-business-profile", "meta-ads"].includes(s.slug)).map(s => {
  if (s.slug === "seo") return { ...s, title: "SEO & Google Business Profile", line: "Get found on Search and Maps.", includes: ["Technical and on-page SEO", "Local search", "Profile setup and updates", "Review management"] };
  if (s.slug === "google-ads") return { ...s, short: "Grow", title: "Google Ads & Meta Ads", line: "Track the journey from click to enquiry.", includes: ["Search and social campaigns", "Audience and keyword research", "Creative testing", "Conversion tracking"] };
  return s;
});

export const problem = {
  title: "Sound familiar?",
  sub: "Where are you losing potential customers?",
  items: [
    { title: "People scroll past.", body: "The product is good, but the first three seconds of your reel never show why." },
    { title: "Someone else shows up.", body: "Nearby customers search Google and Maps for what you do and find a competitor first." },
    { title: "Clicks go nowhere.", body: "Your ads bring people to the website. The booking button is buried and nobody knows which clicks became enquiries." },
  ],
};

export const method = {
  title: "Six strings, one story.",
  sub: "We start with what customers need to do and choose the channels that help them do it.",
  steps: [
    { name: "Listen", body: "Learn how customers find you and what makes them choose you." },
    { name: "Plan", body: "Agree on the audience, offer, channels and measures of success." },
    { name: "Create", body: "Shape the story through copy, photography and film." },
    { name: "Build", body: "Connect the website, local listings and enquiry forms." },
    { name: "Amplify", body: "Reach customers through search, social posts and paid campaigns." },
    { name: "Optimise", body: "Review real enquiries with your team and decide what to improve next." },
  ],
};

// ---------------------------------------------------------------- standards
// Numbers about OUR work, not client results, so every one is something Skald controls.
// TODO(client): confirm each standard is one he will keep for every account.
export const numbers = {
  title: "Numbers we hold ourselves to.",
  sub: "Our production targets for monthly content plans. We agree timings for web and search projects separately.",
  items: [
    { value: "6", suffix: " in 1", label: "Crafts under one roof", note: "Shoot, edit, post, build, rank and grow" },
    { value: "30", suffix: " days", label: "Planned ahead", note: "Your calendar, approved before the month starts" },
    { value: "3", suffix: " hooks", label: "On every ad edit", note: "So the ads always have something to test" },
    { value: "48", suffix: "h", label: "Shoot to first cut", note: "Edits in your hands while the shoot is fresh" },
  ],
};

// ---------------------------------------------------------------- formats (what we make)
// TODO(client): drop a real reel or photo per format into /public/work/ and set `media`.
export const formats = [
  { title: "Reels", caption: "Short-form, hook-first", tone: "steel" as const },
  { title: "Brand films", caption: "The story, in two minutes", tone: "ink" as const },
  { title: "Product shoots", caption: "Food, fashion, product", tone: "copper" as const },
  { title: "Ad creatives", caption: "Cut for testing", tone: "parch" as const },
  { title: "Websites", caption: "From visit to booking", tone: "steel" as const },
  { title: "Search campaigns", caption: "From query to enquiry", tone: "ink" as const },
];

// ---------------------------------------------------------------- roster
// TODO(client): confirm how many brands he takes on at once.
export const roster = {
  title: "A small roster, on purpose.",
  sub: "We work with a handful of brands at a time. It's how a small studio delivers like a big agency.",
  points: [
    { title: "One crew, start to finish", body: "The people who plan your content are the people who shoot, cut and post it." },
    { title: "The founder on every account", body: "Strategy and creative direction come from the top, not a junior." },
    { title: "Results walked through live", body: "We show client work and numbers on the call, with the context they need." },
  ],
  button: "Check availability",
};

// ---------------------------------------------------------------- work (real case studies only)
export type Work = {
  slug: string;
  website?: string;
  cover?: string;
  client: string;
  industry: string;
  services: string[];
  headline: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote?: { approvedForWebsite: boolean; text: string; name: string; role: string };
  tone: "steel" | "ink" | "copper";
  sample: boolean;
};

// Add real case studies here as campaigns finish. Pages and cards appear automatically.
// Example shape:
// {
//   slug: "client-name", client: "Client name", industry: "Café chain", services: ["Shoot", "Post"],
//   headline: "...", summary: "...", challenge: "...", approach: ["..."],
//   results: [{ value: "+38%", label: "Weekday footfall" }],
//   quote: { approvedForWebsite: false, text: "...", name: "...", role: "..." }, tone: "copper", sample: false,
// },
export const work: Work[] = [{
  slug: "abhishta-agri-farm-stay",
  client: "Abhishta Agri Farm Stay",
  website: "https://www.abhishtaagrifarmstay.com/",
  cover: "/abhishta.webp",
  industry: "Hospitality",
  services: ["Build"],
  headline: "A countryside stay guests can explore before they book.",
  summary: "We built a website where guests can compare cottages, take a virtual tour and check availability directly with the farm.",
  challenge: "A family planning a weekend and a team organising an outing need different details. Both want to see the property before they enquire.",
  approach: [
    "Organised accommodation, experiences and group events into separate pages.",
    "Connected the gallery and 360° tour so visitors can explore the grounds.",
    "Placed WhatsApp availability links alongside the stay options.",
  ],
  results: [],
  tone: "steel",
  sample: false,
}];

// ---------------------------------------------------------------- testimonials (from real case studies)
export const testimonials = work.filter((w) => !w.sample && w.services.includes("Build") && w.quote?.approvedForWebsite).map((w) => ({ ...w.quote!, client: w.client, sample: w.sample }));

// ---------------------------------------------------------------- fit
// TODO(client): confirm the minimum commitment ("three months") and the not-a-fit list.
export const fit = {
  title: "Who we’re built for.",
  sub: "The brands we do our best work for, and the ones we’d point somewhere else.",
  yes: [
    "Brands with a product or place worth filming",
    "Local teams looking to reach customers on Google",
    "Businesses that want leads and sales, not just likes",
    "Brands launching a website or planning an ongoing campaign",
  ],
  no: [
    "Anyone looking for a one-off boosted post",
    "Brands that want follower counts bought, not earned",
    "Projects that need it all live by tomorrow",
  ],
  // TODO(client): confirm the industries he wants to target.
  industries: ["Cafés & restaurants", "Fashion & D2C", "Real estate", "Clinics & wellness", "Gyms & studios", "Founders & personal brands", "Hospitality", "Local retail"],
};

// ---------------------------------------------------------------- faq
// TODO(client): confirm each answer, especially content ownership and pricing model.
export const faq = {
  title: "Questions we get asked.",
  items: [
    { q: "Can we book just one service?", a: "Yes. Start with a website, a shoot, a Google Business Profile or a single campaign." },
    { q: "How long does SEO take?", a: "It depends on your starting point and competition. We track search visibility, clicks and enquiries over time." },
    { q: "What do you need from us?", a: "Your goals, existing brand assets and access to the accounts involved in your project." },
    { q: "Who owns the work?", a: "Your agreement sets out ownership after payment and any third-party licences." },
    { q: "How does pricing work?", a: "We quote websites and shoots per project. Ongoing SEO, social media and ads can be managed monthly. You pay Google and Meta directly for ad spend." },
    { q: "Can you work with our in-house team?", a: "Yes. We can shoot and edit for your team, or run strategy and ads while they post." },
  ],
};

// ---------------------------------------------------------------- about
export const about = {
  title: "We keep your story.",
  intro:
    "In the Norse world, a skald was the poet who travelled with kings and kept their stories alive. The sagas people still tell were first sung by skalds. We do the same job for brands, with cameras, editors and ad accounts instead of a lyre.",
  principles: [
    { title: "Story before format", body: "We decide what a brand is saying before we decide whether it’s a reel, a carousel or an ad." },
    { title: "One crew, one look", body: "Your website, social posts and search campaigns tell the same story." },
    { title: "Numbers, honestly", body: "We report on what turns into money, and we tell you when something isn’t working." },
    { title: "Fewer clients, more care", body: "We keep the roster small so every brand gets the whole crew, not a junior." },
  ],
  // TODO(client): real names, roles and photos. Drop photos in /public/team/.
  crew: [] as { name: string; role: string }[],
};

// ---------------------------------------------------------------- cta
// TODO(client): confirm the call is 30 minutes and the audit is free.
export const cta = {
  title: "Tell us your story.",
  sub: "A 30-minute call. We’ll look at your website, profiles and campaigns together and tell you what we’d change first. No pitch deck.",
  button: "Start a project",
  small: ["30 minutes", "Free audit", "No commitment"],
};
