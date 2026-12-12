import type { Tenant } from "./types";

// Facts read from avenuesaba.com on Dec 12 2026: home, /about, /services, /locations, /contact,
// /careers, /maryland, /north-carolina, /colorado and the two landing pages /aba-therapy-maryland and
// /aba-therapy-north-carolina (the source of "1,000+ families served", "BCBA on every case" and the
// insurer logos). Those are every content page in their sitemap. The site names no team, founder,
// office or clinic address, so there is no team, story or office block here.
// Photos: every photo on their site is a licensed stock image (the same models recur across pages,
// framed in teal and coral blob masks). They have no photos of their own staff or families, so the
// images below are the ones already on their site, recropped to rectangles inside the blob frames.
// Service copy is condensed from their /services page for them to review. County lists are copied
// from /locations.

const t = (p: string) => `/t/avenues-aba/${p}`;

export const avenuesAba: Tenant = {
  slug: "avenues-aba",
  name: "Avenues ABA",
  source: "https://www.avenuesaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 720, height: 260, alt: "Avenues ABA Therapy" },
  motif: "plain",
  font: "quicksand",
  theme: {
    brand: "#1b6874",
    onBrand: "#ffffff",
    onBrandMuted: "#d4eef2",
    brandDeep: "#1b6874",
    soft: "#eaf7f9",
    accent: "#f5977e",
    accentHover: "#f3876b",
    onAccent: "#3b160c",
    accentSoft: "#fdeee9",
    ink: "#12303a",
    ink2: "#4a6169",
    line: "#d5e8ec",
    deep: "#0f3a42",
    onDeepMuted: "#c4e3e8",
  },

  contact: {
    phone: "443-688-9534",
    phoneHref: "tel:+14436889534",
    email: "info@avenuesaba.com",
  },
  primaryAction: "Start today",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "How it works" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "mosaic",
    // Their About page: "open up new avenues to success"
    lead: "New avenues",
    highlight: "to success",
    sub: "In-home ABA therapy for children with autism across North Carolina, Maryland and Colorado, with our team taking care of the insurance and paperwork for you.",
    background: {
      src: t("hero-abacus.jpg"),
      alt: "A young boy counting on a wooden abacus with his therapist at a table",
      position: "40% center",
    },
    photos: [
      {
        src: t("hero-abacus.jpg"),
        alt: "A young boy counting on a wooden abacus with his therapist at a table",
        caption: "Life skills",
        position: "40% center",
      },
      {
        src: t("hero-pencil.jpg"),
        alt: "A therapist holding up an orange pencil while a young boy points to it",
        caption: "Communication",
        position: "70% center",
      },
      {
        src: t("hero-toddler.jpg"),
        alt: "A toddler playing with a bead maze on a low table while his parents watch from the floor",
        caption: "Learning at home",
        position: "45% center",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Maryland" }, { name: "North Carolina" }, { name: "Colorado" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At daycare or school" },
    { icon: "clock", label: "Around your family routine" },
  ],

  proofs: [
    { icon: "pin", label: "In-home ABA in Maryland, North Carolina and Colorado" },
    { icon: "award", label: "A BCBA on every case" },
    { icon: "shield", label: "Medicaid and most major insurances accepted" },
    { icon: "users", label: "1,000+ families served" },
  ],

  approach: {
    title: "ABA therapy you can rely on",
    body: "As a parent of a child with autism, you need a therapy provider you can rely on through the highs and lows of each day. We prioritize quality and efficiency, so your child gets the care they need as swiftly as possible and stays on track towards their own goals.",
    photo: {
      src: t("approach-hug.jpg"),
      alt: "A smiling boy with his arm around his mother on the couch at home",
    },
    points: [
      ["Staff that understand you", "You already have countless responsibilities. Our knowledgeable, efficient team takes care of the ABA logistics, handling insurance and paperwork so you don't have to."],
      ["Therapists who respect you", "You know your child best. Our therapists work closely with you to design a treatment plan and adjust it according to what works for your child."],
      ["Every level of autism", "Whether your child is newly diagnosed or further along, we tailor therapy to their specific needs and meet them exactly where they are."],
      ["Results worth celebrating", "One spoken word, a written sentence or a sneaker tied without help. You will love celebrating each milestone with your child."],
    ],
  },

  where: {
    title: "ABA therapy, when and where you need it",
    body: "Our therapists come to you at home, and work with your child at daycare or school so therapy fits your daily routine. We serve families from Montgomery and Baltimore County in Maryland to Wake and Mecklenburg in North Carolina and El Paso and Denver in Colorado.",
    extra: "Don't see your county on our list? Just reach out, our team will be happy to help. Maryland 443-688-9534, North Carolina 704-248-2825, Colorado 720-534-0901.",
    photo: {
      src: t("where-home.jpg"),
      alt: "A mother hugging her smiling son on the sofa at home",
    },
  },

  services: {
    title: "The Avenues ABA services suite",
    intro: "Guidance and support for your whole family, not just therapy, planned around where your child learns best.",
    draft: true,
    items: [
      {
        id: "in-home",
        short: "In-home ABA therapy",
        title: "In-home ABA therapy",
        body: "Convenient for you and comfortable for your child. Sessions are play-based and child-led, with your RBT teaching skills inside the activity your child chooses, and you are welcome to watch or join.",
        photo: t("svc-in-home.jpg"),
        alt: "A girl in a blue cardigan playing with colorful pieces while her therapist looks on",
      },
      {
        id: "school",
        short: "Daycare and school sessions",
        title: "Sessions at daycare or school",
        body: "We can work with your child at school or daycare, so therapy fits into your daily routine smoothly and new skills carry into the classroom.",
        photo: t("svc-school.jpg"),
        alt: "A girl and her therapist working together at a table in a classroom",
      },
      {
        id: "clinic",
        short: "Clinic-based ABA",
        title: "Clinic-based ABA therapy",
        body: "Designed for learning, our clinics provide a supportive and structured environment for effective therapy sessions.",
        photo: t("svc-clinic.jpg"),
        alt: "A girl with braids playing a matching card game with her therapist",
      },
      {
        id: "parents",
        short: "Parent support and training",
        title: "Parent support and training",
        body: "We train parents to use ABA techniques, so you have the skills and confidence to reinforce positive behaviors at home and in everyday situations.",
        photo: t("svc-parents.jpg"),
        alt: "An Avenues ABA staff member in a friendly conversation with a parent",
      },
      {
        id: "collaboration",
        short: "Interdisciplinary collaboration",
        title: "Working with your child's whole team",
        body: "We collaborate with educators, caregivers and other therapists to give your child holistic support for their development.",
        photo: t("svc-team.jpg"),
        alt: "Three colleagues reviewing notes and folders together",
      },
    ],
  },

  steps: {
    title: "This way to improvement",
    intro: "It's a journey, and not a short one, but our streamlined process makes it simple to start, and the Avenues team is with your family every step of the way.",
    items: [
      { title: "Enroll", body: "We talk through your child's details and diagnosis, and run a benefits check to confirm their coverage for ABA therapy." },
      { title: "Assess", body: "A BCBA observes and evaluates your child, asks about your priorities and draws up a personalized therapy plan." },
      { title: "Therapy", body: "An RBT works with your child, teaching life skills through structured play, with a BCBA observing sessions regularly." },
      { title: "Practice", body: "Your child practices new skills until they succeed, step by step, and we meet with you regularly to review progress." },
    ],
  },

  values: {
    title: "Progress across every part of your child's day",
    items: ["Behavior", "Communication", "Life skills", "Sensory regulation", "Social awareness"],
  },

  order: ["proofs", "approach", "where", "services", "how", "values", "faq", "start"],

  faqs: [
    {
      q: "What do I need to get started?",
      a: "Your child's full name and date of birth, a copy of your child's autism diagnosis, a copy of your health insurance card and a completed intake packet. We answer your questions and get in touch with your insurance company for you.",
    },
    {
      q: "Do you accept my insurance?",
      a: "We accept Medicaid and most major insurances. In Maryland that includes Maryland Medicaid plans such as Aetna Better Health, CareFirst, JAI, Maryland Physicians Care, MedStar Family Choice, Priority Partners and Wellpoint, plus Aetna, BlueCross BlueShield, Cigna, Kaiser Permanente and UnitedHealthcare. In North Carolina it includes Alliance Health, AmeriHealth, Carolina Complete Health, Healthy Blue, MedCost, Partners, Trillium, Vaya Health, Aetna, BlueCross BlueShield and UnitedHealthcare Community Plan. Don't see your plan? Call us and we will verify.",
    },
    {
      q: "What happens at the first assessment?",
      a: "A Board Certified Behavior Analyst observes and evaluates your child in their natural environment and asks questions to gather the details. Together we discuss your priorities and goals, and our team designs a personalized treatment plan from what we learn.",
    },
    {
      q: "Who will work with my child?",
      a: "A Registered Behavior Technician conducts the therapy sessions and keeps a written record of how your child responds. A BCBA observes sessions regularly, and this can be done remotely.",
    },
    {
      q: "Can I watch or join sessions?",
      a: "Yes, you're welcome to watch or join. We also train parents to use ABA techniques so progress continues between sessions.",
    },
    {
      q: "How will I know my child is making progress?",
      a: "We monitor and assess results all the time, and you'll have regular meetings with your child's team to review progress. Together we look at what is working and what isn't, and adjust the plan.",
    },
    {
      q: "What if my county isn't listed?",
      a: "Just reach out. We serve counties across Maryland, North Carolina and Colorado, and our team will be happy to help you find out whether we can reach you.",
    },
  ],

  start: {
    title: "Start with a single step",
    body: "A journey of a thousand miles begins with a single step. Reach out and our friendly staff will get you started right away.",
    formTitle: "Start today",
    formIntro: "Leave your details and our team will get back to you soon.",
  },

  footer: [
    ["Services", ["In-home ABA therapy", "Daycare and school sessions", "Clinic-based ABA", "Parent support and training"]],
    ["Locations", ["Maryland", "North Carolina", "Colorado"]],
    ["Avenues ABA", ["About", "Careers", "Contact", "FAQ"]],
  ],
  copyrightName: "Avenues ABA",
  previewNote: "The logo and photos are the ones already on your current site (licensed stock images, taken out of their blob frames). We would swap in photos of your own team and families.",
};
