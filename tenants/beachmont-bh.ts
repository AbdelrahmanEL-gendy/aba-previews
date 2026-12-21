import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from beachmontbehavioralhealth.com (Squarespace), the Ventura, California practice's
// own site: home, /about, /services, /center-basedservices, /locations, /careers and /resources. Every fact and
// photo is logged with its page URL in aba-previews-src/beachmont-bh/NOTES.md.
// Photos: every photo on their site is stock, so the page uses those same images: the black and white Unsplash
// photos from home and /about, and for the five program cards the stills of the stock video loops that sit beside
// each program on /services (same order). None of their own center or team exists on the site. The funding logos are the ones in
// the Funding Sources block of /services.
// The Ventura ABA Center address (3639 Harbor Boulevard, Suite 105) is printed on their own opening flyer on
// /center-basedservices; the Santa Barbara County office has no published address. The city list in the area finder
// is the set of locations on their own CareerPlug job board (linked from /careers), all inside the two counties
// that /locations names.
// The site publishes no reviews, no team photos and no founder photo, so there are no reviews, team or story
// sections; Dr. Jeremy Wilson is named in the FAQ. Their "Contact Us" button only opens /locations, so here every
// action leads to the intake form, the phone number and the email.
// Logo: their own NewWebFullLogo_Transparent_NoBuffer.png is white (made for dark backgrounds). It is recoloured in
// their site navy and set as a horizontal lockup (palm mark beside the wordmark) so it reads in a white header.
// Colours: the site's navy accent (hsl 218 37% 23%), with the teal and sand gold of their center opening flyer.

const t = (p: string) => `/t/beachmont-bh/${p}`;

