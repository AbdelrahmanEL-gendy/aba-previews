import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from sunflowerdc.com (a Thryv / Duda site), the Raynham, Massachusetts practice's
// own pages: home, /learning-through-play-therapy (ABA), /school-district-autism-support,
// /newpage957b2df6 (speech), /occupational-therapy (Comprehensive Autism Evaluations), /guiding-principles,
// /join-autism-learning-center, /contact-autism-learning-center, /blog and /newpage (Portuguese).
// Every fact and photo is logged with its URL in aba-previews-src/sunflower-dc/NOTES.md.
// Address: the site gives two. The header, the contact page and the header's Google Maps link say
// 1470 New State Hwy Ste 20; only the footer says 20 Bellows Road. The NPI registry also lists 1470 New State Hwy
// Unit 20, so the preview uses that one everywhere.
// Photos: the site has no photos of its own center or team. Every image here is one already on their site:
// the classroom photo from their blog, the play photo from the evaluations page and blog, and the children on
// orange and blue discs from their home, ABA, guiding principles, school, careers and speech pages, re-set on
// white so they fit the service cards. The CASP member badge is the one on their homepage.
// No team is named on the site (Kate Goslin appears only as the BCBA who writes the blog), so there is no team
// or founder story; her own blog words carry the voice band. No reviews are published, so no reviews section.
// Insurance: they name only "all MassHealth plans and major insurance providers", so there is no logo strip;
// MassHealth is carried in the proofs and the FAQ.
// Logo: their own logo-01.jpg with the white background removed and trimmed. Colours: the logo's sky blue
// (deepened for white text) and its sunflower yellow as the accent.

const t = (p: string) => `/t/sunflower-dc/${p}`;

