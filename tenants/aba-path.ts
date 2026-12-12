import type { Tenant } from "./types";

// Facts read from theabapath.com on Dec 12 2026: home, /about-us-1, /applied-behavior-analysis,
// /services, /services-1-1 (BCBA On Demand), /academic-all-stars, /camp-social-explorers,
// /gettingstarted, /referral-process-questionnaire, /faqs, /resources-1, /careers, /contact-us,
// /the-knowledge-nook and its homeschool program page. /services-2 and /services-4-2 are unedited
// Squarespace template pages ("Dream it. Build it.", "The Atlas Project"), so nothing is used from
// them. Their phone (813) 475-4665 is plain text on the site, with no tel: link; it is linked here.
// No team, founder or family reviews appear on the site, so team, story, gallery, reviews and voice
// are left out. The "values" band lists areas their ABA page says therapy can help with.
// Photos: we checked every page, the summer camp pages included. Every image is stock (Getty, incl.
// the About page's "GettyImages-492365713.jpg", Unsplash via Squarespace, Pexels, Canva), a ChatGPT
// schedule graphic or a designed banner, with no photos of their own staff, clinic or campers. So
// every photo here is an Unsplash placeholder, labelled in its alt text and in previewNote.
// Unsplash IDs (short / image): hero group yMu4qkqCNxY (photo-1721930878634-41c6f5f0746f), hero
// therapy XWSh8Z-r5Rg (photo-1728138240695-54ebc33215f2), hero jenga geNNFqfvw48
// (photo-1489850846882-35ef10a4b480), approach ImFb9GgsVLo (photo-1779029440001-17513f65fdf5),
// direct -X6HyQlHCto (photo-1714646793453-e17fece09c2c), parents k9OqVfJRWlI
// (photo-1595950009887-e9842bcbc1ae), social NIYHtJKXKQE (photo-1771577125789-93dc33e63f31),
// speech Ix-axXotEg0 (photo-1753892208868-a26e9966e770), academic wr2OzAO5fpc
// (photo-1758685733926-00cba008215b), camp yp7pQjhcy6o (photo-1758685734470-a75109299497).
// Logo: their own "ABA Therapy2.png" (transparent, navy #013e77). #115c8d is the blue on their site.

const t = (p: string) => `/t/aba-path/${p}`;

