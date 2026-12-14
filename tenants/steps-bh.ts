import type { Tenant } from "./types";

// Facts read from stepsbh.com on Dec 12 2026: home, /about-us (Who We Are, philosophy, Our Team),
// /our-program, /our-services, /services/* (quality care, evaluations, planning, implementation,
// education), /insurance, /contact-us (clinic addresses, Google reviews shown on the page),
// /pikesville-clinic, /towson-clinic, /aba-therapy-columbia, /in-home-therapy-maryland
// (family testimonials), /in-home-aba-therapy-georgia, /colorado and /careers-3-2-2.
// Every photo is from their own site: the home page activity and T-shirt photos, the clinic
// pages, the careers page staff photos and the About Us headshots. The logo is their own SVG,
// recoloured from white to their navy (#193A5A) so it reads on a light header.
// Family quotes are copied exactly from their site, trimmed before an exclamation mark where needed.
// Program descriptions are condensed from their pages for them to review.

// v2 (Dec 14): insurers from /insurance (no logos there, so wordmarks); socials from the footer of every
// page (Facebook, Instagram, LinkedIn, TikTok); the five "Our ABA Therapy Services" on the home page
// (Quality Care, Evaluations, Planning, Implementation, Education) are the approach cards, condensed from
// their /services/* pages. Their home page shows no badges or awards.

const t = (p: string) => `/t/steps-bh/${p}`;

// Kept outside the tenant literal so the extra object-position the skin reads type-checks
const gym = {
  src: t("approach-gym.jpg"),
  alt: "The sensory gym at a STEPS clinic, with a climbing wall, a swing and crash pads under the STEPS logo",
  position: "40% 0%",
};

