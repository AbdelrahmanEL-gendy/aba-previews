import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from improveddynamicsaba.com (WordPress + Elementor), the McLean, Virginia practice's own
// site: home, /about-us, /services, /clinics, /locations, /social-skills-groups, /tutoring-and-coaching, /careers,
// /contact and /blog. Every fact and photo is logged with its page URL in aba-previews-src/improved-dynamics-aba/NOTES.md.
// Founder: /about-us reads "founded by Gabrielle Banish, BCBA" (the name is split across two bold tags in the HTML,
// which is why it can look broken in some text extractions; it is not masked).
// Photos: every photo on their site is stock (Depositphotos files and cut-out images); the page uses those same
// images and never the dummy.png slider leftovers. There is no photo of the founder, team or clinics, so there is no
// story or team section; Gabrielle is introduced in the intro and the FAQ.
// Reviews: none are published on their own site, so there is no reviews section. The Google rating (4.9 from 100
// reviews, seen Dec 20 2026) is used only as one proof line, logged in NOTES. The Jan 15 2027 open house is on their
// Google listing only and is not on the site, so it is left out.
// The /locations age line reads "UP TO AGE 18 Months to 21 Years"; written here as 18 months to 21 years.
// Insurance: the seven logos from the home insurance slider. Badge: the Virginia Living "Best of Virginia 2026"
// winner seal from their header.
// Logo: their own logo-white-new.png (white, high resolution) recoloured to the near-black of their dark logo
// (logo-23.png, which is only 319px wide) and trimmed. Colours: the teal (#0082A5) and pink-red (#F2295B) of their
// site and icons, deepened so text on them passes 4.5:1.

const t = (p: string) => `/t/improved-dynamics-aba/${p}`;

