import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from midwestautismaba.com (a Duda site, "Website by SAASY CLOUD"), the Northfield,
// Minnesota clinic's own pages: home, /about-aba-therapy, /aba-services (EIDBI, CMDE, family training and the
// insurance FAQs), /our-team, /megan-bio, /mandy-bio, /ellie-bio, /jocelyn-bio, /contact and /intake-form.
// Every fact and photo is logged with its URL in aba-previews-src/midwest-autism-aba/NOTES.md.
// Their site has no photos of the clinic, the team at work or their families. The child photos here are the stock
// images their own site already uses (home, /aba-services, /about-aba-therapy, /our-team, /contact), labelled as
// placeholders in alt text and previewNote. The leadership headshots are the coloured-background versions on
// /our-team. The logo is theirs, with the mark and the name set side by side so it reads at header size.
// Insurers: the nine named in the /aba-services insurance FAQ; six logos come from the homepage strip.
// Medica and UnitedHealthcare have no logo on their site, and their BlueCross BlueShield logo is a stacked
// mark that is unreadable at strip height, so those three render as wordmarks.
// Opening hours are left out on purpose: the footer says 8:00 to 4:00, the homepage FAQ says 8:00 to 4:30.
// No reviews are published, and the site links no company social profiles (only four personal LinkedIn pages).

const t = (p: string) => `/t/midwest-autism-aba/${p}`;
const m = (p: string) => `/t/midwest-autism-aba/team/${p}`;

