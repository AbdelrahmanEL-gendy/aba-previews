import type { Tenant } from "./types";

// Facts read from amazeaba.com on Dec 12 2026: home, /about-us (values, "Be Amazed", BCBA bios),
// /services, /in-home-aba, /our-process, /faqs, /insurance-coverage, /locations, /contact-us,
// /careers and the four state pages (/aba-therapy-in-virginia, -maryland, -georgia, -north-carolina).
// Phone: the header and footer show 855-613-2025 (used here). The homepage "Contact Us" button dials
// 855-425-4003 and the floating "Call" button on every page dials 470-203-9984.
// Insurance verification: the homepage, the process steps and the Maryland page say within 24 hours;
// the FAQ page says 48 hours. 24 hours is used here.
// Photos: the only photos that are genuinely theirs are the BCBA headshots on /about-us (400px squares)
// and the logo. Every other image on their site is an iStock file (licensed to them, not to us), so the
// hero, the service cards and the approach photo are Unsplash placeholders:
// hero 1554234742-92481f1e2e9a (mirrored), in-home 1758687126090-2d27aa6d69be,
// school 1588072432836-e10032774350, community 1561078284-335c73f8c819,
// consultations 1758687126482-4b4b35926f33, social skills 1777056491418-d4ff81a4ad92,
// approach 1759678444870-1f09f0d9e688.
// Service descriptions are condensed from their state pages for them to review.

const t = (p: string) => `/t/amaze-aba/${p}`;