export const beachmontBh: Tenant = {
  slug: "beachmont-bh",
  name: "Beachmont Behavioral Health",
  source: "https://www.beachmontbehavioralhealth.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 1307, height: 300, alt: "Beachmont Behavioral Health" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#233552",
    onBrand: "#ffffff",
    onBrandMuted: "#cdd9ea",
    brandDeep: "#16656d",
    soft: "#e7f3f3",
    accent: "#f2a94e",
    accentHover: "#e8963a",
    onAccent: "#2a1a06",
    accentSoft: "#fdeed9",
    ink: "#162030",
    ink2: "#4a5568",
    line: "#dbe4e8",
    deep: "#18253b",
    onDeepMuted: "#b9c6da",
  },

  contact: {
    phone: "(805) 232-4711",
    phoneHref: "tel:+18052324711",
    email: "info@beachmontbh.com",
    fax: "(805) 232-4436",
    address: ["Main office", "701 E. Santa Clara St., V-16", "Ventura, CA 93001"],
  },
  primaryAction: "Schedule an assessment",

  nav: [
    { href: "#services", label: "Programs" },
    { href: "#where", label: "Locations" },
    { href: "#how", label: "Getting started" },
    { href: "#insurance", label: "Funding" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their About page title: "Empower, Support, Thrive"
    lead: "Empower, support,",
    highlight: "thrive",
    sub: "BCBA owned and operated ABA for children, teens and adults with autism and developmental disabilities, at our Ventura center, at home and in the community across Ventura and Santa Barbara counties.",
    background: {
      src: t("hero-shoreline.jpg"),
      alt: "A row of children sitting together on a rocky shoreline, looking out at boats on a calm sea",
      position: "50% 70%",
    },
    finderTitle: "Find care near you",
  },

  // CareerPlug board linked from /careers; /locations: "2 counties, Ventura and Santa Barbara"
  areas: [
    { name: "Ventura" },
    { name: "Oxnard" },
    { name: "Camarillo" },
    { name: "Santa Paula" },
    { name: "Moorpark" },
    { name: "Simi Valley" },
    { name: "Santa Barbara" },
  ],
  settings: [
    { icon: "home", label: "In your home" },
    { icon: "trees", label: "In the community" },
    { icon: "pin", label: "At our Ventura center, ages 2 to 6" },
  ],

  proofs: [
    { icon: "award", label: "BCBA owned and operated" },
    { icon: "heart", label: "Founded in Ventura in 2024" },
    { icon: "users", label: "Care from age 2 into adulthood" },
    { icon: "shield", label: "Medi-Cal, commercial plans and regional center funding" },
  ],

  // Home "About Us" and "Schedule an Assessment", "What to Expect"
  approach: {
    title: "Person-centered care, grounded in ABA",
    body: "Evidence-based care for individuals with autism and developmental disabilities, from early childhood to adulthood, one client, one family and one community at a time.",
    photo: { src: t("approach-session.jpg"), alt: "A smiling boy at a therapy table with his therapist beside him" },
    points: [
      ["A family-centered approach", "You are part of the plan from the first conversation, and parent training is a focus of every program."],
      ["Comprehensive behavior assessments", "Interviews, observations and standardized assessments give a full picture of your child's development, behavior and communication."],
      ["Language, social and adaptive skills", "We evaluate communication, social skills and adaptive functioning so the plan targets the skills that matter most."],
      ["Goals set with your family", "Goals are based on your child's needs and your family's priorities, and are socially significant in home, school and community."],
      ["A clear roadmap", "You leave the evaluation with a clear plan for services moving forward, designed by our clinical team."],
    ],
  },

  services: {
    layout: "grid",
    // /services, one program per age band (the 7 to 10 band is labelled 6-10 in one heading and 7-10 in its text)
    title: "A program for every stage",
    intro: "All of our services are grounded in applied behavior analysis, person-centered and individualized, and delivered across clinic, home and community settings.",
    items: [
      {
        id: "center",
        short: "Center-based program",
        title: "Center-based, ages 2 to 6",
        body: "Intensive early intervention at our Ventura ABA Center, building communication, social, play, daily living and school-readiness skills in a structured, supportive setting.",
        photo: t("svc-center.jpg"),
        alt: "A toddler playing with blocks on the floor beside his smiling mother",
        position: "62% 50%",
      },
      {
        id: "in-home-7",
        short: "In-home, ages 7 to 10",
        title: "In-home, ages 7 to 10",
        body: "For school-aged children: functional communication, social interaction, problem-solving and daily living skills, practiced in the routines of home and community.",
        photo: t("svc-in-home.jpg"),
        alt: "A young girl and a woman playing with colorful building toys on a sofa",
        position: "55% 50%",
      },
      {
        id: "in-home-11",
        short: "In-home, ages 11 to 13",
        title: "In-home, ages 11 to 13",
        body: "For preadolescents: practical, age-appropriate skills, self-management and confidence for growing social demands and greater independence.",
        photo: t("svc-preteens.jpg"),
        alt: "A preteen boy working through a notebook with a woman at a table",
        position: "48% 50%",
      },
      {
        id: "harbor-quest",
        short: "Harbor Quest",
        title: "Harbor Quest, ages 14 to 17",
        body: "Preparing teens for adulthood: advanced self-management, behavior regulation, job-related routines and skills that carry across home, school and community.",
        photo: t("svc-harbor-quest.jpg"),
        alt: "Two smiling young men with backpacks walking side by side",
        position: "38% 50%",
      },
      {
        id: "shoreline-pathways",
        short: "Shoreline Pathways",
        title: "Shoreline Pathways, adults 18 and over",
        body: "Functional living, vocational training, self-advocacy and social communication, toward supported employment, independent living and community life.",
        photo: t("svc-shoreline.jpg"),
        alt: "Two young adults talking over coffee at a cafe table",
        position: "35% 50%",
      },
    ] as unknown as Tenant["services"]["items"],
  },

  // Home "Schedule an Assessment" and /services (who does what)
  steps: {
    title: "How getting started works",
    intro: "Every client begins with a Comprehensive Intake Evaluation, the first step toward meaningful progress.",
    items: [
      { title: "Tell us about your family", body: "Complete the short form or call us, and our team will be in touch shortly to talk through your needs." },
      { title: "Comprehensive Intake Evaluation", body: "Caregiver interviews, record reviews, direct observation and standardized assessments show your child's strengths and treatment needs." },
      { title: "A plan built for your child", body: "A Board Certified Behavior Analyst designs an individualized, evidence-based treatment plan with goals that reflect your family's priorities." },
      { title: "Treatment with a dedicated team", body: "A Behavior Analyst Assistant and Behavior Technician work directly with your child, while the BCBA monitors progress and outcomes." },
    ],
  },

  where: {
    title: "Serving Ventura and Santa Barbara counties",
    body: "We work with families at home and in the community across both counties, from our Ventura main office and our Santa Barbara County office. Children ages 2 to 6 attend our center-based program in Ventura.",
    office: { label: "Ventura ABA Center", lines: ["3639 Harbor Boulevard, Suite 105", "Ventura, California", "Center-based program, ages 2 to 6"] },
    photo: { src: t("where-starfish.jpg"), alt: "Two hands holding a starfish over a pebble beach" },
  },

  // /about, "Our Values" (names only)
  values: {
    title: "The values that guide our care",
    items: [
      "Empowerment",
      "Person-centeredness",
      "Behavioral integrity",
      "Compassion",
      "Inclusivity",
      "Collaboration",
      "Continuous improvement",
      "Innovation",
      "Excellence",
      "Psychological safety",
    ],
  },

  // /about, "Our Mission"
  voice: {
    quote: "We aim to inspire and nurture the potential of each individual, one client, one family, and one community at a time.",
    name: "Beachmont Behavioral Health",
    role: "our mission",
  },

  // /services, "Funding Sources" (logos harvested from that block)
  insurance: {
    title: "Funding we accept",
    intro: "We accept most Medi-Cal and commercial insurance plans, as well as regional center funding, so high-quality care stays accessible.",
    items: [
      { name: "Anthem Blue Cross", logo: t("ins-anthem.png") },
      { name: "Magellan Health", logo: t("ins-magellan.png") },
      { name: "Carelon Behavioral Health", logo: t("ins-carelon.png") },
      { name: "CenCal Health", logo: t("ins-cencal.png") },
      { name: "TriWest Healthcare Alliance", logo: t("ins-triwest.png") },
      { name: "Tri-Counties Regional Center", logo: t("ins-tcrc.png") },
      { name: "North Los Angeles County Regional Center", logo: t("ins-nlacrc.png") },
    ],
    note: "Coverage varies by plan, so ask us and we will help you check yours.",
  },

  // Home footer, "Follow Us on Social"
  socials: [
    { network: "facebook", href: "https://www.facebook.com/BeachmontBehavioralHealth" },
    { network: "instagram", href: "https://www.instagram.com/beachmontbehavioralhealth" },
    { network: "linkedin", href: "https://www.linkedin.com/company/beachmont-behavioral-health/" },
  ],

  faqs: [
    {
      q: "What ages do you serve?",
      a: "From age 2 into adulthood. Children 2 to 6 attend our center-based early intervention program in Ventura. Children 7 to 10 and preteens 11 to 13 receive in-home ABA, teens 14 to 17 join Harbor Quest, and adults 18 and over join Shoreline Pathways.",
    },
    {
      q: "Where do services take place?",
      a: "Across clinic, home and community settings in Ventura and Santa Barbara counties. Our Ventura ABA Center hosts the program for ages 2 to 6, and our older programs work in your home and community.",
    },
    {
      q: "What is a Comprehensive Intake Evaluation?",
      a: "It is the first step for every client. Through caregiver interviews, record reviews, observation and standardized assessments, our clinical team builds a full picture of your child's developmental, behavioral and communication profile, then designs a customized treatment plan.",
    },
    {
      q: "Who will work with my child?",
      a: "Each plan is developed and overseen by a Board Certified Behavior Analyst, who conducts assessments, writes the plan and monitors progress. A Behavior Analyst Assistant and a Behavior Technician work directly with your child to carry out the plan.",
    },
    {
      q: "How are services funded?",
      a: "We accept most Medi-Cal and commercial insurance plans, as well as regional center funding. Contact us and we will help you understand the options for your family.",
    },
    {
      q: "Who founded Beachmont?",
      a: "Beachmont Behavioral Health was founded in Ventura in 2024 by Dr. Jeremy Wilson, PhD, BCBA-D. It is BCBA owned and operated.",
    },
  ],

  start: {
    title: "Start your journey",
    body: "Tell us a little about your family and how we can help, and our team will be in touch shortly. You can also call or email us directly.",
    formTitle: "Schedule an assessment",
    formIntro: "Share a few details to request a Comprehensive Intake Evaluation.",
  },

  footer: [
    ["Programs", ["Center-based program", "In-home, ages 7 to 10", "In-home, ages 11 to 13", "Harbor Quest", "Shoreline Pathways"]],
    ["Families", ["Service areas", "FAQ", "Contact us"]],
  ],
  copyrightName: "Beachmont Behavioral Health, Inc",
  previewNote: "The logo, words and funding logos are your own. The photos are the stock images already on your current site, until we add photos of your Ventura center and team.",
};
