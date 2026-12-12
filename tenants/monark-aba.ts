import type { Tenant } from "./types";

// Facts read from monarkaba.org (WordPress/Elementor) on Dec 12 2026: home, /about (and the three
// "About ..." leader pop-ups), /locations, the eight location pages, /center-based-aba,
// /speech-therapy, /occupational-therapy, /parent-training, /aba-therapy, /contact and
// /community-sponsorships.
// The founding story is condensed from Kristen Closson's About pop-up. Leader titles are the ones
// printed under each photo on /about.
// Every photo is their own: the Ottawa photo set (DSC00xxx files) from the Ottawa and center-based
// pages, the Van Wert, Upper Sandusky and Findlay West location photos, and the three leader photos
// from /about. The leader photos are family photos, so each is cropped to the leader alone.
// Family quotes are copied exactly from the home page, cut short so no exclamation mark is quoted.
// Service and approach wording is condensed from their service pages for them to review.

const t = (p: string) => `/t/monark-aba/${p}`;

export const monarkAba: Tenant = {
  slug: "monark-aba",
  name: "MonArk ABA",
  source: "https://monarkaba.org",
  readOn: "Dec 12 2026",

  // Navy and blue artwork on transparent: light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 800, height: 242, alt: "MonArk ABA Therapy" },
  motif: "plain",
  font: "nunito",
  theme: {
    brand: "#1c4760",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe2ef",
    brandDeep: "#026aa7",
    soft: "#eef5fb",
    accent: "#ffaa23",
    accentHover: "#ffbb4d",
    onAccent: "#14263a",
    accentSoft: "#fff1db",
    ink: "#0f2233",
    ink2: "#4b5d6e",
    line: "#d9e4ee",
    deep: "#0d2a40",
    onDeepMuted: "#bcd2e4",
  },

  contact: {
    phone: "(567) 525-4060",
    phoneHref: "tel:+15675254060",
    email: "enrollment@monarkaba.org",
  },
  primaryAction: "Enroll now",

  nav: [
    { href: "#story", label: "Our story" },
    { href: "#where", label: "Locations" },
    { href: "#services", label: "Services" },
    { href: "#team", label: "Founders" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "stage",
    lead: "Helping every child",
    highlight: "shine",
    sub: "Center-based ABA, speech and occupational therapy at eight centers across northwest Ohio, started by a family who could not find ABA close to home for their daughter.",
    background: {
      src: t("hero-ottawa-gym.jpg"),
      alt: "The indoor play gym at MonArk's Ottawa center, with a nest swing, a slide, a trampoline, a seesaw and a play tree on green foam mats",
      position: "center 62%",
    },
    photos: [
      {
        src: t("hero-ottawa-playground.jpg"),
        alt: "The fenced outdoor playground at the Ottawa center, with a climbing tower, slides and a caterpillar tunnel on green turf",
        position: "40% center",
      },
      {
        src: t("hero-van-wert-play-kitchen.jpg"),
        alt: "A play kitchen and a toy shop counter in a room at the Van Wert center",
        position: "center 70%",
      },
    ],
    finderTitle: "Find your nearest center",
  },

  areas: [
    { name: "Lima" },
    { name: "Findlay East" },
    { name: "Findlay West" },
    { name: "Bryan" },
    { name: "Defiance" },
    { name: "Ottawa" },
    { name: "Upper Sandusky" },
    { name: "Van Wert" },
  ],
  settings: [
    { icon: "pin", label: "At our center" },
    { icon: "clock", label: "Monday to Friday, 8:30 am to 5 pm" },
    { icon: "trees", label: "Monthly community outings" },
  ],

  proofs: [
    { icon: "pin", label: "Eight centers across northwest Ohio" },
    { icon: "heart", label: "Co-founded by the mother of a child with autism" },
    { icon: "users", label: "ABA, speech and OT at every center" },
    { icon: "shield", label: "Medicaid and most major insurance plans" },
  ],

  story: {
    eyebrow: "Our story",
    title: "It started with Izzy",
    paragraphs: [
      "MonArk's story started with Izzy. Albert and Kristen Closson wanted to move back to the Putnam County area, but not having ABA for their daughter was a deal breaker. Izzy had received ABA for years in Dallas, Texas, and it had been extremely transformational for her.",
      "The Clossons knew northwest Ohio had almost no ABA care, so they set out to start a company themselves, with no ABA background. As they began, they met the Karhoffs and Sheiletha, and knew they had found a dream ownership team.",
      "Today Emily and Sheiletha lead the quality of care and the growth of MonArk. Albert renovates the centers and Kristen focuses on parent advocacy, so Izzy and all of her buddies can get the care they need to live their best lives.",
    ],
    photo: {
      src: t("story-closson-family.jpg"),
      alt: "The Closson family outdoors by a river, with a young girl, the family dog and Kristen Closson on the right",
      caption: "The Closson family",
      position: "30% center",
    },
  },

  where: {
    title: "Eight centers across northwest Ohio",
    body: "Every MonArk center has therapy rooms, play spaces and group instruction rooms geared toward social skills and future placements, with indoor gyms and outdoor playgrounds for active play. All of our centers welcome tours.",
    extra: "Open Monday to Friday, 8:30 am to 5:00 pm at every location. Closed for major holidays.",
    photo: {
      src: t("where-ottawa-sign.jpg"),
      alt: "The MonArk ABA Therapy sign on the lawn in front of the Ottawa center",
    },
  },

  services: {
    title: "Therapy that works together",
    intro: "ABA, speech and occupational therapy at every center, planned as one team, with a shared data system you can check at any time.",
    draft: true,
    items: [
      {
        id: "center",
        short: "Center based ABA",
        title: "Center-based ABA, 1:1 and with peers",
        body: "1:1 ABA therapy gives your child individualized attention, with time for social, play and group instruction skills alongside peers. Our therapists work closely with BCBAs, speech therapists and occupational therapists on one coordinated plan.",
        photo: t("svc-center-room.jpg"),
        alt: "A therapy room at the Ottawa center with a play table, a book rack, a cube shelf and learning posters on the wall",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech therapy for every way of communicating",
        body: "Whether your child uses spoken language, sign language, picture communication or an AAC system, our speech therapists work with your BCBA to help your child express themselves more clearly and confidently.",
        photo: t("svc-speech-room.jpg"),
        alt: "A room at the Ottawa center with a painted city street mural, a small desk and chair and a peanut ball",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy for everyday independence",
        body: "1:1 sessions with a licensed occupational therapist, typically one hour a week, for fine and gross motor skills, play skills and daily living skills like dressing and self-care.",
        photo: t("svc-ot-gym.jpg"),
        alt: "The indoor gym at the Upper Sandusky center, with a trampoline, a swing and a large blue floor cushion",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training that fits your schedule",
        body: "Customized parent training, from what autism is to complex social and behavioral challenges. Parents can also watch sessions through our closed-circuit viewing system.",
        photo: t("svc-parents-lobby.jpg"),
        alt: "A seating area at the Ottawa center with a red couch, flowers and the MonArk logo on the wall",
      },
      {
        id: "programs",
        short: "Life skills programs",
        title: "Toilet training, feeding and life skills",
        body: "Specialized behavior programs, including toilet training, feeding therapy and other life skills, with cafeterias and therapy rooms designed to promote independence.",
        photo: t("svc-programs-cafeteria.jpg"),
        alt: "The cafeteria at the Van Wert center, with child-sized tables and green chairs",
      },
    ],
  },

  team: {
    title: "Meet MonArk's founders",
    intro: "A parent, a clinician and a family member of someone with autism, who came together to bring ABA to northwest Ohio.",
    style: "portrait",
    people: [
      {
        name: "Emily Karhoff, M.A., BCBA",
        role: "VP Clinical Director & Co-Founder",
        photo: t("emily.jpg"),
        alt: "Emily Karhoff",
        bio: "Grew up in northwest Ohio and has worked in ABA since 2011. She built an ABA program inside a public school and became a BCBA in 2019.",
      },
      {
        name: "Kristen Closson",
        role: "COO & Co-founder",
        photo: t("kristen.jpg"),
        alt: "Kristen Closson",
        bio: "Izzy's mom. She and Albert started MonArk so Izzy could get ABA close to home, and her focus is parent advocacy for every MonArk family.",
      },
      {
        name: "Sheiletha Quinn",
        role: "Co-founder",
        photo: t("sheiletha.jpg"),
        alt: "Sheiletha Quinn",
        bio: "More than 24 years in healthcare and in ABA since 2013. She guides families through inquiry and enrollment, and has seen what ABA can do through her brother-in-law.",
      },
    ],
  },

  reviews: {
    title: "Parents' words",
    intro: "From MonArk parents in Ottawa, Van Wert and Findlay.",
    items: [
      {
        quote: "We started in Lima and moved to Findlay location at the end of April. Our 6 year old made amazing progress through the MonArk ABA services. He started going fulltime at Lima in January and by the end of April was able to transition to part time. He will be graduating in July. This journey has been eye opening and such a great program to help him reduce aggression, express himself with words and being able to tolerate things that he doesn't enjoy.",
        name: "Krystal",
        detail: "Findlay Location Parent",
      },
      {
        quote: "Our life is so much more calm. They not only help and love the kiddos they treat but they teach and help the parents for a much calmer home life.",
        name: "Tina",
        detail: "Van Wert Location Parent",
      },
      {
        quote: "They answer all your questions and inform you on everything when he has a fall, when he has accidents etc. They truly care and involve the kids in everything and I can wholeheartedly say I’m glad we decided to let him go",
        name: "Brittany",
        detail: "Ottawa Location Parent",
      },
    ],
  },

  steps: {
    title: "Getting started at MonArk",
    intro: "Finding services can be a struggle. Our dedicated enrollment specialist is with you through the entire process.",
    items: [
      { title: "Reach out", body: "Call (567) 525-4060, email enrollment@monarkaba.org or fill out our inquiry form." },
      { title: "Talk it through", body: "Our enrollment specialist answers your questions about coverage, which services are available and how the process works." },
      { title: "Tour a center", body: "Every center welcomes tours, so you can see the therapy rooms, gym and playground first." },
      { title: "Your child's plan", body: "After an initial evaluation, you receive long- and short-term goals built around your child." },
    ],
  },

  approach: {
    title: "A safe and engaging place to grow",
    body: "Each center is designed to encourage peer interaction, social skill development and play-based learning, in a safe, nurturing and supportive environment where children can build confidence and thrive.",
    photo: {
      src: t("approach-findlay-west-gym.jpg"),
      alt: "The indoor gym at the Findlay West center, with a blue tube slide, a climbing structure and a play fence",
    },
    points: [
      ["Room to move", "Indoor gyms with trampolines, bikes and train tables, plus outdoor playgrounds, for sensory and motor skill development."],
      ["Spaces for every skill", "Art and craft areas, quiet reading spaces and group instruction rooms for guided peer interaction."],
      ["Safe and secure", "Every facility has key fob entry, security cameras and privacy measures."],
      ["You stay connected", "One shared data system across ABA, speech and OT that parents can access at any time."],
    ],
  },

  order: ["proofs", "story", "where", "services", "team", "reviews", "how", "approach", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is a research-based science and the gold-standard treatment for children with autism. It uses evidence-based methods to build language, social and daily living skills while reducing problematic behaviors.",
    },
    {
      q: "How young can my child start?",
      a: "ABA therapy is provided for children with autism as young as 2 years old. We begin 1:1 with our clinical staff to find and fill the gaps your child is working through.",
    },
    {
      q: "What are your hours?",
      a: "Our clinic-based services are available Monday to Friday, 8:30 am to 5:00 pm, at all of our Ohio locations. We are closed for major holidays.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We accept Ohio Medicaid and most major insurance plans, including Aetna, AmeriHealth Caritas Ohio, Anthem, CareSource, Cigna, Medical Mutual, Molina, Ohio Health Choice, Optum and UnitedHealthcare. We are not accepting Tricare at this time. Don't see your plan? Reach out, as we accept other networks too.",
    },
    {
      q: "Do you offer speech and occupational therapy?",
      a: "Yes, at every center. Speech and occupational therapists plan together with your child's BCBA, and OT sessions are 1:1, typically one hour a week.",
    },
    {
      q: "Can I watch my child's sessions?",
      a: "Yes. Parents can observe sessions through our closed-circuit viewing system, and you can check your child's progress in our shared data system at any time.",
    },
    {
      q: "Do children practice skills outside the center?",
      a: "Yes. We take part in community outings at least monthly, so children can practice their skills in real places.",
    },
  ],

  start: {
    title: "Start at your nearest center",
    body: "Tell us a little about your child and which center is closest, and our enrollment specialist will reach out about coverage, services and next steps.",
    formTitle: "Enroll now",
    formIntro: "Leave your details and our enrollment specialist will contact you.",
  },

  footer: [
    ["Services", ["Center based ABA", "Speech therapy", "Occupational therapy", "Parent training"]],
    ["Locations", ["Bryan", "Defiance", "Findlay East", "Findlay West", "Lima", "Ottawa", "Upper Sandusky", "Van Wert"]],
    ["About", ["About MonArk", "Community & sponsorships", "Careers", "Contact"]],
  ],
  copyrightName: "MonArk ABA",
  previewNote: "Every photo and the logo are from your own website: your Ottawa, Van Wert, Upper Sandusky and Findlay West center photos and the founder photos on your About page.",
};
