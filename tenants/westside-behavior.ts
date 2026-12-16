import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from westsidebehaviortherapy.com (WordPress + Beaver Builder), the Beaverton,
// Oregon practice's own site: home, /aba-therapy-beaverton, /about-us, /early-intervention-aba-therapy,
// /meet-our-team, /the-process, /enroll, /insurance, /frequently-asked-questions and /contact-us. Every fact
// and photo is logged with its page URL in aba-previews-src/westside-behavior/NOTES.md.
// Photos: the founder and team headshots are their own (Meet Our Team). The activity photos are the images
// already on their site and in its media library (their recent illustrative classroom images and older stock);
// none of their own center exists on the site. The BBB seal and BACB emblem are the ones in their footer.
// The team grid shows the five clinical leads with bios; Kelsey leads the story instead (one photo per person
// once). The eleven behavior technicians and the business manager are named in the team intro.
// The site publishes no reviews or testimonials, so there is no reviews section.
// Logo: their own 400dpiLogoCropped.png (transparent), trimmed. Colours: the blue and orange puzzle pieces of
// the logo, deepened where text sits on them.

const t = (p: string) => `/t/westside-behavior/${p}`;

export const westsideBehavior: Tenant = {
  slug: "westside-behavior",
  name: "Westside Behavior Therapy",
  source: "https://westsidebehaviortherapy.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 900, height: 321, alt: "Westside Behavior Therapy" },
  motif: "plain",
  font: "lexend",
  theme: {
    brand: "#16466e",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe2f3",
    brandDeep: "#1c659e",
    soft: "#e6f2fb",
    accent: "#f39a3a",
    accentHover: "#e9871f",
    onAccent: "#2a1505",
    accentSoft: "#fdebd6",
    ink: "#14263a",
    ink2: "#475a6c",
    line: "#d6e3ee",
    deep: "#0e2f4b",
    onDeepMuted: "#b6cbe0",
  },

  contact: {
    phone: "(503) 747-2587",
    phoneHref: "tel:+15037472587",
    email: "contact@westsidebehaviortherapy.com",
    fax: "(503) 746-6323",
    address: ["1800 NW 169th Pl, Ste. C100", "Beaverton, OR 97006"],
  },
  primaryAction: "Request enrollment",

  nav: [
    { href: "#services", label: "Our program" },
    { href: "#where", label: "Our center" },
    { href: "#team", label: "Team" },
    { href: "#insurance", label: "Insurance" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their homepage headline: "A Place to Learn and Grow, One Step at a Time"
    lead: "A place to",
    highlight: "learn and grow",
    sub: "Center-based early intervention ABA for young children with autism in Beaverton, locally owned and operated since 2015. Now enrolling, with no waitlist.",
    background: {
      src: t("hero.jpg"),
      alt: "A laughing boy stacking colorful blocks at a table while his therapist cheers him on",
      position: "88% 50%",
    },
    photos: [
      { src: t("hero-tunnel.jpg"), alt: "A smiling boy crawling through a blue play tunnel", position: "50% 45%" },
      { src: t("hero-high-five.jpg"), alt: "A girl giving her therapist a high five in a bright classroom", position: "40% 40%" },
    ],
    finderTitle: "Serving families across Portland's west side",
  },

  // /early-intervention-aba-therapy, "Serving Families Throughout the Portland Metro Area"
  areas: [
    { name: "Beaverton" },
    { name: "Hillsboro" },
    { name: "Portland" },
    { name: "Tigard" },
    { name: "Forest Grove" },
    { name: "North Plains" },
  ],
  settings: [
    { icon: "pin", label: "At our Beaverton center" },
    { icon: "clock", label: "Morning or afternoon" },
    { icon: "calendar", label: "Monday to Friday" },
  ],

  proofs: [
    { icon: "calendar", label: "Now enrolling, no waitlist" },
    { icon: "heart", label: "Locally owned since 2015" },
    { icon: "users", label: "One-on-one with a dedicated technician" },
    { icon: "award", label: "Every plan overseen by a BCBA" },
  ],

  // Footer of every page: the BBB seal (A+, accredited since Apr 2019) and the BACB emblem
  badges: [
    { name: "BBB Accredited Business", logo: t("badge-bbb.png"), detail: "Rated A+ by the Better Business Bureau" },
    { name: "Board Certified Behavior Analysts", logo: t("badge-bacb.png"), detail: "Clinical plans led by BACB-certified BCBAs" },
  ],

  // Home "Our Approach to ABA Therapy"; About "What Makes Westside Different"
  approach: {
    title: "What makes Westside different",
    body: "Every child learns differently. Our early intervention program combines evidence-based ABA with play, peer interaction and everyday learning, so children develop meaningful skills at their own pace.",
    photo: { src: t("approach-rings.jpg"), alt: "A young boy stacking rainbow rings at a classroom table" },
    points: [
      ["Child-centered plans", "Our BCBAs build each treatment plan on your child's strengths, needs, interests and family priorities, and keep adapting it as they learn and grow."],
      ["Peer interaction", "Our center-based setting creates natural chances to practice communication, play, social interaction and independence alongside other children."],
      ["Family collaboration", "Parents and caregivers are essential partners. Regular meetings, ongoing communication and shared goal-setting carry skills beyond the center."],
      ["A team that cares", "Children feel welcomed and supported, families feel heard, and our team approaches every interaction with compassion, patience and respect."],
    ],
  },

  services: {
    layout: "grid",
    // /early-intervention-aba-therapy and /aba-therapy-beaverton, "Skills We Help Children Develop"
    title: "Our early intervention program",
    intro: "Children attend a morning or afternoon session for 20 hours of ABA a week, learning through structured teaching, play, peer interaction and everyday routines.",
    items: [
      {
        id: "sessions",
        short: "Morning or afternoon sessions",
        title: "A morning or afternoon session",
        body: "Children come from 8:00 to 11:50 AM or from 1:00 to 4:50 PM, for 20 hours of ABA each week. A steady schedule gives repeated practice and leaves time for family life outside the center.",
        photo: t("svc-program.jpg"),
        alt: "A boy and a girl building a block tower together on a classroom table",
      },
      {
        id: "one-on-one",
        short: "One-on-one therapy",
        title: "One-on-one, every day",
        body: "Every child works with their own dedicated behavior technician, on a treatment plan written and overseen by a Board Certified Behavior Analyst and adjusted as they progress.",
        photo: t("svc-one-on-one.jpg"),
        alt: "A therapist kneeling beside a laughing girl who is balancing on a big blue therapy ball",
      },
      {
        id: "peers",
        short: "Play and peers",
        title: "Play and peer interaction",
        body: "Children practice sharing, turn-taking, cooperative play and starting interactions alongside peers of similar ages, with their own technician right beside them.",
        photo: t("svc-peers.jpg"),
        alt: "A group of young children doing a colorful paper craft together at a low table",
      },
      {
        id: "communication",
        short: "Communication",
        title: "Communication and language",
        body: "We help children express wants, needs and feelings, using spoken language or AAC when appropriate, and we can work with your child's speech therapist.",
        photo: t("svc-communication.jpg"),
        alt: "A little girl in a pink top reaching for a small toy her therapist holds out",
      },
      {
        id: "school",
        short: "School readiness",
        title: "Ready for school",
        body: "Following classroom routines, joining group activities and moving between tasks, so the step into preschool or kindergarten feels familiar.",
        photo: t("svc-school.jpg"),
        alt: "A teacher reading a book with a young girl at a classroom table",
      },
      {
        id: "family",
        short: "Parent meetings",
        title: "Parent meetings twice a month",
        body: "You meet your child's clinical team at least twice a month to review progress, talk through concerns and find ways to support skills at home.",
        photo: t("svc-family.jpg"),
        alt: "A therapist with a clipboard talking with a smiling parent at a table",
      },
    ],
  },

  // /the-process, "Getting Started at Westside" (the last two steps joined)
  steps: {
    title: "Getting started at Westside",
    intro: "From your first inquiry to your child's first day, our team will guide you every step of the way.",
    items: [
      { title: "Request enrollment", body: "Tell us about your child and your family's needs online. Our team will contact you within 24 to 48 hours to discuss next steps." },
      { title: "Intake paperwork", body: "We guide you through intake and collect what we need, including a copy of your child's autism diagnostic evaluation report." },
      { title: "Insurance authorization", body: "We work with your insurance provider on any authorization needed for the initial ABA assessment, and keep you informed throughout." },
      { title: "The initial assessment", body: "A Board Certified Behavior Analyst meets you and your child to learn about their strengths, needs and your family's priorities." },
      { title: "A treatment plan", body: "Your child's BCBA writes an individualized plan with goals tailored to them, plus recommendations for the frequency and duration of services." },
      { title: "Your child's first day", body: "Once any approvals are in, we finalize the schedule together, and your child begins in our welcoming, center-based program." },
    ],
  },

  where: {
    title: "One welcoming center in Beaverton",
    body: "Our center sits in Beaverton, near the Hillsboro and Portland city boundaries. Therapy happens only at the center, so families from across Portland's west side travel to us for scheduled sessions.",
    office: { label: "Westside Behavior Therapy", lines: ["1800 NW 169th Place, Ste. C100", "Beaverton, OR 97006", "Monday to Friday, 8:00 AM to 5:00 PM"] },
    extra: "Want to see the center before you enroll? Ask us for a center tour or an informational meeting.",
  },

  // About Us and Kelsey Townsend's bio on Meet Our Team
  story: {
    eyebrow: "Our story",
    title: "Locally owned since 2015",
    paragraphs: [
      "Kelsey Townsend founded Westside Behavior Therapy in 2015 with a commitment to high-quality, individualized ABA for children and families. A BCBA and Licensed Behavior Analyst, she earned her Master of Education in ABA from Arizona State University and specializes in early intervention.",
      "We believe every child deserves to be understood, supported, and celebrated for who they are. Our approach combines compassionate teaching, play, peer interaction and close collaboration with families.",
      "As a locally owned practice, we are committed to lasting relationships with the families we serve, in a place where children feel safe, families feel supported, and progress is celebrated every step of the way.",
    ],
    photo: { src: t("team-kelsey.jpg"), alt: "Kelsey Townsend, founder of Westside Behavior Therapy", caption: "Kelsey Townsend, founder", position: "50% 28%" },
    signoff: {
      name: "Kelsey Townsend, M.Ed., BCBA, LBA",
      role: "Executive Director and Founder, and a member of the Oregon Association for Behavior Analysis Public Policy and Leadership Committees",
    },
  },

  // Home, "Our Mission"
  voice: {
    quote: "Our mission is to make a meaningful, positive difference in the lives of young children with autism and their families through compassionate, individualized, evidence-based ABA therapy.",
    name: "Westside Behavior Therapy",
    role: "our mission",
  },

  // Meet Our Team. Bios trimmed to the same length from each person's own entry.
  team: {
    title: "Meet the Westside team",
    intro: "The BCBAs and lead technicians who guide each child's day, alongside founder Kelsey Townsend, eleven more behavior technicians and our strategic business manager, Will Townsend.",
    style: "portrait",
    people: [
      {
        name: "Melissa Pollard",
        role: "Clinical Team Supervisor, M.Ed., BCBA, LBA",
        photo: t("team-melissa.jpg"),
        bio: "Joined Westside in 2016 after working with at-risk adolescents in residential treatment. Master of Education with an ABA emphasis from Arizona State. Loves mentoring staff.",
      },
      {
        name: "Julia Linton",
        role: "Clinical Team Supervisor, M.A., BCBA, LBA",
        photo: t("team-julia.jpg"),
        bio: "Joined in 2021 and grew from behavior technician to trainer, lead technician and BCBA, with a Master of Arts in Behavior Analysis Practice from Florida Tech.",
      },
      {
        name: "Hannah Burford",
        role: "Clinical Team Supervisor, M.A., BCBA, LBA",
        photo: t("team-hannah.jpg"),
        bio: "Came to Portland in 2017 for Portland State University and joined Westside in 2022, where she earned her master's and BCBA. Committed to family advocacy.",
      },
      {
        name: "Rachel Sandin",
        role: "Lead Behavior Technician, B.S., RBAI",
        photo: t("team-rachel.jpg"),
        bio: "More than a decade in child development and education, from young learners to middle school classrooms. Joined in 2022 and plans to become a BCBA.",
      },
      {
        name: "Faythe Tokonitz",
        role: "Lead Behavior Technician, B.S., RBAI",
        photo: t("team-faythe.jpg"),
        bio: "Born and raised in Portland, she found her love of teaching in local theater. Joined in 2024 and is studying for her Master of Science in ABA.",
      },
    ],
  },

  // Core Values on the homepage
  values: {
    title: "Our core values",
    items: [
      "Ethics, integrity and data-driven practices",
      "Accountability, trust and reliability",
      "Compassion, connection, authenticity, care and safety",
      "Support, collaboration and advocacy",
      "Quality, dedication and creative problem-solving",
    ],
  },

  // /insurance, "In-Network Insurance Plans" (names only; the site shows no logos)
  insurance: {
    title: "Insurance plans we accept",
    intro: "We work with commercial plans and Oregon Health Plan providers, and we help with benefits verification and the authorizations for assessment and ongoing treatment.",
    items: [
      { name: "Aetna" },
      { name: "Blue Cross Blue Shield" },
      { name: "BridgeSpan Health" },
      { name: "CareOregon" },
      { name: "First Choice Health" },
      { name: "Health Share of Oregon" },
      { name: "Kaiser Permanente" },
      { name: "Managed Health Network (MHN)" },
      { name: "Moda Health" },
      { name: "Optum Behavioral Health" },
      { name: "Oregon Health Plan (OHP)" },
      { name: "PacificSource Health Plans" },
      { name: "Providence Health Plan" },
      { name: "UMR" },
      { name: "UnitedHealthcare" },
    ],
    note: "Out-of-network benefits may also work with Cigna, Trillium Community Health Plan and Yamhill Community Care, and private pay may be considered. Coverage varies by plan, so ask us to check yours.",
  },

  // Footer icons on every page, plus the Google Maps link in the footer
  socials: [
    { network: "facebook", href: "https://www.facebook.com/westsidebt" },
    { network: "instagram", href: "https://instagram.com/westsidebt" },
    { network: "linkedin", href: "https://www.linkedin.com/company/westside-behavior-therapy" },
    { network: "google", href: "https://www.google.com/maps/place/Westside+Behavior+Therapy/@45.532117,-122.853877,17z" },
  ],

  order: ["proofs", "services", "where", "approach", "story", "voice", "team", "how", "values", "start", "faq"],

  faqs: [
    {
      q: "What ages does Westside serve?",
      a: "We specialize in early intervention and primarily accept new clients through age six. Children already in our program may continue beyond that age when our center-based environment remains clinically appropriate, and older children may be considered individually.",
    },
    {
      q: "Is there a waitlist right now?",
      a: "No. We currently have openings for new clients, with no waitlist. Every enrollment request is reviewed individually to make sure our center-based program is a good fit for your child.",
    },
    {
      q: "Does my child need an autism diagnosis?",
      a: "For insurance-funded therapy, yes. Most insurers require a medical diagnosis of Autism Spectrum Disorder to authorize ABA, and an educational eligibility determination alone usually is not enough. Private-pay services do not require a medical diagnosis.",
    },
    {
      q: "What are your therapy hours?",
      a: "We are open Monday through Friday, 8:00 AM to 5:00 PM, with a morning session from 8:00 to 11:50 AM and an afternoon session from 1:00 to 4:50 PM. We do not offer after-school, evening, weekend or in-home therapy.",
    },
    {
      q: "Can school-aged children attend?",
      a: "Yes. Many children go to school in the morning and come to Westside for the afternoon session. This may mean adjusting the school schedule, which families coordinate with their child's IEP team.",
    },
    {
      q: "How many hours of therapy will my child need?",
      a: "It depends on your child. Westside provides comprehensive ABA, 20 hours a week, for children whose clinical needs support that level of care. Children who would benefit from fewer hours may be better served by a provider offering targeted ABA.",
    },
    {
      q: "How involved are parents?",
      a: "Very. We schedule parent meetings at least twice a month to review goals, discuss progress and help you support your child's skills at home, and you can contact your child's BCBA with questions as they come up.",
    },
    {
      q: "Do you accept private pay?",
      a: "Yes, we may consider private-pay arrangements for families who prefer not to use insurance. Every child still needs to meet our clinical eligibility criteria, so please contact our team to talk through options and costs.",
    },
  ],

  start: {
    title: "Start your child's enrollment",
    body: "Tell us a little about your child and our team will typically be in touch within 24 to 48 hours. Prefer to see us first? Ask for a center tour or an informational meeting.",
    formTitle: "Request enrollment",
    formIntro: "Share your details and we will explain the next steps and answer your questions.",
  },

  footer: [
    ["Program", ["Morning or afternoon sessions", "One-on-one therapy", "Communication", "School readiness"]],
    ["Families", ["Service areas", "Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "Westside Behavior Therapy, LLC",
  previewNote: "The team headshots, logo, badges and words are your own. The activity photos are the images already on your current site, until we use photos of your own center.",
};
