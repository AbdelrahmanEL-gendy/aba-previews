import type { Tenant } from "./types";

// Facts read from beyondabatherapy.com on Dec 12 2026: home (about, team, steps, insurers), /contact,
// /general-4 (Referrals & Intake), /services-2 (Speech Therapy), /services-2-1 (Occupational Therapy),
// /services-2-2 (Therapies), /general-9 (Behavioral Therapy), /infinity-ecosystem, /events,
// /event-details/open-house, /code-of-ethics, /blog and its three posts.
// The three service pages are mostly Wix placeholder text, so the service descriptions below are
// our draft, written only from facts on their homepage, speech page and team bios.
// The site has no FAQ; the answers below restate facts from the pages above.
// Phone: (561) 821-7450 is in the footer of every page and on the intake page; the contact page
// alone shows (561) 881-6789.
// All photos are free Unsplash placeholders. Their own photos are 800px or smaller, and their
// team headshots are left out (circular badge artwork, and the client's imagery rule).

const t = (p: string) => `/t/beyond-aba/${p}`;

export const beyondAba: Tenant = {
  slug: "beyond-aba",
  name: "Beyond ABA",
  source: "https://www.beyondabatherapy.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 805, height: 427, alt: "Beyond ABA" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#1d3f9e",
    onBrand: "#ffffff",
    onBrandMuted: "#d6e0fb",
    brandDeep: "#2552c4",
    soft: "#eef3ff",
    accent: "#fcbc08",
    accentHover: "#ffcb3d",
    onAccent: "#121a2e",
    accentSoft: "#fff4d1",
    ink: "#121a2e",
    ink2: "#4a5468",
    line: "#dde4f2",
    deep: "#11235e",
    onDeepMuted: "#c5d1f3",
  },

  contact: {
    phone: "(561) 821-7450",
    phoneHref: "tel:+15618217450",
    email: "hello@beyondabatherapy.com",
    fax: "(561) 349-5215",
    address: ["2 Southwest 12th Avenue", "Boca Raton, FL 33486"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Therapies" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Our center" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Your child is capable of",
    highlight: "more",
    sub: "Behavioral (ABA), speech and occupational therapy from one trusted team, together under one roof in Boca Raton.",
    background: {
      src: t("hero-blocks.webp"),
      alt: "A father and his son building a tower of colorful sticks on the living room floor (placeholder photo)",
      position: "84% 40%",
      mobilePosition: "74% 30%",
    },
    finderTitle: "One center for all three therapies",
  },

  areas: [{ name: "Boca Raton" }],
  settings: [
    { icon: "pin", label: "At our center in Boca Raton" },
    { icon: "clock", label: "Monday to Friday, 8 a.m. to 4 p.m." },
  ],

  proofs: [
    { icon: "calendar", label: "No waitlist. We start finding your therapist right away" },
    { icon: "users", label: "ABA, speech and OT under one roof" },
    { icon: "award", label: "Board-certified therapists" },
    { icon: "shield", label: "Insurance benefits verified before your first visit" },
  ],

  approach: {
    title: "One trusted team, one clear plan",
    body: "We know how overwhelming it can be to find the right therapies for your child, and every day of waiting feels like a missed opportunity for growth. That's why we bring all the therapies your child needs together under one roof, so your child can succeed and you can breathe easier.",
    photo: { src: t("tutor-board.webp"), alt: "An older male tutor helping a young boy with his writing at a desk (placeholder photo)" },
    points: [
      ["Trusted therapists who care", "Our board-certified therapists use proven, up-to-date methods tailored to your child's goals, with continual training and close supervision."],
      ["All the services you need", "Behavioral, speech and occupational therapy in one location. No more driving across town or explaining your child's needs over and over."],
      ["A collaborative team", "Our therapists communicate regularly to align on goals and reinforce complementary skills, for a more consistent experience for your child."],
      ["No waitlist", "Start your intake, and we immediately begin finding the right therapist for your child."],
    ],
  },

  services: {
    title: "ABA, speech and occupational therapy in one place",
    intro: "Access some or all of our therapies at one nurturing, family-focused center in the heart of Boca Raton.",
    draft: true,
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "Behavioral therapy (ABA)",
        body: "Applied Behavior Analysis led by Board Certified Behavior Analysts, using proven, up-to-date methods tailored to your child's goals and coordinated with speech and occupational therapy.",
        photo: t("aba-blocks.webp"),
        alt: "A young boy fitting small colorful building bricks together (placeholder photo)",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Helping your child find their voice and connect",
        body: "Warm, individualized speech-language therapy that supports how your child communicates, coordinated with ABA and occupational therapy so every session reinforces the next.",
        photo: t("speech-reading.webp"),
        alt: "A father reading aloud from a book while his son writes at the table beside him (placeholder photo)",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Sensory integration and fine motor skills",
        body: "Occupational therapy from a licensed therapist who specializes in sensory integration, behavior strategies and fine motor development, for children with autism and other developmental needs.",
        photo: t("ot-crayon.webp"),
        alt: "A child's hand gripping a crayon to trace a maze on a worksheet (placeholder photo)",
      },
      {
        id: "family",
        short: "Family support",
        title: "Support for the whole family",
        body: "We guide you through every step of this journey, keep communication open and make sure your voice is heard, because supporting your whole family helps your child succeed.",
        photo: t("family-floor.webp"),
        alt: "A smiling father lying on the floor building a wooden track with his son (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "Three simple steps to get started",
    intro: "No phone tag and no runaround. A real member of our team follows up fast, and verifies your insurance benefits before you ever step in the door.",
    items: [
      { title: "Call us", body: "Call (561) 821-7450. Let's talk about the goals for your child and how we can help." },
      { title: "Schedule your child's intake", body: "Together, we'll create a personalized plan to match your child with the right strategies and therapists." },
      { title: "Watch your child grow", body: "Feel confident as you see your child grow with the right therapies." },
    ],
  },

  where: {
    title: "One center in the heart of Boca Raton",
    body: "All three therapies happen at one nurturing, family-focused center. We share a campus with Project Infinity School for neurodiverse learners.",
    office: {
      label: "Our center",
      lines: ["2 Southwest 12th Avenue", "Boca Raton, FL 33486"],
    },
    extra: "Office hours are Monday to Friday, 8 a.m. to 4 p.m.",
    photo: { src: t("where-puzzle.webp"), alt: "A young boy working on a jigsaw puzzle at a table (placeholder photo)" },
  },

  team: {
    title: "The team behind your child's care",
    intro: "Behavior analysts, a speech-language pathologist and an occupational therapist, working as one team with our cofounders.",
    people: [
      { name: "Carly Weinberg, M.S., M.Ed.", role: "Cofounder" },
      { name: "Jon Weinberg", role: "Cofounder and CEO" },
      { name: "Alissa Doyle, M.A., BCBA", role: "Board Certified Behavior Analyst" },
      { name: "Jamisyn Derks, BCBA", role: "Board Certified Behavior Analyst" },
      { name: "Rina Haham, M.A., CCC-SLP", role: "Speech-language pathologist" },
      { name: "Shelby Pawelek, M.S., OTR/L", role: "Occupational therapist" },
    ],
  },

  faqs: [
    {
      q: "Who do you work with?",
      a: "Children with autism, communication disorders, feeding challenges, sensory processing disorder, Down Syndrome and other neurodiverse conditions.",
    },
    {
      q: "What therapies do you offer?",
      a: "Behavioral therapy (ABA), speech therapy and occupational therapy. Your child can access some or all of them at our center, and our therapists communicate regularly to align on goals.",
    },
    {
      q: "Is there a waitlist?",
      a: "No. Once you start your intake, we immediately begin finding the right therapist for your child.",
    },
    {
      q: "Do you take insurance?",
      a: "We are contracted in-network with Aetna, Cigna, ComPsych, Evernorth, Florida Blue, Lucet, Optum and UnitedHealthcare, and we also offer private pay. Our team verifies your insurance benefits before your first visit, and we keep billing simple and transparent.",
    },
    {
      q: "Is Beyond ABA a school?",
      a: "No. Beyond ABA is an outpatient medical therapy provider. For families who want an academic setting, our affiliated program Project Infinity School offers academics and enrichment as a separate organization.",
    },
    {
      q: "How do we get started?",
      a: "Call (561) 821-7450, email hello@beyondabatherapy.com or send us your details below. A real member of our team takes it from there.",
    },
  ],

  start: {
    title: "Your child's growth starts here",
    body: "Tell us a little about your child and the therapies you're interested in. Our team will follow up fast and walk you through the next steps.",
    formTitle: "Request a call back",
    formIntro: "Leave your details and someone from our team will contact you shortly.",
  },

  footer: [
    ["Therapies", ["ABA therapy", "Speech therapy", "Occupational therapy", "Family support"]],
    ["Getting started", ["Referrals and intake", "For referring providers", "FAQ", "Contact us"]],
    ["About", ["About Beyond ABA", "Our team", "Events", "Blog"]],
  ],
  copyrightName: "Beyond ABA",
  previewNote: "All photos are placeholder stock images until we use your own.",
};
