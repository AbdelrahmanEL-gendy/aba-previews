import type { Tenant } from "./types";

// Facts read from valcoraba.com on Dec 16 2026: home, /about-us, /our-services, /aba-therapy-in-savannah-ga,
// /center-based-aba-therapy-in-savannah-ga, /in-home-aba-therapy-in-savannah-ga,
// /school-based-aba-therapy-in-savannah-ga, /contact and /intake-form. Trinity Smith is named as Clinical
// Director by the signature block under the home page "About Us" text; the voice quote is from that block.
// Their site is a WordPress kids theme: the testimonials, FAQ page and team page are the theme's demo
// content (lorem ipsum, "Jane cooper, Art Teacher"), so there are no reviews, FAQ or team taken from them.
// Photos: the site's photography is stock (theme demo images, Freepik and Shutterstock), so it is not reused.
// The play gym photo ("valcor-park-1.png", uploaded Feb 2026, on their Savannah location page) is the one
// photo that appears to be their own. Every other photo is a free Unsplash placeholder, labelled in its alt.
// Insurers are the six named in the Health Insurance dropdown of their enrollment form.
// Full facts and photo log: aba-previews-src/valcor-aba/NOTES.md

const t = (p: string) => `/t/valcor-aba/${p}`;

export const valcorAba: Tenant = {
  slug: "valcor-aba",
  name: "Valcor ABA",
  source: "https://valcoraba.com",
  readOn: "Dec 16 2026",

  // Their own logo, with the heart set beside the wordmark so it reads at header size
  logo: { src: t("logo.png"), width: 820, height: 211, alt: "Valcor ABA, Bold Hearts, Bright Futures" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#015262",
    onBrand: "#ffffff",
    onBrandMuted: "#cfecec",
    brandDeep: "#015262",
    soft: "#e7f6f5",
    accent: "#86e8e1",
    accentHover: "#6fddd5",
    onAccent: "#013a45",
    accentSoft: "#e3faf8",
    ink: "#0f2a31",
    ink2: "#475f66",
    line: "#d3e6e7",
    deep: "#013a45",
    onDeepMuted: "#bcdcdf",
  },

  contact: {
    phone: "(912) 937-9599",
    phoneHref: "tel:+19129379599",
    email: "info@valcoraba.com",
    fax: "(912) 428-9797",
    address: ["6409 Abercorn St.", "Savannah, GA 31405"],
  },
  primaryAction: "Enroll today",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Locations" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their tagline: "Bold Hearts, Bright Futures"
    lead: "Bold hearts,",
    highlight: "bright futures",
    sub: "Personalized ABA therapy for children with autism in Savannah, GA, at our center on Abercorn Street, in your home and at school.",
    background: {
      src: t("hero-dad-blocks.jpg"),
      alt: "A father and his son building a tower of colorful sticks on the living room floor (placeholder photo)",
    },
    photos: [
      {
        src: t("boy-smile.jpg"),
        alt: "A smiling young boy in a white T-shirt (placeholder photo)",
        position: "center 35%",
      },
      {
        src: t("park.jpg"),
        alt: "The indoor play gym, with a climbing wall, a green slide, monkey bars and soft play mats",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Savannah and Chatham County" }],
  settings: [
    { icon: "pin", label: "At our Savannah center" },
    { icon: "home", label: "In your home" },
    { icon: "school", label: "At school" },
  ],

  // The four pillars under their home page hero, in their words
  proofs: [
    { icon: "users", label: "Family involvement in every program" },
    { icon: "home", label: "Flexible settings: center, home and school" },
    { icon: "award", label: "Rigorously trained, board certified therapists" },
    { icon: "sparkles", label: "Data-driven plans with measurable progress" },
  ],

  approach: {
    title: "Therapy built around your child",
    // First sentence from /about-us; the second condenses "The Valcor ABA Difference" on the same page
    body: "We empower children with autism to embrace their bold hearts and unlock bright futures. Every program is tailored to your child's individual needs, with open communication, measurable outcomes and your family involved at every step.",
    photo: {
      src: t("lego.jpg"),
      alt: "A boy sorting building bricks on a play mat, following a picture guide (placeholder photo)",
    },
    points: [
      ["Built around your child's strengths", "Each therapy program is personalized to your child's unique needs and celebrates what they already do well."],
      ["Center, home or school", "Flexible options for center-based and in-home ABA therapy in Savannah, and support during the school day."],
      ["Progress you can see", "Our team keeps communication open and tracks measurable outcomes, so you always know how your child is doing."],
      ["Families as partners", "Parents and caregivers receive guidance so progress continues beyond each session."],
    ],
  },

  values: {
    title: "Our core values in action",
    // "Name: line" pairs copied from /about-us
    items: [
      "Compassion: Every child and family is treated with empathy, respect, and understanding.",
      "Excellence: Our BCBAs, RBTs, and admin staff provide high-quality, research-driven care tailored to each child.",
      "Empowerment: We help children build confidence, independence, and resilience.",
    ],
  },

  where: {
    title: "At our center, in your home and at school",
    body: "Our Savannah center offers a structured, supportive space with dedicated play areas, individualized instruction and time with peers. We also bring therapy into homes across Savannah and work alongside teachers during the school day, serving families throughout Chatham County and nearby areas.",
    // "Place: detail" lines render as one row each
    office: {
      // The section eyebrow already says "Where we work", so the card gets its own label
      label: "Three places we help",
      lines: [
        "Savannah center: 6409 Abercorn St., Savannah, GA 31405",
        "In your home: Across Savannah and Chatham County",
        "At school: Alongside your child's teachers",
      ],
    },
    extra: "Open Monday to Friday, 9:00am to 5:00pm.",
  },

  services: {
    title: "Three ways we support your child",
    intro: "Center-based, in-home and school-based ABA therapy, each designed by a Board Certified Behavior Analyst around your child's goals.",
    draft: true,
    items: [
      {
        id: "center",
        short: "Center-based ABA",
        title: "Center-based ABA therapy",
        body: "Structure and support at our Savannah center: consistent routines, practice with peers, and school readiness skills like group activities, transitions and following instructions.",
        photo: t("center.jpg"),
        alt: "Three young children sitting on small chairs around a low table in a bright playroom (placeholder photo)",
      },
      {
        id: "home",
        short: "In-home ABA",
        title: "In-home ABA therapy",
        body: "Therapy where your child feels most secure, building daily routines like dressing, eating and brushing teeth, with parents and siblings taking part.",
        photo: t("home-reading.jpg"),
        alt: "A father and his son reading a book together on the sofa at home (placeholder photo)",
      },
      {
        id: "school",
        short: "School-based ABA",
        title: "School-based ABA therapy",
        body: "A trained therapist or RBT, supervised by a BCBA, supports your child through the school day with routines, transitions, behavior and friendships, shaped around IEP goals.",
        photo: t("school.jpg"),
        alt: "A young boy working with a small toy at a wooden table (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "How to get started",
    intro: "Enrolling your child takes a few simple steps, and our intake team guides you through each one.",
    items: [
      { title: "Contact our intake team", body: "Call us or send the enrollment form. Our staff follow up with any questions within 48 hours." },
      { title: "Send your documents", body: "Email or fax the autism diagnosis report, referral letter and insurance cards, plus your child's IEP if you have one." },
      { title: "We check your coverage", body: "Our team verifies your benefits and helps with any paperwork, so you can focus on your child." },
      { title: "Your child's plan", body: "A BCBA builds a personalized plan around your child's strengths, needs and goals." },
    ],
  },

  // From the home page "About Us" block, signed by Trinity Smith, Clinical Director
  voice: {
    quote: "Our dedicated team has been helping families build brighter futures since our founding, using proven techniques to foster skill development, communication, and independence.",
    name: "Trinity Smith",
    role: "Clinical Director",
  },

  order: ["proofs", "values", "approach", "where", "services", "how", "voice", "faq", "start"],

  faqs: [
    {
      q: "What is center-based ABA therapy?",
      a: "Center-based therapy takes place at our Savannah ABA center, where children work with trained therapists under the supervision of a Board Certified Behavior Analyst. The setting mirrors classroom and social environments, which suits children who benefit from consistency, routine and time with peers.",
    },
    {
      q: "Can therapy happen at home?",
      a: "Yes. We provide in-home ABA therapy across Savannah. A BCBA designs a personalized plan, and sessions happen where your child feels most secure, which is especially helpful for daily routines such as dressing, eating and following household rules.",
    },
    {
      q: "Do you work with my child's school?",
      a: "Yes. A trained therapist or Registered Behavior Technician, supervised by a BCBA, works with your child during the school day, and our therapists collaborate with teachers and staff. Plans are designed to fit your child's IEP goals.",
    },
    {
      q: "What will my child work on?",
      a: "Goals are tailored to each child, and commonly include communication, social interaction and play, emotional regulation, daily living skills like eating independently and dressing, and early academic readiness.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We accept a wide range of health insurance plans, including most major commercial carriers and Medicaid. Our team can verify your benefits and help with any paperwork. Please contact us to confirm your plan is covered.",
    },
    {
      q: "What documents do I need?",
      a: "Please email or fax your child's autism diagnosis report, a referral letter and your insurance cards with the intake and consent form. An IEP is optional.",
    },
    {
      q: "How soon will I hear back?",
      a: "Our staff follow up with any questions within 48 hours. Services are offered on a first-come, first-served basis and depend on therapist availability in your location.",
    },
  ],

  start: {
    title: "Enroll your child in ABA therapy",
    body: "Tell us a little about your child, and our intake team will follow up within 48 hours to answer your questions and talk through next steps.",
    formTitle: "Enroll today",
    formIntro: "Send your details and our intake team will be in touch.",
  },

  footer: [
    ["Services", ["Center-based ABA", "In-home ABA", "School-based ABA"]],
    ["Locations", ["Savannah and Chatham County"]],
    ["Valcor ABA", ["Our approach", "FAQ", "Contact"]],
  ],
  copyrightName: "Valcor ABA",

  // The Health Insurance options on their enrollment form (home and Savannah pages); the Savannah page adds
  // "most major commercial insurance carriers and Medicaid". Their site shows no insurer logos. Short names keep the wordmarks inside their cells on a phone; the note spells them out.
  insurance: {
    title: "Health insurance coverage",
    intro: "We accept a wide range of health insurance plans, including most major commercial carriers and Medicaid, and our team can verify your benefits for you.",
    items: [
      { name: "UHC" },
      { name: "Medicaid" },
      { name: "Cigna" },
      { name: "Aetna" },
      { name: "Blue Cross" },
      { name: "Tricare" },
    ],
    note: "The plans on our enrollment form are United Healthcare, Medicaid, Cigna, Aetna, Blue Cross Blue Shield and Tricare. Contact us to confirm your plan is covered.",
  },
  // Linked in their site header and footer
  socials: [
    { network: "instagram", href: "https://www.instagram.com/valcoraba/" },
    { network: "facebook", href: "https://www.facebook.com/valcoraba" },
    { network: "youtube", href: "https://www.youtube.com/@ValcorABA" },
  ],
  previewNote:
    "Photos marked as placeholders are free stock images, ready to be swapped for photos of your own center and team. The play gym photo is from your current site.",
};
