import type { Tenant } from "./types";

// Facts read on Dec 12 2026 from sunshineabatherapies.com, the Indiana practice's own live site (WordPress):
// home, /meet-the-team, /aba-therapy-services/aba-therapy-indiana, /occupational-therapy-in-indiana,
// /speech-therapy-in-indiana, /music-therapy-indiana, /outpatient-therapy-indiana, /diagnostics,
// /insurance-billing, /enroll, /aba-therapy-faqs and /contact-us. Their Gusto job board links to this site.
// Not used: sunshineabatherapy.com (no "ies"). It now returns a Webflow 404, and every Internet Archive
// snapshot of it (Jan 2024 to May 2026) is a different company, a Florida and Georgia practice founded by
// Nicole Wagner. Details and snapshot URLs are in aba-previews-src/sunshine-aba/NOTES.md.
// Every photo is from their own site. Molly Ellis's and Elizabeth Hoover's headshots are cropped to head and
// hair (sleeveless tops), so they are small. The logo is cut from their own 2024 testing-and-referral
// graphic, because the site header only carries a 154px JPEG of it.
// Story paragraphs are paraphrased closely from the co-founders' bios on /meet-the-team.

const t = (p: string) => `/t/sunshine-aba/${p}`;

export const sunshineAba: Tenant = {
  slug: "sunshine-aba",
  name: "Sunshine ABA Therapy",
  source: "https://sunshineabatherapies.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 525, height: 367, alt: "Sunshine ABA Therapy" },
  motif: "plain",
  font: "fredoka",
  theme: {
    brand: "#7a4530",
    onBrand: "#ffffff",
    onBrandMuted: "#f3e1d4",
    brandDeep: "#8a4f36",
    soft: "#fbf4ea",
    accent: "#f0d26a",
    accentHover: "#e8c552",
    onAccent: "#3a2214",
    accentSoft: "#fdf6d8",
    ink: "#2d1f18",
    ink2: "#66544a",
    line: "#eadfd3",
    deep: "#3a2419",
    onDeepMuted: "#e3cfc2",
  },

  contact: {
    phone: "(812) 329-4155",
    phoneHref: "tel:+18123294155",
    email: "admin@sunshineabatherapies.com",
    fax: "(833) 652-2365",
    address: ["443 S. Landmark Ave.", "Bloomington, IN 47403"],
  },
  primaryAction: "Schedule a consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Our team" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    // Their homepage: "we believe every child has a light that deserves to shine"
    lead: "Where every child",
    highlight: "can shine",
    sub: "BCBA-owned ABA, occupational, speech and music therapy for children with autism, with clinics in Bloomington, Martinsville, Mitchell and Linton, Indiana.",
    background: {
      src: t("hero-painting.jpg"),
      alt: "A smiling girl pressing a purple-painted hand onto paper at a craft table",
      position: "72% center",
      mobilePosition: "68% center",
    },
    finderTitle: "Find a clinic near you",
  },

  areas: [{ name: "Bloomington" }, { name: "Martinsville" }, { name: "Mitchell" }, { name: "Linton" }],
  settings: [
    { icon: "pin", label: "In our clinics" },
    { icon: "home", label: "At home" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "award", label: "BCBA-owned and women-operated" },
    { icon: "heart", label: "ABA, occupational, speech and music therapy" },
    { icon: "sparkles", label: "Autism testing from 12 months to young adult" },
    { icon: "users", label: "More than 100 staff members" },
  ],

  approach: {
    title: "Because every child is someone's whole world",
    body: "We believe every child has a light that deserves to shine. Through compassionate care and evidence-based therapies, we help children and families grow, thrive and celebrate each milestone. Our support is clinical, and it is also deeply personal, because we know that for parents, progress means everything.",
    photo: {
      src: t("approach-toothbrush.jpg"),
      alt: "A therapist helping a young boy in a red shirt practice brushing his teeth at the bathroom sink",
    },
    points: [
      ["A caring team", "A team that treats every child like their own, with a personalized plan built after a thorough assessment."],
      ["Trauma-informed ABA", "Trauma-informed ABA, positive behavioral support and strengths-based, holistic programming lead every hour of service."],
      ["One team, many disciplines", "ABA, occupational, speech and music therapy and diagnostics, with our therapists aligning goals so skills carry over everywhere."],
      ["Families in every week", "We involve families in therapy each week, so new skills hold up across the people who matter most in your child's life."],
    ],
  },

  services: {
    title: "Compassionate support, meaningful progress",
    intro: "Individualized programs that help children develop essential skills, build confidence and thrive in everyday life.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "ABA therapy",
        body: "One-on-one therapy with a Registered Behavior Technician, supervised by a BCBA, in the clinic, at home or in the community. We build communication, social and play skills, emotional regulation and self-help skills.",
        photo: t("svc-aba.jpg"),
        alt: "A smiling boy in a red shirt sitting on a therapy ball with his therapist",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "Play-based sessions for fine and gross motor skills, sensory processing, feeding and daily living skills. Outpatient OT is also open to children who don't receive ABA with us.",
        photo: t("svc-ot.jpg"),
        alt: "A boy sorting colorful pieces into a tub while his occupational therapist looks on",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech therapy",
        body: "Evaluation and treatment with a Speech-Language Pathologist for speech, language, social communication, feeding and swallowing, with goals your child can use at home and at school.",
        photo: t("svc-speech.jpg"),
        alt: "A speech therapist in glasses working face to face with a young boy",
      },
      {
        id: "music",
        short: "Music therapy",
        title: "Music therapy",
        body: "A board-certified music therapist uses singing, instruments, rhythm and movement to build communication, social and motor skills, coordinated with your child's ABA goals.",
        photo: t("svc-music.jpg"),
        alt: "A boy looking up from a gold snare drum with a drumstick in hand",
      },
      {
        id: "diagnostics",
        short: "Autism diagnostics",
        title: "Autism testing and evaluation",
        body: "In-person autism evaluations for ages 12 months to young adult. The visit takes about 60 to 120 minutes, and the finished report is ready 2 to 4 weeks later.",
        photo: t("svc-diagnostics.jpg"),
        alt: "A child and an adult making a heart shape together with their hands",
      },
      {
        id: "family",
        short: "Family training",
        title: "Family involvement and training",
        body: "Parents and caregivers are part of therapy every week and are trained to reinforce new skills at home, so progress continues between sessions.",
        photo: t("svc-family.jpg"),
        alt: "A therapist playing with two young boys at an activity cube on the floor",
      },
    ],
  },

  story: {
    eyebrow: "Our story",
    title: "Started by two Indiana moms",
    paragraphs: [
      "Sunshine began as a grassroots effort led by two mothers, Ashley Lehman and Molly Ellis. Ashley grew up in Paoli and Molly in Bloomington, and both are Board Certified Behavior Analysts with master's degrees in Applied Behavior Analysis from Ball State University.",
      "Together they built Sunshine into a women and BCBA operated organization that puts trauma-informed ABA, positive behavioral supports and strengths-based, holistic programming first.",
      "Molly is a special needs parent herself, which shapes how we guide families through therapy and school transitions. Ashley serves as President of the Monroe County Autism Foundation.",
      "Today Sunshine has more than 100 staff members, and in 2024 we opened Sunshine ABA Academy to bring ABA therapy and tailored academics together.",
    ],
    photo: {
      src: t("story-halloween.jpg"),
      alt: "A smiling boy in a blue costume beside a Happy Halloween chalkboard, with a staff member in a cowboy hat",
      position: "20% center",
    },
    signoff: { name: "Ashley & Molly", role: "Co-founders, Sunshine ABA Therapy" },
  },

  team: {
    title: "Meet the Sunshine team",
    intro: "BCBAs, therapists and a diagnostician who know Indiana families, led by our two co-founders.",
    style: "portrait",
    people: [
      {
        name: "Ashley Lehman, BCBA",
        role: "CEO & Co-Founder",
        photo: t("team-ashley.jpg"),
        alt: "Ashley Lehman",
        bio: "Born and raised in Paoli, Indiana, with more than a decade of experience serving individuals with autism.",
      },
      {
        name: "Molly Ellis, BCBA",
        role: "COO & Co-Founder",
        photo: t("team-molly.jpg"),
        alt: "Molly Ellis",
        bio: "Raised in Bloomington and a BCBA since 2018, specializing in early intervention and parent collaboration.",
      },
      {
        name: "Elizabeth Hoover, BCBA",
        role: "Clinical Director",
        photo: t("team-elizabeth.jpg"),
        alt: "Elizabeth Hoover",
        bio: "In ABA since 2017, focused on children with significant challenging behaviors and those moving into school.",
      },
      {
        name: "Mikaela Freeman",
        role: "Executive Director",
        photo: t("team-mikaela.jpg"),
        alt: "Mikaela Freeman",
        bio: "Leads day-to-day operations and keeps our clinics and departments working in step.",
      },
      {
        name: "Courtney Cowden",
        role: "Lead Occupational Therapist",
        photo: t("team-courtney.jpg"),
        alt: "Courtney Cowden",
        bio: "Named the Indiana Occupational Therapy Association's Co-Outstanding Occupational Therapist of the year in 2024.",
      },
      {
        name: "Dr. Chris Holmes, MD",
        role: "Diagnostician",
        photo: t("team-chris-holmes.jpg"),
        alt: "Dr. Chris Holmes",
        bio: "A pediatrician with a special interest in behavioral and developmental pediatrics and autism.",
      },
      { name: "Andrew Benedum, BCBA", role: "Board Certified Behavior Analyst", photo: t("team-andrew-benedum.jpg"), alt: "Andrew Benedum" },
      { name: "Jad Makarem, BCBA", role: "Board Certified Behavior Analyst", photo: t("team-jad-makarem.jpg"), alt: "Jad Makarem" },
    ],
  },

  where: {
    title: "Help is nearby",
    body: "We are accepting new patients at our clinics in Bloomington, Martinsville, Mitchell and Linton. Sessions can also take place at home or in the community.",
    office: {
      label: "Bloomington clinics",
      lines: ["443 and 429 S. Landmark Ave.", "Bloomington, IN 47403"],
    },
    extra: "Martinsville: 494 E. Mahalasville Dr. Mitchell: 1309 W. Main St. Linton: 1600 A Street N.E., Suite 4.",
    photo: {
      src: t("where-building.jpg"),
      alt: "The brick Sunshine ABA Therapy clinic building with its sunrise sign above the entrance",
    },
  },

  steps: {
    title: "How it works",
    intro: "From your first consultation to your child's sessions, we keep the process simple and transparent, so you can focus on your child while we handle the details.",
    items: [
      { title: "Get to know your family", body: "We take time to understand your child's unique needs and your family's goals." },
      { title: "Talk about insurance", body: "Our team walks you through coverage options and makes the process simple." },
      { title: "Create a plan together", body: "A BCBA assesses your child and designs a personalized plan built around their needs and strengths." },
      { title: "See your child thrive", body: "Watch your child grow the skills and confidence to reach new milestones." },
    ],
  },

  order: ["proofs", "approach", "services", "story", "team", "where", "how", "faq", "start"],

  faqs: [
    {
      q: "Which insurance do you work with?",
      a: "We currently work with Indiana Medicaid, Anthem and Anthem Medicaid, MHS, Cigna, Aetna, and UnitedHealthcare and Optum. Our team will work with your provider to confirm benefits and help with the approval process.",
    },
    {
      q: "What should I have ready to enroll?",
      a: "Helpful documents include your child's psychologist evaluation or autism diagnosis, a referral for ABA therapy or letter of medical necessity, any speech or OT referral, an IEP report, a photo of the insurance card and a previous provider's assessment if there is one. If you don't have everything, that's okay. We can talk through it together.",
    },
    {
      q: "How many hours of ABA will my child need?",
      a: "It depends on your child. Some children benefit from 10 to 15 hours a week, while others need 20 to 40 hours for more intensive support. Hours are set after an individualized evaluation, and a referral does not automatically mean a 40 hour week.",
    },
    {
      q: "Will my child have their own therapist?",
      a: "Yes. Your child works with a Registered Behavior Technician who has completed intensive training and passed the RBT exam, and who is supervised by a BCBA every week.",
    },
    {
      q: "Do parents take part?",
      a: "Yes. Family involvement is a requirement for services at Sunshine, so the skills your child learns carry over to the people who matter most in their life.",
    },
    {
      q: "Can my child get OT without ABA?",
      a: "Yes. Children receiving ABA with us can have an occupational therapy evaluation and treatment on site, and we also offer outpatient pediatric OT to children who do not receive ABA therapy.",
    },
    {
      q: "How does autism testing work?",
      a: "Submit the diagnostics enrollment form, then our scheduler calls you and collects the required documents. The in-person evaluation takes about 60 to 120 minutes, and the finished report is ready 2 to 4 weeks later. Appointments are billed to insurance or set up as private pay.",
    },
  ],

  start: {
    title: "We are accepting new patients",
    body: "Tell us a little about your child and our team will be in touch to talk through services, insurance and next steps.",
    formTitle: "Schedule a consultation",
    formIntro: "Leave your details and our team will reach out.",
  },

  footer: [
    ["Services", ["ABA therapy", "Occupational therapy", "Speech therapy", "Music therapy", "Autism diagnostics"]],
    ["Locations", ["Bloomington", "Martinsville", "Mitchell", "Linton"]],
    ["About", ["Meet the team", "Careers", "Insurance & billing", "FAQs", "Contact us"]],
  ],
  copyrightName: "Sunshine ABA Therapy",
  previewNote: "Every photo and the logo are from your own website, including your team headshots and your clinic building.",
};
