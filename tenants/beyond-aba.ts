import type { Tenant } from "./types";

// Facts read from beyondabatherapy.com on Dec 12 2026: home (its About and Our Team sections, steps,
// "Navigating Your Child's Therapy Journey"), /contact, /general-4 (Referrals & Intake), /services-2
// (Speech Therapy), /events and its event pages, /blog and its three posts. The site has no separate
// About or Our Team page: both are anchors on the homepage.
// The service pages are mostly Wix placeholder text, so the service descriptions below are our draft,
// written only from facts on the homepage, the speech page and the team bios.
// The site has no FAQ; the answers below restate facts from the pages above. Their insurance wording
// contradicts itself ("onboarding with major insurance plans" next to an in-network logo list), so no
// insurer is named here.
// Phone: (561) 821-7450 is in the footer of every page and on the intake page; the contact page
// alone shows (561) 881-6789.
// Team headshots: matched by Wix image id to the alt text and heading beside each one on the homepage
// (e87fcf_15fb… Carly, _02a4… Jon, _72cf… Shelby, _042f… Alissa, _55b4… Rina, _e902… Jamisyn).
// Campus photos (team-*, campus-*, speech-touchscreen) are from their blog posts and event pages; they
// show Project Infinity School, which shares the campus. Carly's quote is from the blog post
// "Special Needs Schools in Boca Raton", where she is named CEO and Co-founder of Project Infinity School.
// The hero is their own photo of the campus building (from the Open House event page).
// Placeholders (Unsplash): aba-chess, ot-crayon.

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
    { href: "#team", label: "Our team" },
    { href: "#services", label: "Therapies" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Our campus" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Your child is capable of",
    highlight: "more",
    sub: "Behavioral (ABA), speech and occupational therapy from one trusted team, on the Boca Raton campus we share with Project Infinity School. No waitlist.",
    background: {
      src: t("hero-campus.webp"),
      alt: "The Project Infinity School building under palm trees and live oaks, on the Boca Raton campus Beyond ABA shares",
      position: "100% 62%",
      mobilePosition: "70% 60%",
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
    title: "We understand what you're up against",
    body: "We know how overwhelming it can be to find the right therapies for your child. Every day of waiting feels like a missed opportunity for growth. That's why Beyond ABA brings all the therapies you need together under one roof, so your child can succeed and you can breathe easier.",
    photo: {
      src: t("campus-class.webp"),
      alt: "A teacher leading a class of students at Project Infinity School, on the campus Beyond ABA shares",
    },
    points: [
      ["Trusted therapists who care", "Our board-certified therapists use proven, up-to-date methods tailored to your child's goals, with continual training and close supervision."],
      ["All the services you need", "Behavioral, speech and occupational therapy in one location. No more driving across town or explaining your child's needs over and over."],
      ["A collaborative team", "Our therapists communicate regularly to align on goals and reinforce complementary skills, for a more consistent, productive experience for your child."],
      ["No waitlist", "Ready to begin? So are we. Start your intake, and we immediately begin finding the right therapist for your child."],
      ["Support for the whole family", "We guide you through every step, keep communication open and make sure your voice is heard, because supporting your whole family helps your child succeed."],
    ],
  },

  team: {
    title: "Come meet our therapy team",
    intro: "A team that recognizes strengths and goes beyond the norm to turn potential into progress: behavior analysts, a speech-language pathologist and an occupational therapist, alongside our two cofounders.",
    style: "round",
    people: [
      {
        name: "Carly Weinberg, M.S., M.Ed.",
        role: "Cofounder",
        photo: t("team-carly-weinberg.webp"),
        alt: "Carly Weinberg, cofounder of Beyond ABA",
        bio: "Deep expertise in autism and neurodiversity, with master's degrees in education and applied behavior analysis and a bachelor's in speech and language pathology.",
      },
      {
        name: "Jon Weinberg",
        role: "Cofounder and CEO",
        photo: t("team-jon-weinberg.webp"),
        alt: "Jon Weinberg, cofounder and CEO of Beyond ABA",
        bio: "Also a cofounder of Project Infinity School, with leadership roles at Amazon Web Services, Techstars and TIGER 21 behind him.",
      },
      {
        name: "Shelby Pawelek, M.S., OTR/L",
        role: "Occupational therapist",
        photo: t("team-shelby-pawelek.webp"),
        alt: "Shelby Pawelek, occupational therapist",
        bio: "Over a decade with children with autism and other developmental needs, specializing in sensory integration, behavior strategies and fine motor development.",
      },
      {
        name: "Alissa Doyle, M.A., BCBA",
        role: "Lead Board Certified Behavior Analyst",
        photo: t("team-alissa-doyle.webp"),
        alt: "Alissa Doyle, lead BCBA",
        bio: "Over 10 years with children and adolescents with autism, in clinical, home and school settings.",
      },
      {
        name: "Rina Haham, M.A., CCC-SLP",
        role: "Speech-language pathologist",
        photo: t("team-rina-haham.webp"),
        alt: "Rina Haham, speech-language pathologist",
        bio: "More than a decade in school and clinical settings, with an advanced certificate in pediatric dysphagia from New York Medical College.",
      },
      {
        name: "Jamisyn Derks, BCBA",
        role: "Board Certified Behavior Analyst",
        photo: t("team-jamisyn-derks.webp"),
        alt: "Jamisyn Derks, BCBA",
        bio: "Experienced with pediatric feeding disorders and severe challenging behaviors, she loves partnering closely with families. Off the clock: Pilates, her puppies and an iced latte.",
      },
    ],
  },

  services: {
    title: "Three therapies, one team, one roof",
    intro: "Access some or all of our therapies at one nurturing, family-focused center in the heart of Boca Raton. Our therapists talk regularly, so every session reinforces the next.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "Behavioral therapy (ABA)",
        body: "Applied Behavior Analysis led by Board Certified Behavior Analysts, using proven, up-to-date methods tailored to your child's goals and coordinated with speech and occupational therapy.",
        photo: t("aba-chess.webp"),
        alt: "A father and his son lying on the floor playing a game of chess (placeholder photo)",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Helping your child find their voice, and connect",
        body: "Warm, individualized speech-language therapy that supports how your child communicates, coordinated under one roof with ABA and occupational therapy.",
        photo: t("speech-touchscreen.webp"),
        alt: "A student doing an Earth Day speech therapy activity on a touch screen, on the Project Infinity School campus Beyond ABA shares",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Sensory integration and fine motor skills",
        body: "Occupational therapy from a licensed therapist who specializes in sensory integration, behavior strategies and fine motor development, for children with autism and other developmental needs.",
        photo: t("ot-crayon.webp"),
        alt: "A child's hand gripping a crayon to trace a maze on a worksheet (placeholder photo)",
      },
    ],
  },

  story: {
    eyebrow: "Why Beyond ABA",
    title: "You shouldn't have to settle for disjointed care",
    paragraphs: [
      "Lack of progress, waitlists, staff turnover, endless driving to different providers, managing multiple sets of procedures. If you're frustrated by the care your neurodiverse child receives, you're not alone. And you don't have to keep doing it this way.",
      "Carly and Jon Weinberg cofounded Beyond ABA, and they are also cofounders of Project Infinity School, the school for neurodiverse learners that shares our campus.",
      "“Traditionally, special needs programs place a heavy emphasis on the child's challenges,” Carly says. “But in our experience, it's more effective to start with the child's strengths and abilities. Then, we build other skills using those foundational abilities.”",
      "Here, you'll find one trusted team, one clear plan, and a path that puts your child's potential at the center. Your child is capable of more, and with the right support, meaningful progress is possible.",
    ],
    photo: {
      src: t("campus-student.webp"),
      alt: "A Project Infinity School student smiling in his classroom and holding a fidget toy, on the campus Beyond ABA shares",
      caption: "On our shared campus",
      position: "50% 35%",
    },
  },

  steps: {
    title: "Three simple steps to get started",
    intro: "No phone tag. No runaround. One team that follows up fast, and a real member of our team verifies your insurance benefits before you ever step in the door.",
    items: [
      { title: "Call us", body: "Call (561) 821-7450. Let's talk about the goals for your child and how we can help." },
      { title: "Schedule your child's intake", body: "Together, we'll create a personalized plan to match your child with the right strategies and therapists." },
      { title: "Get started and watch your child succeed", body: "Feel confident as you see your child grow with the right therapies." },
    ],
  },

  where: {
    title: "One campus in the heart of Boca Raton",
    body: "All three therapies happen at one nurturing, family-focused center. We share a campus with Project Infinity School for neurodiverse learners.",
    office: {
      label: "Our center",
      lines: ["2 Southwest 12th Avenue", "Boca Raton, FL 33486"],
    },
  },

  gallery: {
    eyebrow: "Our campus",
    title: "Life on the campus we share",
    intro: "Beyond ABA shares its campus with Project Infinity School, a separate school for neurodiverse learners. A few moments from the school's classrooms and events.",
    items: [
      {
        src: t("campus-concert.webp"),
        alt: "Project Infinity School students performing on stage at the Spring Concert",
        caption: "Spring Concert",
      },
      {
        src: t("campus-math.webp"),
        alt: "A Project Infinity School student working on math skills with counters and a ten frame",
        caption: "Math skills",
        position: "50% 30%",
      },
      {
        src: t("campus-high-five.webp"),
        alt: "A Project Infinity School teacher high-fiving a student for good work",
        caption: "A job well done",
      },
      {
        src: t("campus-summer-camp.webp"),
        alt: "Two boys outdoors at Project Infinity Summer Camp",
        caption: "Summer camp",
        position: "50% 40%",
      },
      {
        src: t("campus-first-day.webp"),
        alt: "Students and a teacher working around a classroom table on the first day of school",
        caption: "First day of school",
      },
    ],
  },

  order: ["proofs", "approach", "team", "services", "story", "how", "where", "gallery", "faq", "start"],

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
      q: "How does payment work?",
      a: "We offer private pay, and our team verifies your insurance benefits before your first visit. Either way, we keep billing simple and transparent. Call us to talk through your plan.",
    },
    {
      q: "Is Beyond ABA a school?",
      a: "No. Beyond ABA is an outpatient medical therapy provider. For families who want an academic setting, our affiliated program Project Infinity School offers academics and enrichment as a separate organization, on the same campus.",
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
    ["Therapies", ["ABA therapy", "Speech therapy", "Occupational therapy"]],
    ["Getting started", ["Referrals and intake", "For referring providers", "FAQ", "Contact us"]],
    ["About", ["About Beyond ABA", "Our team", "Events", "Blog"]],
  ],
  copyrightName: "Beyond ABA",
  previewNote:
    "Your own photos: the six team headshots, plus the campus photos from your blog and events pages (the building in the opening photo, classrooms, Spring Concert, summer camp and the speech therapy activity), which show Project Infinity School on your shared campus. Placeholder stock photos: the ABA and occupational therapy cards only.",
};