export const stepsBh: Tenant = {
  slug: "steps-bh",
  name: "STEPS Behavioral Health",
  source: "https://www.stepsbh.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.svg"), width: 270, height: 113, alt: "STEPS Behavioral Health" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#193a5a",
    onBrand: "#ffffff",
    onBrandMuted: "#c9d8e8",
    brandDeep: "#1b4a75",
    soft: "#eef3f8",
    accent: "#f26525",
    accentHover: "#e0561a",
    onAccent: "#13263b",
    accentSoft: "#fdece3",
    ink: "#14263a",
    ink2: "#4a5b6d",
    line: "#d9e2ec",
    deep: "#0f2438",
    onDeepMuted: "#b7c8da",
  },

  contact: {
    phone: "(443) 353-9547",
    phoneHref: "tel:+14433539547",
    email: "office@stepsbh.com",
    address: ["15 Sudbrook Ln Suite F", "Pikesville, MD 21208"],
  },
  primaryAction: "Take the first step",

  nav: [
    { href: "#services", label: "Programs" },
    { href: "#team", label: "Our team" },
    { href: "#gallery", label: "Life at STEPS" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "One step",
    highlight: "at a time",
    sub: "Compassionate, evidence-based ABA therapy for every age, in our Pikesville, Towson and Columbia clinics, at home and in the community. Helping Maryland families since 2008.",
    background: {
      src: t("hero-slime.jpg"),
      alt: "A STEPS team member and a client in headphones making slime together at a clinic table",
      position: "60% 30%",
    },
    finderTitle: "Find a STEPS clinic near you",
  },

  areas: [{ name: "Pikesville" }, { name: "Towson" }, { name: "Columbia" }],
  settings: [
    { icon: "pin", label: "In our clinic" },
    { icon: "home", label: "At home" },
    { icon: "trees", label: "In the community" },
    { icon: "school", label: "At school, where allowed" },
  ],

  proofs: [
    { icon: "heart", label: "Helping families since 2008" },
    { icon: "pin", label: "Clinics in Pikesville, Towson and Columbia" },
    { icon: "award", label: "Two doctors on staff to diagnose autism, with no wait" },
    { icon: "sparkles", label: "Early STEPS for children 18 months to 5 years" },
  ],

  approach: {
    title: "Strengthening skills one step at a time",
    body: "Every plan starts with your family. We use the science of learning to build communication, social and everyday living skills, and we keep adjusting the plan as your child grows.",
    photo: gym,
    points: [
      ["Quality care from a unified team", "Parents, teachers, BCBAs and RBTs each share what they see, and the team keeps communicating and re-evaluating progress together."],
      ["Evaluations that find the why", "Observation, interviews and data, with tools like the FBA, ABLLS-R and VB-MAPP, show where your child needs support and the reason behind behaviors."],
      ["A plan with goals you can measure", "Your BCBA writes realistic, measurable goals across communication, pre-academic, life and social skills, and decides with you on one-on-one or group work."],
      ["Implementation that feels like play", "Board games for turn-taking, unpacking a backpack, sorting laundry, riding bikes or dancing, all chosen around what your child enjoys."],
      ["Education for families and schools", "Your BCBA trains you in the strategies your child is practicing, and we run trainings and workshops for teachers and school teams."],
    ],
  },

  services: {
    title: "Programs for every stage",
    intro: "From Early STEPS for toddlers to social groups, home sessions and academic tutoring with our special educators, every program starts with a plan built for your child.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "early-steps",
        short: "Early STEPS",
        title: "Early STEPS, 18 months to 5 years",
        body: "A full-day or half-day clinic program with individual and small group ABA, time with other children, and Speech, Occupational and Physical Therapy as needed, to prepare your child for their first formal education.",
        photo: t("svc-early-steps.jpg"),
        alt: "A laughing boy in an orange graduation cap and gown at a STEPS celebration",
      },
      {
        id: "clinic",
        short: "Clinic-based ABA",
        title: "Clinic-based ABA therapy",
        body: "A specialized therapeutic space for children of any age, with joint Speech, Occupational or Physical Therapy through our sister company The Therapy Spot, and goals carried over into home and community.",
        photo: t("svc-clinic.jpg"),
        alt: "A STEPS clinic room with a climbing wall, a slide, a small trampoline and crash mats",
      },
      {
        id: "home",
        short: "Home and community ABA",
        title: "ABA at home and in the community",
        body: "After an assessment with a BCBA, your child works one on one with an RBT at home, at daycare or in programs like scouts or rec sports, on a schedule that fits your family.",
        photo: t("svc-community.jpg"),
        alt: "A STEPS team member outdoors at a summer event with a young boy on her lap",
      },
      {
        id: "social",
        short: "Social STEPS",
        title: "Social STEPS groups",
        body: "Structured, predictable social skills groups with peers and plenty of chances to practice, with parent training groups that help new skills carry over at home.",
        photo: t("svc-social.jpg"),
        alt: "Children working on a craft together at a round table during a STEPS group",
      },
      {
        id: "evaluations",
        short: "Diagnostic evaluations",
        title: "Diagnostic evaluations without the wait",
        body: "Two experienced doctors on staff diagnose autism, so you can skip the wait for an appointment at a medical facility and start the ABA process sooner.",
        photo: t("svc-evaluations.jpg"),
        alt: "A STEPS team member working with a boy at a table in a clinic room",
      },
    ],
  },

  steps: {
    title: "How getting started works",
    intro: "From your first call to your child's first session takes about four months on average. Our intake team guides you through every step.",
    items: [
      { title: "Call our intake team", body: "Complete the intake paperwork and we schedule your first appointment with a Board Certified Behavior Analyst." },
      { title: "Meet your BCBA", body: "A 1 to 2 hour visit, typically within 45 days once paperwork is complete. Share your goals while your BCBA observes your child's skills and challenges." },
      { title: "A plan built with you", body: "Your BCBA drafts a treatment plan, reviews it with your family, and submits it to your insurance. Meanwhile, we identify your child's treatment team." },
      { title: "Therapy begins", body: "Once insurance approves, we connect your child with their team, then keep reviewing the data and adjusting the plan as your child grows." },
    ],
  },

  where: {
    title: "Three Maryland clinics, and care at home",
    body: "Our Pikesville clinic sits near the Beltway and local shopping centers, with more clinics in Towson and Columbia. We provide ABA therapy across Maryland, from Baltimore City and Baltimore County to Annapolis, Ellicott City, Laurel, Carroll County and the Eastern Shore.",
    office: {
      label: "Pikesville clinic",
      lines: ["15 Sudbrook Ln Suite F", "Pikesville, MD 21208"],
    },
    extra: "Also in Towson at 1220 E Joppa Rd #332 and in Columbia at 8310 Guilford Rd Suite C & D. STEPS also offers in-home ABA therapy across Georgia, and ABA therapy across Denver Metro and Boulder County in Colorado.",
    photo: {
      src: t("where-pikesville.jpg"),
      alt: "The building on Sudbrook Lane that houses the STEPS Pikesville clinic",
    },
  },

  team: {
    title: "We're here for you",
    intro: "The people who lead STEPS, from clinical direction to the team that answers your first call.",
    style: "portrait",
    people: [
      { name: "Erin, BCBA", role: "President", photo: t("team-erin-president.jpg"), alt: "Erin, President of STEPS Behavioral Health" },
      { name: "Sam", role: "CEO", photo: t("team-sam.jpg"), alt: "Sam, CEO of STEPS Behavioral Health" },
      { name: "Courtney, BCBA", role: "Clinical Director", photo: t("team-courtney.jpg"), alt: "Courtney, Clinical Director" },
      { name: "Erin", role: "Director of Recruitment & HR", photo: t("team-erin-hr.jpg"), alt: "Erin, Director of Recruitment and HR" },
      { name: "Bracha", role: "Director of Operations", photo: t("team-bracha.jpg"), alt: "Bracha, Director of Operations" },
      { name: "Sara", role: "Client Service Manager", photo: t("team-sara.jpg"), alt: "Sara, Client Service Manager" },
    ],
  },

  story: {
    eyebrow: "About us",
    title: "Who we are",
    paragraphs: [
      "STEPS Behavioral Health was founded in 2008 to help families and individuals with autism and developmental disabilities reach their goals. We specialize in Applied Behavior Analysis to guide learning and behavioral interventions.",
      "ABA is based on the psychology of how we learn. It finds and changes the triggers in a child's environment that lead to undesired behaviors, and uses structured techniques to teach and strengthen new, socially appropriate skills that make everyday life easier.",
      "Our philosophy is that each family is unique, so we tailor our support and advocacy to each individual and each family.",
      "We're helping individuals take meaningful steps toward greater possibilities, while strengthening the families and communities around them.",
    ],
    photo: {
      src: t("story-shirt.jpg"),
      alt: "The back of a STEPS team shirt reading We take STEPS toward brighter",
      caption: "Stepping towards a brighter future",
      position: "50% 60%",
    },
  },

  voice: {
    quote: "STEPS is committed to the success of every client as we believe that everyone can learn if taught appropriately.",
    name: "STEPS Behavioral Health",
    role: "Our commitment",
  },

  gallery: {
    eyebrow: "Life at STEPS",
    title: "Celebrating progress, big and small",
    intro: "Our clinics, our celebrations and some of the team members who share their stories on our careers page.",
    items: [
      {
        src: t("gal-art.jpg"),
        alt: "A STEPS team member laughing with a girl in a dress-up wig and glasses at the art table",
        caption: "Creative play",
        position: "60% center",
      },
      {
        src: t("gal-graduation.jpg"),
        alt: "A boy in a blue graduation gown with a STEPS clinician in academic robes",
        caption: "Graduation day",
      },
      {
        src: t("gal-vance.jpg"),
        alt: "Vance W. of the STEPS team in front of the STEPS Behavioral Health sign",
        caption: "Vance W.",
      },
      {
        src: t("gal-candace.jpg"),
        alt: "Candace H. of the STEPS team in front of the STEPS Behavioral Health sign",
        caption: "Candace H.",
      },
      {
        src: t("gal-busola.jpg"),
        alt: "Busola A. of the STEPS team in front of the STEPS Behavioral Health sign",
        caption: "Busola A.",
      },
      {
        src: t("gal-heaven.jpg"),
        alt: "Heaven M. of the STEPS team in front of the STEPS Behavioral Health sign",
        caption: "Heaven M.",
      },
      {
        src: t("gal-towson.jpg"),
        alt: "The entrance of the STEPS Towson clinic, Suite 332, with the STEPS logo on the door",
        caption: "Our Towson clinic",
        position: "45% center",
      },
      {
        src: t("gal-one-on-one.jpg"),
        alt: "A STEPS team member and a boy working on a card activity together",
        caption: "One-on-one sessions",
      },
    ],
  },

  reviews: {
    title: "What our families say",
    intro: "Parents and families, in their own words.",
    items: [
      {
        quote: "Communication has improved overall, manding and prompts, mornings used to be extremely tiring because my daughter wasn’t able to communicate, now learning simple yes/no open/close “lets go” she is able to communicate, before she would just have tantrums, STEPS changed her morning routine and taken away so much stress, bcba is great with communication",
        name: "tammy m.",
        detail: "mom of 4 year old daughter enrolled at STEPS",
      },
      {
        quote: "STEPS is an amazing program, Sarah has definitely grown a lot, everyone is so friendly, helpful, and supportive, we are so appreciative of everyone helping Sarah",
        name: "a happy Mom",
        detail: "Mother of 3 year old with ASD",
      },
      {
        quote: "I have utilized their services multiple times over several years. Services are delivered with a high level of Excellency and professionalism. I have nothing but wonderful things to say and would highly recommend them.",
        name: "Rachel Weitzner",
        detail: "Google review",
      },
    ],
  },

  order: ["proofs", "approach", "services", "where", "how", "team", "story", "voice", "gallery", "reviews", "faq", "start"],

  faqs: [
    {
      q: "What ages do you serve?",
      a: "We serve clients ages 2 to 21. Our Early STEPS program is for children from 18 months to 5 years.",
    },
    {
      q: "Does insurance cover ABA therapy?",
      a: "Yes, but every plan is different. Medicaid usually covers ABA therapy, while commercial plans typically have copays. We currently work with CareFirst BlueCross BlueShield, Magellan Behavioral Health, United Healthcare, Cigna, Aetna and Medicaid, and a private pay option is available.",
    },
    {
      q: "How long does it take to start?",
      a: "Your first BCBA appointment is typically scheduled within 45 days once paperwork is complete. After that, your BCBA writes the treatment plan with you and submits it to insurance. From first call to therapy, the process averages about four months.",
    },
    {
      q: "How many hours of ABA are recommended?",
      a: "Every child has different needs. School-aged children average about 15 hours a week, and children in Early STEPS average 30 hours a week. The minimum is 10 hours a week.",
    },
    {
      q: "Will you work with my child's school?",
      a: "For children over 5, we can provide behavioral support in school if the school allows it. Most private schools allow us to accompany your child, while most public schools do not. Our BCBAs can also join you at IEP meetings and conferences, and advocacy services are available at an out-of-pocket cost.",
    },
    {
      q: "Can ABA be done in a group?",
      a: "Yes. We run social skills groups each night of the week for clients over 5 who receive ABA therapy. Children in Early STEPS get a mix of individual therapy, group play and group activities, and our oldest clients meet peers out in the community.",
    },
    {
      q: "Can you diagnose autism?",
      a: "Yes. Two experienced doctors on our staff diagnose ASD, so you can avoid the wait for an appointment at a medical facility and start the ABA process sooner.",
    },
    {
      q: "What's the difference between a BCBA, RBT and BT?",
      a: "A Board Certified Behavior Analyst designs and oversees your child's treatment plan. A Registered Behavior Technician or Behavior Technician works directly with your child to carry out that plan under BCBA supervision. A BT is usually still working toward RBT certification.",
    },
  ],

  start: {
    title: "Take the first step today",
    body: "Tell us a little about your child and our enrollment team will reach out. Get in touch today and receive a complimentary consultation.",
    formTitle: "Get a complimentary consultation",
    formIntro: "Leave your details and our enrollment team will contact you.",
  },

  footer: [
    ["Programs", ["Early STEPS", "Clinic-based ABA", "Home and community ABA", "Social STEPS", "Diagnostic evaluations"]],
    ["Families", ["Insurance", "FAQs", "Self enroll", "Contact us"]],
    ["About", ["About us", "Our team", "Careers", "Blog"]],
  ],
  copyrightName: "STEPS Behavioral Health",

  insurance: {
    title: "Insurance we work with",
    intro: "We help your family obtain coverage for ABA services, and a private pay option is available. Don't see your plan? Let us know, as we keep adding in-network providers.",
    items: [
      { name: "CareFirst BlueCross BlueShield" },
      { name: "Magellan Behavioral Health" },
      { name: "United Healthcare" },
      { name: "Cigna" },
      { name: "Aetna" },
      { name: "Medicaid" },
    ],
  },
  socials: [
    { network: "facebook", href: "https://www.facebook.com/stepsbcba/" },
    { network: "instagram", href: "https://www.instagram.com/stepsbehavioralhealth/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/steps-behavioral-health/" },
    { network: "tiktok", href: "https://www.tiktok.com/@stepsbh" },
  ],
  previewNote: "All photos and the logo are from your own website: your home page, clinic pages, careers page and About Us headshots.",
};