export const midwestAutismAba: Tenant = {
  slug: "midwest-autism-aba",
  name: "Midwest Autism ABA",
  source: "https://www.midwestautismaba.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 631, height: 160, alt: "Midwest Autism ABA" },
  motif: "plain",
  font: "outfit",
  // the deep teal of their wordmark, with the orange of their icon tiles as the accent
  theme: {
    brand: "#0f635c",
    onBrand: "#ffffff",
    onBrandMuted: "#cbeee6",
    brandDeep: "#0d5650",
    soft: "#e6f5f2",
    accent: "#ff8d4e",
    accentHover: "#f27a38",
    onAccent: "#2a1305",
    accentSoft: "#ffeadd",
    ink: "#14302d",
    ink2: "#465c59",
    line: "#d6e6e2",
    deep: "#0b3f3b",
    onDeepMuted: "#bfe0da",
  },

  contact: {
    phone: "(763) 200-4374",
    phoneHref: "tel:+17632004374",
    email: "intake@midwestautism.com",
    address: ["1403 Heritage Dr, Ste A", "Northfield, MN 55057"],
  },
  primaryAction: "Request ABA services",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#approach", label: "Our approach" },
    { href: "#team", label: "Our team" },
    { href: "#insurance", label: "Insurance" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // their own tagline: "Where Young Minds Bloom"
    lead: "Where young minds",
    highlight: "bloom",
    sub: "Play-based, family-centered ABA therapy for children ages 18 months to 8 years, at our clinic in Northfield, Minnesota.",
    background: {
      src: t("hero-magnifier.jpg"),
      alt: "A boy and a girl lie in the grass watching a butterfly through a magnifying glass (placeholder photo)",
      position: "76% 45%",
      mobilePosition: "88% 45%",
    },
    finderTitle: "Therapy at our Northfield clinic",
  },

  areas: [{ name: "Northfield, Minnesota" }],
  settings: [
    { icon: "pin", label: "At our Northfield clinic" },
    { icon: "clock", label: "Part-time or full-time" },
    { icon: "heart", label: "With family training" },
  ],

  proofs: [
    { icon: "award", label: "100% RBT-certified staff" },
    { icon: "users", label: "Licensed mental health and BCBA leadership" },
    { icon: "heart", label: "Family-centered philosophy" },
    { icon: "school", label: "Local connections with schools, primary care and providers" },
    { icon: "sparkles", label: "Ages 18 months to 8 years" },
  ],

  approach: {
    title: "Play-based, child-led ABA",
    body: "We believe children thrive when learning feels like play. By following each child's natural interests, we create a safe, engaging space where skills develop naturally. Instead of rigid drills, therapy is woven into the games, toys and activities your child enjoys.",
    photo: {
      src: t("approach-sensory-bin.jpg"),
      alt: "A toddler digs her hands into a sensory bin of dried corn on a play mat outdoors (placeholder photo)",
    },
    points: [
      ["Increased engagement", "Children are more motivated when therapy feels fun and relevant."],
      ["Natural skill development", "Play gives real-life chances to practice social, communication and problem-solving skills."],
      ["Reduced anxiety", "A child-led pace builds comfort and confidence."],
      ["Better generalization", "Skills learned through play carry over to home, school and community."],
      ["Stronger relationships", "Play strengthens connections between children, families and therapists."],
    ],
  },

  services: {
    title: "Our core services",
    intro: "Early, individualized, evidence-based care, from your child's first evaluation through therapy and family training.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "individual-clinic",
        short: "Early intervention",
        title: "Early intervention and in-clinic therapy",
        body: "In-clinic programs tailored to your child's developmental needs, focusing on communication, social interaction, play and daily living skills. Hours may be part-time or full-time, depending on what our clinical team identifies as medically necessary.",
        photo: t("svc-early-intervention.jpg"),
        alt: "A smiling boy raises his fists in excitement at a classroom table (placeholder photo)",
      },
      {
        id: "eidbi-behavior",
        short: "EIDBI",
        title: "EIDBI services",
        body: "Minnesota's Early Intensive Developmental and Behavioral Intervention benefit, delivered through personalized therapy plans, evidence-based strategies for communication, social and self-help skills, family training and collaboration with schools and providers.",
        photo: t("svc-eidbi-blocks.jpg"),
        alt: "A child stacks colorful building blocks on a play table (placeholder photo)",
      },
      {
        id: "cmde",
        short: "CMDE",
        title: "Comprehensive Multidisciplinary Evaluations",
        body: "Many children need a CMDE before EIDBI therapy begins. Our licensed mental health professionals assess development and behavior, determine eligibility for autism-related services and give you a clear picture of your child's strengths and needs.",
        photo: t("svc-cmde.jpg"),
        alt: "A clinician in glasses smiles as a young boy plays with wooden toys at a table (placeholder photo)",
      },
      {
        id: "family-training",
        short: "Family training",
        title: "Family training",
        body: "Children make the greatest gains when families are active partners. We offer hands-on skill-building for parents and caregivers, sibling involvement, practical strategies for home and community, and ongoing guidance from our clinical team.",
        photo: t("svc-family-training.jpg"),
        alt: "A woman and a young girl with a backpack share a laugh (placeholder photo)",
      },
    ],
  },

  story: {
    eyebrow: "Our philosophy",
    title: "Every family deserves to feel supported",
    paragraphs: [
      "At Midwest Autism ABA, we believe every child deserves the chance to thrive and every family deserves to feel supported. Co-owners Mandy Schloesser and Megan Manty bring over 20 years of combined experience and a shared passion for compassionate, high-quality autism services.",
      "Our clinic unites licensed mental health professionals and Board Certified Behavior Analysts in both clinical and executive leadership. This collaborative model is rare in ABA clinics, and it lets us blend behavioral and mental health perspectives for truly integrated, whole-child care.",
      "As the sister company of Midwest Autism & Psychological Services (MAPS), we offer families a continuum of care: evaluations and mental health support at MAPS, and play-based ABA therapy and family training here in Northfield.",
    ],
    photo: {
      src: t("story-wheat-field.jpg"),
      alt: "A young boy reaches out over the tops of a wheat field (placeholder photo)",
      position: "26% 50%",
    },
    signoff: { name: "Mandy Schloesser and Megan Manty", role: "Co-owners" },
  },

  values: {
    title: "Compassionate, respectful ABA",
    items: [
      "Centered on your child and family: From day one, we listen to your goals, concerns and hopes, and involve you fully in selecting therapy targets and methods.",
      "Dignity and choice: We prioritize your child's comfort and autonomy, offer choices, and honor their moods, pace and preferences.",
      "Trust through play and partnership: Rather than rigid protocols, our team fosters connection through play and shared discovery.",
    ],
  },

  voice: {
    quote: "Through play, children learn not only skills, but confidence, joy, and connection.",
    name: "Midwest Autism ABA",
    role: "Our approach",
  },

  steps: {
    title: "Starting with Midwest Autism ABA",
    intro: "We guide you through every step, from the intake form to your child's first session.",
    items: [
      { title: "Send us the intake form", body: "Tell us about your child, your insurance and what you would like help with, from communication to toilet training." },
      { title: "We verify your benefits", body: "Our team contacts your insurance provider, verifies coverage and walks you through any costs or authorizations." },
      { title: "Evaluation, if needed", body: "Many plans require a referral, a diagnostic evaluation or a CMDE first. Our licensed professionals can complete the CMDE." },
      { title: "Therapy begins", body: "Your child starts a play-based plan built around their strengths, part-time or full-time as medically necessary." },
    ],
  },

  team: {
    title: "Meet our leadership team",
    intro: "Licensed mental health professionals and a BCBA in clinical and executive leadership, a model that is rare in ABA clinics.",
    style: "portrait",
    people: [
      {
        name: "Megan Manty, M.S., LPCC, QSP",
        role: "Co-Owner",
        photo: m("megan-manty.jpg"),
        alt: "Megan Manty",
        bio: "Founder of MAPS and a member of Minnesota's EIDBI Advisory Board.",
      },
      {
        name: "Mandy Schloesser, M.A., LPCC, QSP",
        role: "Co-Owner",
        photo: m("mandy-schloesser.jpg"),
        alt: "Mandy Schloesser",
        bio: "Leads initial assessments, CMDEs and clinical supervision.",
      },
      {
        name: "Ellie Bungum, BCBA, LBA, QSP",
        role: "Clinical Director",
        photo: m("ellie-bungum.jpg"),
        alt: "Ellie Bungum",
        bio: "A BCBA with over five years in ABA and a passion for progress monitoring.",
      },
      {
        name: "Jocelyn Sheehan",
        role: "Director of Center Operations and Intake",
        photo: m("jocelyn-sheehan.jpg"),
        alt: "Jocelyn Sheehan",
        bio: "Manages enrollment, intake and scheduling for new families.",
      },
    ],
  },

  where: {
    title: "One clinic in Northfield, built for play",
    body: "Our clinic is designed to feel calm and welcoming, with natural colors that reflect growth and balance. Therapy rooms are bright, child-friendly and filled with toys and materials, and there are spaces where families can observe and take part.",
    office: { label: "Clinic", lines: ["1403 Heritage Dr, Ste A", "Northfield, MN 55057"] },
    extra: "Open Monday to Friday, with on-site parking and handicap accessibility.",
    photo: {
      src: t("contact-field.jpg"),
      alt: "Two children run hand in hand across a sunlit meadow (placeholder photo)",
    },
  },

  order: ["proofs", "services", "approach", "story", "values", "how", "voice", "team", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is a well-established, evidence-based treatment for children with autism, backed by extensive research and clinical success. It helps children develop essential skills and greatly improves quality of life for children and their families.",
    },
    {
      q: "What ages do you work with?",
      a: "We serve children ages 18 months to 8 years, with a strong focus on early intervention to get children school-ready.",
    },
    {
      q: "How many hours per week do children attend therapy?",
      a: "Therapy plans are customized for each child and may range from part-time to full-time, based on what our clinical team determines is medically necessary.",
    },
    {
      q: "What makes your ABA therapy different?",
      a: "We use a play-based, child-led approach guided by a team of licensed mental health professionals and BCBAs, blending behavioral and mental health perspectives for whole-child care.",
    },
    {
      q: "Do parents take part in therapy?",
      a: "Yes. Family training is a core part of our model. We equip parents and caregivers with skills to support their child at home and in the community, and siblings can be involved too.",
    },
    {
      q: "Are your services covered under EIDBI?",
      a: "Yes. Minnesota's Early Intensive Developmental and Behavioral Intervention (EIDBI) benefit covers medically necessary ABA therapy for children and young adults with autism spectrum disorder and related conditions.",
    },
    {
      q: "Do I need a referral to start services?",
      a: "In most cases, yes. Many insurance providers require a referral, a diagnostic evaluation or a CMDE before therapy can begin. We will guide you through these steps to make the process as smooth as possible.",
    },
    {
      q: "What costs should I expect?",
      a: "Coverage varies by plan, but many families pay little to no out-of-pocket costs for ABA therapy under EIDBI or through their insurance provider. We explain any co-pays, deductibles or fees up front.",
    },
  ],

  start: {
    title: "Begin your child's journey",
    body: "Have questions, or ready to start services? We would love to hear from you and help your child bloom.",
    formTitle: "Request ABA services",
    formIntro: "Leave your details and our intake team will be in touch soon.",
  },

  footer: [
    ["Services", ["Early intervention", "EIDBI", "CMDE", "Family training"]],
    ["About", ["About ABA therapy", "Our team", "Our space", "Employment"]],
    ["Families", ["Insurance", "FAQs", "Intake form", "Contact"]],
  ],
  copyrightName: "Midwest Autism ABA",
  previewNote: "The logo, the leadership headshots and the insurer logos are from your own website. The child photos are the stock images already on your site, used as placeholders until your Northfield clinic and team can be photographed.",

  insurance: {
    title: "Insurance we accept",
    intro: "We are in-network with these plans, and our team will verify your benefits before therapy begins.",
    items: [
      { name: "BlueCross BlueShield" },
      { name: "HealthPartners", logo: t("ins-healthpartners.svg") },
      { name: "Hennepin Health", logo: t("ins-hennepin.png") },
      { name: "Medica" },
      { name: "Medicaid", logo: t("ins-medicaid.png") },
      { name: "PrimeWest", logo: t("ins-primewest.png") },
      { name: "South Country Health Alliance", logo: t("ins-south-country.png") },
      { name: "UCare", logo: t("ins-ucare.png") },
      { name: "UnitedHealthcare" },
    ],
    note: "Plan not listed? Please reach out. We may be able to work with out-of-network benefits or guide you toward funding options such as Minnesota's EIDBI program.",
  },
};