export const amazeAba: Tenant = {
  slug: "amaze-aba",
  name: "Amaze ABA",
  source: "https://amazeaba.com",
  readOn: "Dec 12 2026",

  // Blue lettering with the kite mark, transparent PNG: light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 480, height: 114, alt: "Amaze ABA Therapy" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#1955a6",
    onBrand: "#ffffff",
    onBrandMuted: "#dbe6f7",
    brandDeep: "#1955a6",
    soft: "#eef3fb",
    accent: "#f4cc06",
    accentHover: "#ffd83a",
    onAccent: "#13254a",
    accentSoft: "#fef6d3",
    ink: "#14213d",
    ink2: "#4a5670",
    line: "#dbe3f0",
    deep: "#0f2f63",
    onDeepMuted: "#c3d3ee",
  },

  contact: {
    phone: "855-613-2025",
    phoneHref: "tel:+18556132025",
    email: "info@amazeaba.com",
    fax: "470-749-8872",
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our BCBAs" },
    { href: "#how", label: "Our process" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Be amazed at what",
    highlight: "your child",
    tail: "can do",
    sub: "Compassionate, evidence-based ABA therapy in your home, for children with autism in Virginia, Maryland, Georgia and North Carolina. Medicaid accepted, and no waitlist.",
    background: {
      src: t("hero-kite.jpg"),
      alt: "A boy in a cap and sunglasses flying a kite in a sky full of kites (placeholder photo)",
      position: "80% 30%",
      mobilePosition: "82% 30%",
    },
    finderTitle: "Where we bring ABA therapy home",
  },

  areas: [{ name: "Virginia" }, { name: "Maryland" }, { name: "Georgia" }, { name: "North Carolina" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "shield", label: "Medicaid and most major insurance accepted" },
    { icon: "calendar", label: "No waitlist, with a quick intake" },
    { icon: "clock", label: "Sessions scheduled around your family, not ours" },
    { icon: "users", label: "Children from 24 months to 21 years" },
  ],

  services: {
    title: "ABA therapy where your child feels at home",
    intro: "Therapy takes place in your child's natural environment: at home, at school and out in the community. Each child begins on a different level, and we set goals to help them reach their full potential.",
    draft: true,
    layout: "stack",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA therapy",
        body: "One-on-one therapy in a familiar place, where your child builds communication, behavior and daily living skills, with parents, siblings and family members part of the learning.",
        photo: t("svc-in-home.jpg"),
        alt: "A father and his young son arm wrestling and laughing on the living room floor (placeholder photo)",
      },
      {
        id: "school",
        short: "School-based ABA",
        title: "School-based ABA therapy",
        body: "We partner with educators on personalized strategies that build focus, improve peer interactions and support your child's success in the classroom.",
        photo: t("svc-school.jpg"),
        alt: "A boy in glasses working on a worksheet at his classroom table (placeholder photo)",
      },
      {
        id: "community",
        short: "Community-based ABA",
        title: "Community-based ABA therapy",
        body: "Real-world practice, from socializing at the park to building independence in everyday tasks like shopping or dining out.",
        photo: t("svc-community.jpg"),
        alt: "A father watching his small son splash in a public fountain on a sunny day (placeholder photo)",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Practice with peers on interaction, turn-taking, play skills and perspective taking, the social goals that carry over into school and friendships.",
        photo: t("svc-social.jpg"),
        alt: "Young children sitting together on small chairs around a low table (placeholder photo)",
      },
      {
        id: "consultations",
        short: "Family and school consultations",
        title: "Consultations for families and schools",
        body: "Practical guidance for parents, caregivers and teachers, so the strategies that work in therapy are reinforced across every part of your child's day.",
        photo: t("svc-consult.jpg"),
        alt: "A father and son working side by side at a table at home (placeholder photo)",
      },
    ],
  },

  team: {
    title: "Meet some of our BCBAs",
    intro: "Board Certified Behavior Analysts who lead your child's in-home assessment and treatment plan, and who never treat your child as a case.",
    style: "portrait",
    people: [
      {
        name: "Lindsey Knopf, BCBA",
        role: "Board Certified Behavior Analyst",
        photo: t("lindsey-knopf.jpg"),
        alt: "Lindsey Knopf, BCBA",
        bio: "A BCBA since 2012 who grew up in Savannah, with experience in centers, homes, schools, the community and telehealth, working with children from 18 months to 20 years old.",
      },
      {
        name: "Lynn Sparling, BCBA",
        role: "Clinical Supervisor, Savannah region",
        photo: t("lynn-sparling.jpg"),
        alt: "Lynn Sparling, BCBA",
        bio: "A BCBA since 2016 and the proud mother of two daughters diagnosed with autism, now both college graduates. Helping her daughters is what led her into the field.",
      },
      {
        name: "Stacie Dizzley, BCBA",
        role: "Board Certified Behavior Analyst",
        photo: t("stacie-dizzley.jpg"),
        alt: "Stacie Dizzley, BCBA",
        bio: "Twelve years in ABA, starting as an RBT and knowing instantly it was her calling. A proud mom and military wife who goes crabbing with her family on weekends.",
      },
      {
        name: "Donta Hallmon, BCBA",
        role: "Board Certified Behavior Analyst",
        photo: t("donta-hallmon.jpg"),
        alt: "Donta Hallmon, BCBA",
      },
    ],
  },

  approach: {
    title: "Hearts-all-in: genuine, compassionate care",
    body: "We meet your child and your family where you are. We listen, gaining a deep understanding of your struggles, goals and dreams, and then build a strong program to achieve them. When any of our staff walks into a home, we give it our all.",
    photo: {
      src: t("approach-puzzle.jpg"),
      alt: "A toddler playing on the living room carpet at home (placeholder photo)",
    },
    points: [
      ["Organized", "Structured systems give you consistent, reliable care."],
      ["Communicative", "Regular progress reports and assessments keep you in the loop, and we return calls within 24 hours."],
      ["Professional", "Tiered supervision and continuing education, from Paras to BCBAs, including RBT certification."],
      ["Collaborative", "We work with your child's whole team, from speech and occupational therapists to teachers and school counselors."],
    ],
  },

  steps: {
    title: "A simple, streamlined intake",
    intro: "We handle every conversation with your insurance company. From first contact, care usually begins within 4 to 6 weeks.",
    items: [
      { title: "Contact us", body: "Fill out our intake form or call 855-613-2025. We'll reach out to get the details we need." },
      { title: "We verify coverage", body: "Within 24 hours of receiving your intake application, we contact your insurance company to verify coverage." },
      { title: "In-home assessment", body: "Once your insurance authorizes it, one of our friendly BCBAs visits your home to assess play, social, communication and daily living skills." },
      { title: "Therapy begins", body: "Your BCBA builds a treatment plan with you. Once it's approved, your child's care team starts working toward their goals." },
    ],
  },

  where: {
    title: "In-home ABA across four states",
    body: "Our therapists come to your home, so your child gets expert, individualized care where they feel most comfortable, including in small towns and rural communities.",
    extra: "Georgia: Atlanta, Marietta, Alpharetta and Roswell, Savannah, Augusta. Maryland: Baltimore, Rockville and Silver Spring, Bowie, Annapolis, Frederick. Virginia: Fairfax, Richmond, Virginia Beach, Chesapeake, Roanoke. North Carolina: Charlotte, Raleigh and Durham, Greensboro, Fayetteville, Wilmington.",
  },

  order: ["proofs", "services", "team", "approach", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "I've just received my child's diagnosis. What do I do first?",
      a: "Contact us. Our intake process is simple and straightforward, and we'll walk you through it and help you every step of the way.",
    },
    {
      q: "Do I need to get authorization from my insurance company?",
      a: "No. We handle all insurance company interactions to make sure you receive the right authorizations and care.",
    },
    {
      q: "What insurance do you accept?",
      a: "We accept Medicaid and most major insurance plans, including CareFirst BlueCross BlueShield and Aetna in Maryland, NC Medicaid and Tailored Plans in North Carolina, and Georgia Families plans in Georgia. Don't see your plan? We're happy to work with your carrier to become an in-network provider.",
    },
    {
      q: "How long until my child begins receiving care?",
      a: "From initial contact, care usually begins within 4 to 6 weeks. We get your insurance authorization, complete the assessment, then match your child with a BCBA and an RBT based on your schedule and family needs.",
    },
    {
      q: "What ages do you work with?",
      a: "We work with children from 24 months to 21 years of age.",
    },
    {
      q: "What happens during the assessment?",
      a: "A BCBA meets you and your child at home and assesses skills across play, social, communication, daily living and behavior, then creates a customized treatment plan and explains the goals with you.",
    },
    {
      q: "How will I know my child is making progress?",
      a: "You'll receive regular updates and progress reports, and we're always here to answer questions. It's important to celebrate every achievement along the way.",
    },
    {
      q: "Do you work with my child's other providers?",
      a: "Yes. We believe in a whole-child approach and are happy to talk with your child's speech therapists, occupational therapists, school counselors and teachers.",
    },
  ],

  start: {
    title: "Your child deserves the best",
    body: "The earlier you begin ABA therapy, the greater the chance for success. Tell us a little about your child, and our team will start your intake.",
    formTitle: "Get started",
    formIntro: "Leave your details and someone from our team will get back to you as soon as possible.",
  },

  footer: [
    ["Services", ["In-home ABA", "School-based ABA", "Community-based ABA", "Social skills groups", "Family and school consultations"]],
    ["Families", ["Our process", "Insurance", "FAQ", "About autism", "Contact us"]],
    ["About", ["About us", "Our team", "Locations", "Careers", "Blog"]],
  ],
  copyrightName: "Amaze ABA",
  previewNote:
    "Your own photos: the four BCBA headshots and your logo. The opening photo, the service photos and the approach photo are placeholder stock photos, because the photos on your current site are licensed stock images.",
};