export const abaPath: Tenant = {
  slug: "aba-path",
  name: "ABA Path",
  source: "https://www.theabapath.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 1043, height: 383, alt: "ABA Path" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#013e77",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe0f2",
    brandDeep: "#115c8d",
    soft: "#eef4fa",
    accent: "#a9c8e8",
    accentHover: "#93b8df",
    onAccent: "#012a52",
    accentSoft: "#e3eef8",
    ink: "#13253a",
    ink2: "#4b5a6b",
    line: "#d9e3ee",
    deep: "#012a52",
    onDeepMuted: "#b7cbe0",
  },

  contact: {
    phone: "(813) 475-4665",
    phoneHref: "tel:+18134754665",
    email: "intake@theabapath.com",
    fax: "(813) 422-7829",
    address: ["5001 West Lemon Street", "Tampa, FL 33609"],
  },
  primaryAction: "Start therapy now",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Where we work" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQs" },
  ],

  hero: {
    layout: "mosaic",
    // Home page: "Teaching independence in all areas of life. Let's find your awesome"
    lead: "Let's find",
    highlight: "your awesome",
    sub: "ABA therapy that teaches independence in all areas of life, at home, at school and in the community across Tampa Bay, Flagler and Volusia, with speech therapy, tutoring and a summer camp too.",
    background: {
      src: t("hero-group.jpg"),
      alt: "A group of children crouched around a small yellow box outdoors, looking at what is inside (placeholder photo)",
      position: "50% 40%",
    },
    photos: [
      {
        src: t("hero-group.jpg"),
        alt: "A group of children crouched around a small yellow box outdoors, looking at what is inside (placeholder photo)",
        position: "50% 40%",
      },
      {
        src: t("hero-therapy.jpg"),
        alt: "A smiling man sitting on the floor and handing a toy to a little boy in a playroom (placeholder photo)",
        position: "38% 50%",
      },
      {
        src: t("hero-jenga.jpg"),
        alt: "A boy carefully pulling a block from a wooden block tower (placeholder photo)",
        position: "60% 50%",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [
    { name: "Hillsborough" },
    { name: "Pinellas" },
    { name: "Pasco" },
    { name: "Hernando" },
    { name: "Flagler" },
    { name: "Volusia" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
    { icon: "video", label: "By telehealth" },
  ],

  proofs: [
    { icon: "users", label: "For children to adults, from mild behavior to academics" },
    { icon: "shield", label: "In-network with Aetna, Cigna, Humana, Tricare and more" },
    { icon: "home", label: "At home, at school, in the community or by telehealth" },
    { icon: "sparkles", label: "ABA, speech therapy, tutoring and a summer camp" },
  ],

  services: {
    layout: "grid",
    title: "Support for every part of the path",
    intro: "One-on-one therapy, parent training, social skills groups and school readiness, plus speech therapy, academics and a summer program, from one team.",
    items: [
      {
        id: "direct",
        short: "Direct therapy",
        title: "One-on-one direct therapy",
        body: "Your child learns the skills in their individualized behavior plan, working with our Registered Behavior Technicians, Board Certified Assistant Behavior Analysts and Board Certified Behavior Analysts.",
        photo: t("svc-direct.jpg"),
        alt: "An adult and a young boy cutting and gluing colored paper together at a white table (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent caregiver training",
        title: "Parent and caregiver training",
        body: "One-on-one training on the behaviors that happen with your child: in-the-moment advice, answers to your questions, and ways to prevent behaviors before they start.",
        photo: t("svc-parents.jpg"),
        alt: "A man sitting in a living room while two young boys play with toys on the floor (placeholder photo)",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Group therapy for learners who need help with social skills. Each group is individualized to focus on the skills that group is working on.",
        photo: t("svc-social.jpg"),
        alt: "A man sitting on the grass in a park, talking with a group of boys gathered around him (placeholder photo)",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech-language therapy",
        body: "Help your child find their voice with our Speech-Language Therapy services, available for self-pay and scholarship funding. Spots are limited.",
        photo: t("svc-speech.jpg"),
        alt: "A teacher in a long-sleeved shirt leaning over a boy's desk to help him read (placeholder photo)",
      },
      {
        id: "academics",
        short: "Academic All Stars",
        title: "Academic All Stars and tutoring",
        body: "A Home Education Instructional Program for children receiving ABA with us: small groups, personalized instruction and ABA-informed strategies, plus tutoring with Precision Teaching. Step Up For Students FES-UA funding can be used.",
        photo: t("svc-academic.jpg"),
        alt: "A teacher helping a young boy with his math work at a desk in front of a chalkboard (placeholder photo)",
      },
      {
        id: "camp",
        short: "Camp Social Explorers",
        title: "Camp Social Explorers",
        body: "A neurodiverse-friendly summer program in small groups: STEM and STEAM, creative arts, outdoor activities and guided peer interaction, with ABA support available if needed. All ages and siblings welcome.",
        photo: t("svc-camp.jpg"),
        alt: "A boy in a lab coat and gloves doing a science experiment with a teacher (placeholder photo)",
      },
    ],
  },

  approach: {
    // About page, "The ABA Path Way" and "Who We Are"
    title: "The ABA Path way",
    body: "Our mission is to provide ABA services that bring our science into a family-friendly environment. We take pride in applying our values and knowledge so that every caregiver feels confident putting strategies to work and seeing progress.",
    photo: {
      src: t("approach-beach.jpg"),
      alt: "Two young boys building a sandcastle together at the edge of the sea (placeholder photo)",
    },
    points: [
      ["A whole team behind you", "When your family chooses ABA Path, you have an entire team who will support you and work together to find the best solution for your journey."],
      ["Where behavior happens", "We work with you to address behavior where it occurs: at home, at school and in the community. Telehealth lets you connect with us from home too."],
      ["Research-based, field-tested", "Techniques backed by the science of behavior, individualized to the person we're working with."],
      ["Progress you can measure", "We use Precision Teaching and the Standard Celeration Chart across our therapy to set goals, track progress and build fluency."],
    ],
  },

  where: {
    title: "Serving Tampa Bay, Flagler and Volusia",
    body: "Our services are available across Florida's West Coast, in Hillsborough, Pinellas, Pasco and Hernando Counties. We also provide in-home, school and community-based therapy throughout Flagler and Volusia Counties.",
    office: { label: "ABA Path", lines: ["5001 West Lemon Street", "Tampa, FL 33609"] },
    extra: "Open Monday to Friday, 8:30 am to 5:30 pm.",
  },

  steps: {
    title: "Getting started with ABA Path",
    intro: "Depending on the hours you need and where you live, we might be able to help right away.",
    items: [
      { title: "Tell us about your child", body: "Fill out our short inquiry or call (813) 475-4665. If we can serve you, we email a welcome note with your intake packet." },
      { title: "Insurance approval", body: "Once the packet is back, we verify your insurance and check on the authorization throughout the week." },
      { title: "Your assessment", body: "An analyst assesses your child at home, at school or in the community and recommends the right services." },
      { title: "Pairing sessions", body: "The first one to three sessions build rapport, so your child learns that good things happen when their therapist is there." },
    ],
  },

  // From their ABA page: "ABA Therapy can help improve many areas of life including"
  values: {
    title: "ABA can help in many areas of life",
    items: ["Communication", "Social skills", "Toilet training", "Self-care and life skills", "Play and leisure", "Academics", "Job training", "Overall independence"],
  },

  order: ["proofs", "services", "approach", "where", "how", "values", "faq", "start"],

  faqs: [
    {
      q: "Who do you serve?",
      a: "Everyone from children to adults, with varying diagnoses and needs, from mild behavior to academic concerns and everything in between.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We are in-network with Aetna, Cigna, Humana, Tricare, United Healthcare and Blue Cross Blue Shield, and we accept the Family Empowerment Scholarship and self-funded clients. Medicaid plans we accept: CMS (Sunshine Title 19 and Title 21), UHC Medicaid and Simply Medicaid. For Sunshine Health plans there is currently a significant waitlist for new clients.",
    },
    {
      q: "What if I'm paying myself?",
      a: "Ask us about our flexible payment plan. We accept personal checks, VISA and Mastercard, and our Resources page lists scholarships and grants that can help.",
    },
    {
      q: "What happens after the intake packet?",
      a: "We start the insurance verification process and wait for the insurer to approve treatment. That timeline depends on your carrier, so we check on it throughout the week and let you know as soon as it's approved. One of our analysts then contacts you to set up the assessment.",
    },
    {
      q: "What are the first few sessions like?",
      a: "The first one to three sessions are pairing sessions. Your therapist builds rapport by pairing themselves with the things your child enjoys, which makes therapy more effective from the start.",
    },
    {
      q: "Do you offer speech therapy?",
      a: "Yes. Our Speech-Language Therapy services are available for self-pay and scholarship funding, and spots are limited, so contact us to ask about availability.",
    },
    {
      q: "Can I see a BCBA without weekly therapy?",
      a: "Yes, through BCBA On Demand: one-on-one consultations on behavior strategies, routines, school collaboration and more, without regular weekly treatment. Sessions are a minimum of 50 minutes. For private pay and scholarship families it's $180 per session, and with insurance we can try to obtain authorization.",
    },
    {
      q: "Is there a summer program?",
      a: "Yes. Camp Social Explorers is a structured summer education and enrichment program at our West Lemon Street location, 8:30 am to 4:30 pm with half days available. Step Up For Students scholarships are accepted, and ABA support is available if needed.",
    },
  ],

  start: {
    title: "Let's take the first step together",
    body: "Tell us a little about your child, and our Intake Team will reach out to talk through services, funding and next steps.",
    formTitle: "ABA therapy inquiry",
    formIntro: "Not sure yet about starting ABA? Send a short inquiry and our Intake Team will reach out.",
  },

  footer: [
    ["Services", ["Direct therapy", "Parent caregiver training", "Social skills groups", "Speech therapy", "Academic All Stars", "Camp Social Explorers"]],
    ["Families", ["Getting started", "FAQs", "Resources", "BCBA On Demand", "Refer someone", "Contact us"]],
    ["About", ["About us", "What is ABA", "The Knowledge Nook", "Careers"]],
  ],
  copyrightName: "ABA Path",
  previewNote: "Every photo here is an Unsplash placeholder (the three hero photos, the approach photo and the six service photos): the images on your current site are stock or graphics, and we found no photos of your own team, clinic or campers. The words, services, steps and insurance list come from your own pages.",
};