export const improvedDynamicsAba: Tenant = {
  slug: "improved-dynamics-aba",
  name: "Improved Dynamics ABA",
  source: "https://www.improveddynamicsaba.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 3000, height: 447, alt: "Improved Dynamics ABA" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#006a87",
    onBrand: "#ffffff",
    onBrandMuted: "#cde8f0",
    brandDeep: "#006a87",
    soft: "#e6f3f7",
    accent: "#e0194d",
    accentHover: "#c8103f",
    onAccent: "#ffffff",
    accentSoft: "#fde4eb",
    ink: "#1b2429",
    ink2: "#4b5a62",
    line: "#d9e6eb",
    deep: "#004c62",
    onDeepMuted: "#bfdce6",
  },

  contact: {
    phone: "(571) 400-2860",
    phoneHref: "tel:+15714002860",
    email: "intake@improveddynamicsaba.com",
    address: ["1640 Boro Place, 4th Floor", "McLean, VA 22102"],
  },
  primaryAction: "Start intake",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "Our process" },
    { href: "#insurance", label: "Insurance" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Home: "Say YES to tomorrow."
    lead: "Say yes to",
    highlight: "tomorrow",
    sub: "ABA therapy and expert care for children and young adults with autism, from a BCBA owned and operated team. Home-based services in 13 states, with clinics in Virginia and South Carolina.",
    background: {
      src: t("hero-blocks.jpg"),
      alt: "Three smiling children lying on the floor behind a pile of colorful building blocks",
      position: "50% 45%",
    },
    photos: [
      { src: t("hero-homework.jpg"), alt: "A boy in glasses working through a book with a woman beside him", position: "50% 40%" },
      { src: t("hero-reading.jpg"), alt: "A smiling girl sitting cross-legged with an open book", position: "50% 35%" },
    ],
    finderTitle: "Find services in your state",
  },

  // /locations, "States Available"
  areas: [
    { name: "Virginia" },
    { name: "Maryland" },
    { name: "North Carolina" },
    { name: "South Carolina" },
    { name: "Georgia" },
    { name: "Alabama" },
    { name: "Tennessee" },
    { name: "Kentucky" },
    { name: "Arkansas" },
    { name: "Louisiana" },
    { name: "Maine" },
    { name: "New Hampshire" },
    { name: "Vermont" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "trees", label: "In the community" },
    { icon: "school", label: "With your child's school" },
  ],

  proofs: [
    { icon: "shield", label: "BCBA owned and operated" },
    { icon: "award", label: "Only certified RBTs, never interns" },
    { icon: "users", label: "Ages 18 months to 21 years" },
    { icon: "sparkles", label: "4.9 on Google from 100 reviews" },
  ],

  // Footer of every page's header: the Virginia Living seal
  badges: [{ name: "Virginia Living Best of Virginia 2026 winner", logo: t("badge-best-of-virginia.png"), detail: "Best of Virginia 2026" }],

  // /about-us, "Meet the founder", "Our Beliefs" and "Our mission"
  approach: {
    title: "Your child is more than their diagnosis",
    body: "Improved Dynamics was founded by Gabrielle Banish, BCBA, who still conducts assessments and supervises care. Our mission is quality care for quantifiable results, through an individualized roadmap for each child.",
    photo: { src: t("approach-girl-book.jpg"), alt: "A smiling girl resting her chin on her hands over an open book" },
    points: [
      ["Patience", "Progress takes time and consistency. Every child develops at their own pace, so we approach each new day with patience and hope."],
      ["Collaboration", "You know your child best. We rely on your input so together we can shape the best possible treatment."],
      ["Balance", "Our therapists provide structured treatment while showing flexibility when your child needs it most."],
      ["Qualified therapists", "Every therapist is a Registered Behavior Technician. Your child never receives care from an intern or unlicensed therapist."],
      ["Not owned by a third party", "BCBA owned and operated, we are focused on one goal only: your child's development."],
      ["Locally operated", "Excellent care means boots-on-the-ground involvement, so we stay close to your child's progress every day."],
    ],
  },

  // Home "Our Mission" line, /about-us
  voice: {
    quote: "To provide quality care for quantifiable results.",
    name: "Improved Dynamics ABA",
    role: "Our mission",
  },

  services: {
    title: "How we help your child grow",
    intro: "Skills for food acceptance, behavior regulation, sensory integration, social interaction, independence, attending, communication and self-advocacy.",
    items: [
      {
        id: "assessments",
        short: "Assessments",
        title: "Assessments",
        body: "Our BCBAs assess your child's skills and challenges, then map out an individualized treatment plan toward your goals.",
        photo: t("hero-homework.jpg"),
        alt: "",
      },
      {
        id: "one-on-one",
        short: "One-on-one ABA",
        title: "One-on-one ABA treatment",
        body: "Our RBTs work solely with your child on treatment goals, helping replace challenging behaviors with positive ones, at home or at one of our clinics.",
        photo: t("hero-reading.jpg"),
        alt: "",
      },
      {
        id: "family",
        short: "Family training",
        title: "Family training",
        body: "Your family is the center of your child's world. We teach effective parenting strategies for real-life situations.",
        photo: t("hero-blocks.jpg"),
        alt: "",
      },
      {
        id: "case-management",
        short: "Case management",
        title: "Case management and care coordination",
        body: "Our BCBAs supervise sessions and reevaluate care at every stage, and we work with schools so skills carry across home, community and classroom.",
        photo: t("hero-homework.jpg"),
        alt: "",
      },
      {
        id: "insurance",
        short: "Insurance approval",
        title: "Insurance approval",
        body: "We verify your benefits, handle the approval process and tell you about any coverage changes, so you do not carry it alone.",
        photo: t("hero-reading.jpg"),
        alt: "",
      },
      {
        id: "social-groups",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Weekend groups of 8 to 10, from toddlers to teens, with a 1:1 RBT ratio, building communication, friendships, conflict resolution and self-advocacy in Prince William and Fairfax.",
        photo: t("hero-blocks.jpg"),
        alt: "",
      },
      {
        id: "tutoring",
        short: "Tutoring and coaching",
        title: "Tutoring and executive function coaching",
        body: "In-home sessions after school with degreed tutors and trained coaches, for academics and skills like planning, organization, time management and study habits.",
        photo: t("hero-reading.jpg"),
        alt: "",
      },
    ],
  },

  // Home "Process"
  steps: {
    title: "Our process",
    intro: "Getting help should not feel like assembling a 1,000 piece puzzle. We walk with you at every step.",
    items: [
      { title: "Intake", body: "Your story matters. We listen carefully and gather information so we can join the team rooting for your child." },
      { title: "Benefit check", body: "We verify your insurance coverage, so you do not carry the financial burden and stress alone." },
      { title: "Assessment", body: "Our BCBAs evaluate your child's skills, behaviors and challenges and create a tailored treatment plan." },
      { title: "Treatment", body: "Now we really connect with your child, learn what drives them, and give them every opportunity for a better tomorrow." },
    ],
  },

  // Home insurance slider (logos harvested)
  insurance: {
    title: "Insurance we work with",
    intro: "Not sure if your child is covered? We facilitate insurance verification and do the legwork for you.",
    items: [
      { name: "Blue Cross Blue Shield", logo: t("ins-bcbs.png") },
      { name: "Anthem", logo: t("ins-anthem.png") },
      { name: "Anthem HealthKeepers Plus", logo: t("ins-healthkeepers.png") },
      { name: "CareFirst", logo: t("ins-carefirst.png") },
      { name: "Aetna Better Health of Virginia", logo: t("ins-aetna.png") },
      { name: "Beacon Health Options", logo: t("ins-beacon.png") },
      { name: "Medicaid", logo: t("ins-medicaid.png") },
    ],
  },

  where: {
    title: "Care across 13 states",
    body: "We provide ABA at home and in the community across the states listed here. When home sessions are not a good fit, our clinics offer a convenient drop-off location with private therapy rooms.",
    office: {
      label: "Our clinics",
      lines: ["Woodbridge, VA: Marblestone Dr, Unit 101", "Springfield, VA: Traford Ln", "Roanoke, VA: 4806 Pleasant Hill Dr", "Aiken, SC: Silver Bluff Rd"],
    },
    extra: "Clinics serve children up to age 12, Monday to Friday, 7 AM to 7 PM, with flexible scheduling.",
    photo: { src: t("where-table.jpg"), alt: "A teacher drawing with two young children at a small colorful table" },
  },

  faqs: [
    {
      q: "What ages do you serve?",
      a: "We work with children and young adults from 18 months to 21 years. Our clinics serve children up to age 12, and our social skills groups run from toddlers (3 to 5) to teens (14 to 18).",
    },
    {
      q: "Where do sessions take place?",
      a: "At home and in the community in 13 states, and at our clinics in Woodbridge, Springfield and Roanoke, Virginia, and Aiken, South Carolina. We also coordinate with your child's school.",
    },
    {
      q: "Who will work with my child?",
      a: "A Registered Behavior Technician works one-on-one with your child, supervised by one of our BCBAs, who assesses, plans and reevaluates care. Your child will never receive care from an intern or unlicensed therapist.",
    },
    {
      q: "Who owns Improved Dynamics?",
      a: "We are BCBA owned and operated, not owned by a third party. Our founder, Gabrielle Banish, BCBA, earned her master's degree at George Mason University and went on to pursue a PhD at Liberty University. She still conducts assessments and supervises care.",
    },
    {
      q: "Do you take insurance?",
      a: "Yes. We partner with local and commercial insurers, including Medicaid plans, and we handle insurance verification and approvals for you.",
    },
    {
      q: "When do social skills groups meet?",
      a: "Saturdays and Sundays from 9 AM to 3 PM, in groups of 8 to 10 participants with a 1:1 RBT ratio, with short or long-term enrollment at our Prince William and Fairfax locations.",
    },
  ],

  start: {
    title: "Let us celebrate milestones hand in hand",
    body: "Tell us a little about your child and your insurance, and our intake team will be in touch.",
    formTitle: "Start intake",
    formIntro: "Share your details and we will check your benefits and explain the next steps.",
  },

  footer: [
    ["Services", ["One-on-one ABA", "Family training", "Social skills groups", "Tutoring and coaching"]],
    ["Families", ["Service areas", "FAQ", "Contact us"]],
  ],
  copyrightName: "Improved Dynamics ABA",
  previewNote: "The logo, insurance logos, award seal and words are your own. The photos are the stock images already on your current site, until we add photos of your own clinics and team.",
};
