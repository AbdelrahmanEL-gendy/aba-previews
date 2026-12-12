import type { Tenant } from "./types";

// Facts read from epicenteraba.com on Dec 12 2026: home, /why-epicenter (the clinic tour and its
// captions), /about-aba-therapy (About Us: founders' letter and team list), /services,
// /aba-therapy-services, /speech-language-services, /academics, /diagnosis, /school,
// /aba-therapy-covered-by-insurance, /faq, /contact-us, /parent-training and the team bios
// (Marnie Katz, Mark Shankman, Frankie Haupricht).
// Every photo is from their own site: the Solon clinic tour (768px originals, shown as tiles),
// the home page share image and staff photo, the speech page video still, the ribbon cutting
// and the About Us headshots. Family quotes are copied exactly from their home page.
// Service descriptions are condensed from their pages for them to review.

const t = (p: string) => `/t/epicenter-aba/${p}`;

export const epicenterAba: Tenant = {
  slug: "epicenter-aba",
  name: "Epicenter ABA Therapy",
  source: "https://www.epicenteraba.com",
  readOn: "Dec 12 2026",

  // Black lettering: usable on light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 278, height: 103, alt: "Epicenter ABA Therapy" },
  motif: "plain",
  font: "lexend",
  theme: {
    brand: "#1d5c66",
    onBrand: "#ffffff",
    onBrandMuted: "#d3eaee",
    brandDeep: "#1a6470",
    soft: "#eaf5f5",
    accent: "#5ad88d",
    accentHover: "#46c87b",
    onAccent: "#0d2b1c",
    accentSoft: "#e2f7ea",
    ink: "#12292d",
    ink2: "#475d61",
    line: "#d4e5e6",
    deep: "#0f3237",
    onDeepMuted: "#b8d5d9",
  },

  contact: {
    phone: "216.508.4050",
    phoneHref: "tel:+12165084050",
    email: "Intake@EpicenterABA.com",
    address: ["6565 Davis Industrial Parkway", "Solon, OH 44139"],
  },
  primaryAction: "Request services",

  nav: [
    { href: "#gallery", label: "Our clinic" },
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "mosaic",
    lead: "Where play meets",
    highlight: "progress",
    sub: "Play-based, individualized ABA therapy, speech-language therapy and on-site tutoring from a family-owned team, in our Solon clinic, at school or at home.",
    background: {
      src: t("hero-rock-wall.webp"),
      alt: "A young boy climbing the rock wall in the indoor gym at Epicenter's Solon clinic",
      position: "55% center",
    },
    photos: [
      {
        src: t("hero-rock-wall.webp"),
        alt: "A young boy climbing the rock wall in the indoor gym at Epicenter's Solon clinic",
        caption: "Our indoor gym",
        position: "55% center",
      },
      {
        src: t("hero-town-center.webp"),
        alt: "Two children playing dress-up in the Town Center, one in a police hat and vest, with an Epicenter staff member nearby",
        caption: "Town Center",
        position: "75% center",
      },
      {
        src: t("hero-sensory.webp"),
        alt: "Two children exploring a light-up wall panel in the sensory room",
        caption: "Sensory room",
        position: "10% center",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Solon" }, { name: "Greater Cleveland" }, { name: "Northeast Ohio" }],
  settings: [
    { icon: "pin", label: "In our Solon clinic" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school or daycare" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "sparkles", label: "An 11,000 sq. ft. clinic with a full indoor gym" },
    { icon: "users", label: "A BCBA, case manager and RBTs for every child" },
    { icon: "heart", label: "ABA, speech and on-site tutoring under one roof" },
    { icon: "home", label: "Family-owned, serving Greater Cleveland since 2018" },
  ],

  gallery: {
    eyebrow: "Take a peek inside",
    title: "Our 11,000 sq. ft. dream clinic in Solon",
    intro: "A full indoor gym, sensory rooms, an imaginative Town Center, art and lunch rooms and school-ready classrooms. Every photo here was taken inside our Solon clinic.",
    items: [
      {
        src: t("tour-town-center.webp"),
        alt: "The Town Center play street, with storefronts under a hanging Epicenter Town Center sign",
        caption: "Town Center",
      },
      {
        src: t("tour-ice-cream.webp"),
        alt: "A girl choosing from the menu at the Town Center ice cream shop",
        caption: "Town Center ice cream",
        position: "35% center",
      },
      {
        src: t("tour-rock-wall.webp"),
        alt: "Two children climbing the indoor gym rock wall above a crash pad of large cushions",
        caption: "Rock wall and crash pad",
        position: "40% center",
      },
      {
        src: t("tour-sensory.webp"),
        alt: "A toddler on a balance board beside glowing cubes in the sensory room",
        caption: "Sensory room",
        position: "30% center",
      },
      {
        src: t("tour-art-room.webp"),
        alt: "Orange lockers and children's artwork hanging in the art and lunch room",
        caption: "Art and lunch room",
      },
      {
        src: t("tour-gym.webp"),
        alt: "The indoor gym with a swing, monkey bars, climbing walls and the Epicenter mascot on the wall",
        caption: "Indoor gym",
      },
      {
        src: t("tour-morning-meeting.webp"),
        alt: "Children and staff gathered by the calendar board in the morning meeting space",
        caption: "Morning meeting space",
        position: "60% center",
      },
      {
        src: t("tour-town-kitchen.webp"),
        alt: "A pretend kitchen with a stove and sink against rustic wood walls in the Town Center",
        caption: "Town Center kitchen",
      },
    ],
  },

  approach: {
    title: "More than a space. Therapy reimagined.",
    body: "Through compassion, patience and support, we reduce the behaviors that block learning, find socially appropriate replacement behaviors and build skills where your child needs them most. Our clinic was designed for social play and school readiness, so new skills are practiced in places that feel like your child's own home, school and community.",
    photo: {
      src: t("approach-gym.webp"),
      alt: "Blue tube slides, a ramp and climbing walls in the indoor gym",
    },
    points: [
      ["A dedicated team", "Every child has a Board Certified Behavior Analyst, a case manager and Registered Behavior Technicians working in tandem, all overseen by our Clinical Director."],
      ["Customized treatment", "Recommended hours are based on what is medically necessary for your child to succeed, and on research about the intensity that produces strong outcomes."],
      ["Play-based and natural", "We combine Discrete Trial Training with Natural Environment Teaching, so your child's day looks like school, home and the community."],
      ["Families at the center", "Your family's values and feedback are built into your child's plan, and you meet with your BCBA for at least one hour of family training each month."],
    ],
  },

  services: {
    title: "Comprehensive care. Collaborative team.",
    intro: "ABA therapy, speech-language therapy and academic tutoring, coordinated under one roof or in the comfort of your home. There's no one size fits all here.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "ABA therapy at the clinic, at home and at school",
        body: "An individualized plan for your child's developmental and behavioral needs, supervised by a Board Certified Behavior Analyst, with parent and teacher training. We build on your child's strengths and practice each new skill with different people and in different places.",
        photo: t("svc-aba.webp"),
        alt: "Epicenter staff playing with children at a light-up tube wall in the sensory room",
      },
      {
        id: "speech",
        short: "Speech-language therapy",
        title: "Speech-language therapy, no ABA required",
        body: "Play-based therapy with our Speech-Language Pathologist for speech and language development, social communication, AAC and more. Speech-only appointments are available, and when your child has both, speech and ABA goals are planned together.",
        photo: t("svc-speech.webp"),
        alt: "Epicenter's Speech-Language Pathologist smiling at a girl through a play window in the Town Center",
      },
      {
        id: "evaluations",
        short: "Autism evaluations",
        title: "Autism evaluations with no waitlist",
        body: "Comprehensive evaluations for children ages 3 to 21, led by licensed psychologists and developmental specialists. On average, families receive the full diagnostic report within 4 weeks, with clear recommendations for next steps.",
        photo: t("svc-evaluations.webp"),
        alt: "An Epicenter clinician playing with toy animals and a toy farm at a table",
      },
      {
        id: "tutoring",
        short: "Autism tutoring",
        title: "On-site tutoring with North Coast Tutoring",
        body: "Through our partnership with North Coast Tutoring Services, licensed tutors come into our clinic, or your home, with multi-sensory reading and math programs, scheduled around your child's ABA and speech sessions.",
        photo: t("svc-tutoring.webp"),
        alt: "Child-sized tables and green chairs in the art and lunch room, ready for learning",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training and family support",
        body: "Our Parent Training Series helps you understand why behaviors happen and what your child may be trying to communicate, in person or virtually. Strategies carry over from therapy into everyday life at home.",
        photo: t("svc-parents.webp"),
        alt: "An adult sitting on the floor with three children playing at a light table",
      },
      {
        id: "schools",
        short: "School support",
        title: "Support for schools and daycares",
        body: "Consultation and assessment, on-site ABA classroom support and staff training, with therapists certified through Epicenter who follow each student's IEP and behavior plan, from 1:1 support toward independence.",
        photo: t("svc-schools.webp"),
        alt: "A toddler exploring toys on a low shelf in one of the clinic's classrooms",
      },
    ],
  },

  story: {
    eyebrow: "Meet our founders",
    title: "Welcome to our Epicenter ABA family",
    paragraphs: [
      "We are a family-owned business, with a genuine passion for this community and compassion for the children and families that we partner with.",
      "Marnie founded Epicenter ABA in Cleveland in January 2018. Today our Solon clinic is home to a full indoor gym, sensory rooms and a Town Center, and our team works with families in their homes, schools and community too.",
      "Our mission is simple: provide individualized treatment that allows every child to reach their maximum potential and independence.",
      "We look forward to working with you, supporting you, and being your partner on this journey.",
    ],
    photo: {
      src: t("story-ribbon-cutting.webp"),
      alt: "Marnie Katz and the Epicenter team holding certificates at the ribbon cutting with the mayor, in front of the Epicenter mascot mural",
      caption: "Ribbon cutting with the mayor",
      position: "78% center",
    },
    signoff: { name: "Marnie & Mark", role: "Founders of Epicenter ABA Therapy" },
  },

  steps: {
    title: "Getting started with Epicenter",
    intro: "Our intake team walks you through each step, and you can ask questions at every one.",
    items: [
      { title: "Reach out", body: "Call our Client Service Coordinator at 216.508.4050 or email Intake@EpicenterABA.com." },
      { title: "We check your coverage", body: "We make sure you're covered before therapy begins, and explain other funding options if you need them." },
      { title: "Meet a clinician", body: "We schedule a time for you to meet one of our clinicians, who answers your questions about Epicenter and ABA." },
      { title: "A plan for your child", body: "Treatment begins with an individualized plan, with hours based on what is medically necessary for your child." },
    ],
  },

  team: {
    title: "Epicenter's skilled staff",
    intro: "Get to know the professionals caring for your child: well educated, continually learning, passionate and compassionate to your child's needs.",
    style: "portrait",
    people: [
      {
        name: "Mara 'Marnie' Katz, M.A., BCBA, COBA",
        role: "Founder & Owner",
        photo: t("marnie.webp"),
        alt: "Marnie Katz",
        bio: "Founded Epicenter in January 2018, after helping a Chicago ABA company grow from its 5th employee to over 300.",
      },
      {
        name: "Mark Shankman",
        role: "Owner",
        photo: t("mark.webp"),
        alt: "Mark Shankman",
        bio: "Oversees day-to-day operations, from client onboarding and hiring to working with each of our insurance partners.",
      },
      {
        name: "Frankie Haupricht, M.A., COBA, BCBA",
        role: "Clinical Director",
        photo: t("frankie.webp"),
        alt: "Frankie Haupricht",
        bio: "Began working with clients as an RBT, came through Epicenter's practicum program, earned her BCBA in 2021 and now heads the program.",
      },
      { name: "Anne Muskin", role: "Director of Growth & Development", photo: t("anne.webp"), alt: "Anne Muskin" },
      {
        name: "Katie Kuhlmann, M.S., CCC-SLP",
        role: "Speech Language Pathologist",
        photo: t("katie.webp"),
        alt: "Katie Kuhlmann",
        bio: "Helps children find their voice through fun, individualized therapy, in step with families and our ABA team.",
      },
      { name: "Holly Damante, MA, COBA, BCBA", role: "Board Certified Behavior Analyst", photo: t("holly.webp"), alt: "Holly Damante" },
      { name: "Allison Nadiak, M.S., BCBA", role: "Board Certified Behavior Analyst", photo: t("allison.webp"), alt: "Allison Nadiak" },
      { name: "Madison Polaski, M.S., RBT", role: "Case Manager", photo: t("madison.webp"), alt: "Madison Polaski" },
    ],
  },

  where: {
    title: "Find us at the Davis Center in Solon",
    body: "Our clinic is at 6565 Davis Industrial Parkway. Therapy also takes place in your home, at school or daycare and out in the community, across the Greater Cleveland area.",
    office: {
      label: "Office and clinic",
      lines: ["6565 Davis Industrial Parkway", "Solon, OH 44139"],
    },
    extra: "Clinical hours are Monday to Friday, 8:00 am to 5:30 pm. Weekends are by appointment only, and after hours are available as clinically appropriate.",
    photo: {
      src: t("where-sign.webp"),
      alt: "The Davis Center sign at 6565 Davis Industrial Parkway in Solon, listing Epicenter ABA Therapy",
    },
  },

  reviews: {
    title: "In our families' words",
    intro: "Parents of children at Epicenter, in their own words.",
    items: [
      {
        quote: "Epicenter is amazing and has been such a game changer for my little guy. He is non verbal but communication of things he wants or needs has improved so much. The staff is amazing and so helpful. They really listen to your concerns and goals you have for your child. I would highly recommend them.",
        name: "Sarah Supel",
        detail: "Parent",
      },
      {
        quote: "It doesn’t get better than Epicenter for ABA. The owner is a dedicated professional and has a great staff. Epicenter is a model for how ABA should be done.",
        name: "Katie Dennis",
        detail: "Parent",
      },
      {
        quote: "I’m so grateful for how much work, dedication, love and encouragement that Epicenter poured into my son. I would recommend Epicenter to EVERYONE who wants what’s best for their children and want to ACTIVELY be a part of your children’s growth and development journey.",
        name: "Marie Ali",
        detail: "Parent",
      },
    ],
  },

  order: ["proofs", "gallery", "services", "approach", "story", "how", "team", "where", "reviews", "faq", "start"],

  faqs: [
    {
      q: "What is ABA?",
      a: "Applied Behavior Analysis is a scientifically proven approach that reduces problem behaviors and makes socially significant changes in a person's life. Our clinicians find what motivates your child and use it to teach new skills, in a natural and creative environment, with your family's values built into the plan.",
    },
    {
      q: "Is ABA therapy covered by insurance?",
      a: "ABA is covered by most insurances. We currently accept Aetna, Anthem BlueCross BlueShield, CareSource and CareSource Marketplace plans, Cleveland Clinic insurance plans, Medical Mutual, and UnitedHealthcare and UnitedHealthcare Community Plan. Call 216.508.4050 to ask about the Autism Scholarship, the Jon Peterson Grant, Payer of Last Resort, Ohio Early Intervention, out-of-pocket payment or a single case agreement.",
    },
    {
      q: "Can my child have speech therapy without ABA?",
      a: "Yes. Speech-only appointments are available. If your child also receives ABA with us, our Speech-Language Pathologist works with the ABA team so goals and strategies line up.",
    },
    {
      q: "What will my child's day look like?",
      a: "Your child works in both Discrete Trial Training and Natural Environment Teaching, so the day feels like school, home and the community. Whether we see your child at home or in our clinic, we build the school readiness skills your child needs, because our mission is to graduate your child into a classroom with their peers.",
    },
    {
      q: "How long is a typical ABA session?",
      a: "Every child has an individualized plan. Typically each session lasts two to four hours, five days a week, and most of our clients have two to three sessions per day.",
    },
    {
      q: "How often will I see my BCBA?",
      a: "Our BCBAs are present for at least 10% of the direct therapy your child receives each week, and you meet with your BCBA for at least one hour of family training each month.",
    },
    {
      q: "Do you offer autism evaluations?",
      a: "Yes. Our Autism Assessment Program is for children ages 3 to 21, with no waitlist. Assessments are currently self-pay, and we review fees with you before scheduling. You are never required to enroll in ABA with us afterwards.",
    },
    {
      q: "How do I get started?",
      a: "Contact our Client Service Coordinator at 216.508.4050 or Intake@EpicenterABA.com. We will walk you through intake and schedule a time for you to meet one of our clinicians.",
    },
  ],

  start: {
    title: "One goal: your child's success",
    body: "Tell us a little about your child, and our intake team will reach out to talk through services, availability and next steps.",
    formTitle: "Request services",
    formIntro: "Leave your details and our Client Service Coordinator will contact you.",
  },

  footer: [
    ["Services", ["ABA therapy", "Speech-language therapy", "Autism evaluations", "Autism tutoring", "Parent training", "Schools and daycares"]],
    ["Families", ["Insurance", "FAQs", "Forms", "Refer a family", "Pay my bill", "Contact us"]],
    ["About", ["Why Epicenter?", "About us", "Our team", "Career opportunities", "Practicum program", "Blog"]],
  ],
  copyrightName: "Epicenter ABA Therapy",
  previewNote: "All photos and the logo are from your own website: your Solon clinic tour, your About Us page and your speech therapy video.",
};