export const sunflowerDc: Tenant = {
  slug: "sunflower-dc",
  name: "Sunflower Development Center",
  source: "https://www.sunflowerdc.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 900, height: 403, alt: "Sunflower Development Center" },
  motif: "plain",
  font: "nunito",
  theme: {
    brand: "#1a74b8",
    onBrand: "#ffffff",
    onBrandMuted: "#e3f0fa",
    brandDeep: "#16659f",
    soft: "#eaf4fb",
    accent: "#f9b422",
    accentHover: "#f0a10f",
    onAccent: "#2a1c02",
    accentSoft: "#fef3d6",
    ink: "#142433",
    ink2: "#4a5866",
    line: "#dbe6ef",
    deep: "#0d2b45",
    onDeepMuted: "#b9d2e8",
  },

  contact: {
    phone: "(774) 202-9206",
    phoneHref: "tel:+17742029206",
    email: "info@sunflowerdc.com",
    address: ["1470 New State Hwy, Ste 20", "Raynham, MA 02767"],
  },
  primaryAction: "Schedule a consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#approach", label: "Our approach" },
    { href: "#values", label: "Our principles" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // Home: "Our child-led, naturalistic therapy lets your child guide the learning, making progress feel like play."
    lead: "Child-led ABA where progress",
    highlight: "feels like play",
    sub: "A fun, engaging place in Raynham for autistic children to learn and grow. ABA, speech therapy, social play groups and autism evaluations, in our center or at home.",
    background: {
      src: t("hero-classroom.jpg"),
      alt: "Young children playing with wooden learning toys on a rug in a bright classroom while a teacher helps a boy at a table",
      position: "62% 50%",
      mobilePosition: "60% 55%",
    },
    finderTitle: "Where your child can learn with us",
  },

  areas: [{ name: "Raynham" }],
  settings: [
    { icon: "pin", label: "At our Raynham center" },
    { icon: "home", label: "At home" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "award", label: "BCBA and women-owned" },
    { icon: "heart", label: "Child-led, naturalistic approach" },
    { icon: "calendar", label: "Over a decade of experience" },
    { icon: "shield", label: "All MassHealth plans accepted" },
    { icon: "users", label: "Ages 18 months to 10 years" },
  ],

  // Homepage: CASP (The Council of Autism Service Providers) member badge
  badges: [{ name: "The Council of Autism Service Providers", logo: t("badge-casp.png"), detail: "CASP member" }],

  // /learning-through-play-therapy
  approach: {
    title: "ABA that looks different, on purpose",
    body: "Rather than repetitive drills or table-based instruction, we use Naturalistic Developmental Behavioral Interventions: child-led, play-based and relationship-focused. Our goal is never to change who a child is, but to support meaningful skills while honoring their individuality, communication style and sensory preferences.",
    photo: { src: t("approach-blocks.jpg"), alt: "A therapist sitting with a young girl as she builds with wooden blocks" },
    points: [
      ["Your child leads", "We follow each child's interests and motivation, creating learning opportunities through play, everyday routines and positive interactions."],
      ["Two paths, one goal", "Comprehensive ABA of 25 or more hours a week for complex needs, or focused ABA under 25 hours for a more flexible schedule."],
      ["Consistency matters", "We recommend at least 10 hours of ABA a week, and we build a schedule with you that suits your family's life."],
      ["Families as partners", "We honor each child's strengths and work alongside families to nurture growth that lasts beyond the therapy setting."],
    ],
  },

  services: {
    layout: "grid",
    // Home "Our Comprehensive Services", plus the evaluations and speech pages
    title: "Our comprehensive services",
    intro: "Every plan is individualized to your child's developmental level, interests, strengths and family goals.",
    items: [
      {
        id: "center-aba",
        short: "In-center ABA",
        title: "ABA at our Raynham center",
        body: "Sessions tailored to your child's needs in a structured, supportive and playful setting, available between 8:30 AM and 5:30 PM, Monday to Friday.",
        photo: t("svc-center.jpg"),
        alt: "A smiling girl in glasses resting her chin on a stack of books",
      },
      {
        id: "home-aba",
        short: "At-home ABA",
        title: "ABA in your home",
        body: "Our therapists work one-on-one with your child in the comfort of home, so learning happens inside your family's natural routines.",
        photo: t("svc-home.jpg"),
        alt: "A smiling boy in a striped shirt sitting cross-legged",
      },
      {
        id: "play-groups",
        short: "Social play groups",
        title: "After-school social play groups",
        body: "After-school hours where children join social play groups, building social skills and friendships with peers.",
        photo: t("svc-play.jpg"),
        alt: "A laughing little girl in a red dress",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech and language therapy",
        body: "Play-based, child-led speech therapy at our center, with thorough evaluations and 30 to 45 minute sessions. Parents get feedback and activities to use at home.",
        photo: t("svc-speech.jpg"),
        alt: "A speech therapist sitting on the floor talking with a young boy",
      },
      {
        id: "school",
        short: "School consultations",
        title: "School consultations",
        body: "Our BCBAs support schools and districts across Massachusetts with staff training, Functional Behavior Assessments and RBT supervision.",
        photo: t("svc-school.jpg"),
        alt: "A cheerful schoolgirl with a backpack and a book balanced on her head",
      },
      {
        id: "evaluations",
        short: "Autism evaluations",
        title: "Comprehensive autism evaluations",
        body: "Get answers and a clear plan, using tools such as the ADOS-2, CARS-2 and Vineland-3. Autism can often be identified as early as 18 to 24 months.",
        photo: t("svc-evaluations.jpg"),
        alt: "A smiling girl with a backpack holding a folder",
      },
    ],
  },

  // /guiding-principles (the six principles and their own lines, shortened)
  values: {
    title: "The principles that guide us",
    items: [
      "Client-centered care: We listen, adapt and tailor our services to the needs of every child and family.",
      "Collaboration and teamwork: The best outcomes come from working together, within our team and with families.",
      "Excellence and growth: We stay informed, apply evidence-based practice and keep growing as a team.",
      "Integrity and trust: Honesty, transparency and clear communication guide everything we do.",
      "Compassion and respect: We meet every situation with empathy and respect each person's dignity.",
      "Accountability: We hold ourselves to the standards of care we set, building a culture of reliability.",
    ],
  },

  // Blog, "What to Do After an Autism Diagnosis" (May 14 2025), by Kate Goslin
  voice: {
    quote: "We prioritize communication, autonomy, joy, and safety. We welcome and support neurodiversity. Our goal is to help your child thrive as themselves.",
    name: "Kate Goslin",
    role: "BCBA, Sunflower Development Center",
  },

  // Home, "Our Streamlined Process"
  steps: {
    title: "Our streamlined process",
    intro: "From a first conversation to your child's first session, we guide you through every stage.",
    items: [
      { title: "Initial consultation", body: "A friendly conversation about your child's needs, concerns and goals, and a chance to ask us anything." },
      { title: "Intake and paperwork", body: "We help you through intake and any required paperwork, so this stage is as easy as possible." },
      { title: "Comprehensive assessment", body: "Observation, interviews and standardized assessments to understand your child's strengths and needs." },
      { title: "Starting services", body: "Therapy begins with your input and approval, often through play-based learning your child enjoys." },
    ],
  },

  where: {
    title: "One welcoming center in Raynham",
    body: "Our center on New State Highway is open Monday to Friday. ABA is also available in your home and in the community, and our school consultations reach districts across Massachusetts.",
    office: { label: "Sunflower Development Center", lines: ["1470 New State Hwy, Ste 20", "Raynham, MA 02767", "Mon to Fri, 8:30 AM to 5:30 PM"] },
    extra: "We accept all MassHealth plans and major insurance providers, and we verify your coverage with you before services begin.",
  },

  socials: [
    { network: "facebook", href: "https://facebook.com/sunflowerdevelopmentcenter" },
    { network: "instagram", href: "https://instagram.com/sunflowerdevelopment/" },
    { network: "google", href: "https://www.google.com/maps/place/Sunflower+Development+Center/@41.9049485,-71.0112205,15z" },
  ],

  order: ["proofs", "services", "approach", "values", "how", "voice", "faq", "start"],

  faqs: [
    {
      q: "What ages do you work with?",
      a: "We specialize in autistic toddlers, preschoolers and school-aged children from about 18 months through 10 years of age, when early support can make a meaningful difference.",
    },
    {
      q: "Does my child need a diagnosis first?",
      a: "Whether your child has just been diagnosed, is waiting for an evaluation, or you are beginning to notice developmental differences, we can talk it through. We also offer comprehensive autism evaluations ourselves.",
    },
    {
      q: "How many hours of ABA will my child need?",
      a: "We recommend at least 10 hours a week. Comprehensive ABA is 25 or more hours a week for children with complex needs; focused ABA is under 25 hours for children who benefit from a more flexible schedule.",
    },
    {
      q: "Is therapy at home or at your center?",
      a: "Both. ABA is available at our Raynham center, in your home and in the community, and your child's needs guide our recommendation. Speech therapy takes place at our center.",
    },
    {
      q: "Do you accept insurance?",
      a: "Yes. We accept all MassHealth plans and major insurance providers. Before services start, we verify your coverage with you and explain what is included.",
    },
    {
      q: "What does an autism evaluation involve?",
      a: "Our clinicians may use the ADOS-2, CARS-2, Vineland-3 and developmental history interviews, depending on your child's age and needs, and give you individualized recommendations and a clear plan for what comes next.",
    },
    {
      q: "Do you offer information in Portuguese?",
      a: "Yes. We publish information about our ABA services in Portuguese. Call us to talk about what your family needs.",
    },
  ],

  start: {
    title: "Let your child shine",
    body: "If you are looking for a place where your child is seen, celebrated and supported as their authentic self, we would love to hear from you.",
    formTitle: "Schedule a consultation",
    formIntro: "Share your details and we will call to talk about your child and the next steps.",
  },

  footer: [
    ["Services", ["In-center ABA", "At-home ABA", "Speech therapy", "Autism evaluations"]],
    ["Families", ["Our approach", "FAQ", "Careers", "Contact us"]],
  ],
  copyrightName: "Sunflower Development Center LLC",
  previewNote: "The logo, CASP badge and words are your own. The photos are the stock images already on your current site, until we use photos of your own center and team.",
};
