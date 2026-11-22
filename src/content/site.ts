// Skald — every word on the site lives here.
//
// RULE: anything marked `sample: true` is placeholder content written to show the design.
// It renders with a small "Sample" tag. Replace it with the client's real numbers, clients
// and quotes, then set `sample: false` (or delete the item). Never ship invented results.

// ---------------------------------------------------------------- contact
// TODO(client): real email, phone/WhatsApp, Instagram, city.
export const CONTACT = {
  email: "hello@example.com" /* TODO(client): real address */,
  phone: "+91 00000 00000",
  whatsapp: "https://wa.me/910000000000",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  city: "Your city",
};

export const BRAND = {
  name: "Skald",
  tagline: ["Social media", "Strategy", "Story", "Growth"],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Method", href: "/#method" },
  { label: "About", href: "/about" },
];

// ---------------------------------------------------------------- hero
export const hero = {
  lineA: "Your brand,",
  lineB: "told",
  rotating: ["on film.", "every day.", "to buyers.", "at scale."],
  note: {
    before: "One crew to ",
    hl1: "shoot, edit, post",
    mid: " and run your Meta ads. We plan every frame around a story, not ",
    strike: "posting for the sake of it",
    after: ".",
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
    slug: "meta-ads",
    short: "Grow",
    title: "Meta ads",
    line: "Ads that earn back what they spend.",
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

// ---------------------------------------------------------------- problem
export const problem = {
  title: "Sound familiar?",
  sub: "You built something good. Online, it doesn’t look that way yet.",
  items: [
    { title: "You post, and nobody stops.", body: "The feed moves past you. Content without a hook or a story is just noise in someone’s thumb." },
    { title: "Five people, five looks.", body: "A photographer here, a freelancer editor there, an agency for ads. None of it looks like one brand." },
    { title: "Ads spend, sales don’t follow.", body: "Boosted posts and guesswork. Money goes out and nobody can tell you what came back." },
  ],
};

// ---------------------------------------------------------------- method (the lyre)
export const method = {
  title: "Six strings, one story.",
  sub: "Every account we run goes through the same method, from the first call to the ad that scales.",
  steps: [
    { name: "Listen", body: "A deep call and an audit of your brand, profiles, ads and competitors." },
    { name: "Script", body: "Strategy, content pillars, hooks and a calendar, approved before we shoot." },
    { name: "Shoot", body: "One focused production day that films weeks of content." },
    { name: "Cut", body: "Edits built for each platform, with hook variations for testing." },
    { name: "Post", body: "Scheduling, captions, community and a profile that looks the part." },
    { name: "Amplify", body: "Meta ads behind the content that works. Then we do it all again, better." },
  ],
};

// ---------------------------------------------------------------- standards
// Numbers about OUR work, not client results, so every one is something Skald controls.
// TODO(client): confirm each standard is one he will keep for every account.
export const numbers = {
  title: "Numbers we hold ourselves to.",
  sub: "Not promises about your growth. Promises about our work, kept on every account we run.",
  items: [
    { value: "4", suffix: " in 1", label: "Crafts under one roof", note: "Shoot, edit, post and ads" },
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
  { title: "Founder content", caption: "Faces people trust", tone: "steel" as const },
  { title: "Carousels", caption: "Saved, shared, swiped", tone: "ink" as const },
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
  client: string;
  industry: string;
  services: string[];
  headline: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string };
  tone: "steel" | "ink" | "copper";
  sample: boolean;
};

// Add real case studies here as campaigns finish. Pages and cards appear automatically.
// Example shape:
// {
//   slug: "client-name", client: "Client name", industry: "Café chain", services: ["Shoot", "Post"],
//   headline: "...", summary: "...", challenge: "...", approach: ["..."],
//   results: [{ value: "+38%", label: "Weekday footfall" }],
//   quote: { text: "...", name: "...", role: "..." }, tone: "copper", sample: false,
// },
export const work: Work[] = [];

// ---------------------------------------------------------------- testimonials (from real case studies)
export const testimonials = work.filter((w) => w.quote).map((w) => ({ ...w.quote!, client: w.client, sample: w.sample }));

// ---------------------------------------------------------------- fit
// TODO(client): confirm the minimum commitment ("three months") and the not-a-fit list.
export const fit = {
  title: "Who we’re built for.",
  sub: "The brands we do our best work for, and the ones we’d point somewhere else.",
  yes: [
    "Brands with a product or place worth filming",
    "Owners ready to show up on camera, or let their team",
    "Businesses that want leads and sales, not just likes",
    "Teams who can commit to at least three months",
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
    { q: "Do we have to take all four services?", a: "No. Most brands start with social media management and a monthly shoot, then add Meta ads once there’s content worth putting money behind. We’ll recommend a starting point on the first call." },
    { q: "How long until it starts working?", a: "Your profiles look different from the first month. Growth in followers, leads and sales builds over the first three months as we learn what your audience responds to." },
    { q: "What do you need from us?", a: "A kickoff call, access to your accounts, and a few hours on shoot days. After that we handle the planning, filming, editing, posting and ads." },
    { q: "Who owns the content?", a: "You do. Everything we shoot and edit for you is yours to use." },
    { q: "How does pricing work?", a: "Monthly retainers built around what you need, plus project pricing for one-off shoots. We send a clear proposal after the first call." },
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
    { title: "One crew, one look", body: "Strategy, shooting, editing, posting and ads under one roof, so it all looks like one brand." },
    { title: "Numbers, honestly", body: "We report on what turns into money, and we tell you when something isn’t working." },
    { title: "Fewer clients, more care", body: "We keep the roster small so every brand gets the whole crew, not a junior." },
  ],
  // TODO(client): real names, roles and photos. Drop photos in /public/team/.
  crew: [
    { name: "Founder name", role: "Founder & creative director", sample: false },
    { name: "Name", role: "Director of photography", sample: false },
    { name: "Name", role: "Lead editor", sample: false },
    { name: "Name", role: "Social media manager", sample: false },
    { name: "Name", role: "Performance marketer", sample: false },
  ],
};

// ---------------------------------------------------------------- cta
// TODO(client): confirm the call is 30 minutes and the audit is free.
export const cta = {
  title: "Tell us your story.",
  sub: "A 30-minute call. We’ll look at your profiles and ads together and tell you what we’d change first. No pitch deck.",
  button: "Start a project",
  small: ["30 minutes", "Free audit", "No commitment"],
};
