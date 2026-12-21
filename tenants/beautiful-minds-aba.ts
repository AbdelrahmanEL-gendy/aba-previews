import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from beautifulmindsaba.com (WordPress, Parezy theme), the practice's own site: the
// one-page home (What is ABA, Our Services, About, Our Logo, Our Mission, Our Team, Our Approach, Supporting the
// Community, While waiting for Diagnosis), the five service pages, the three team pages, /enroll-now, /contact-us
// and the News posts (ABA the FUN Way, Spring Picnic 2023, Meet Our Team). Every fact and photo is logged with its
// page URL in aba-previews-src/beautiful-minds-aba/NOTES.md.
// Contact: email only, as briefed. Note: /enroll-now and Mayra's team page do list (949) 294-6802 (a California
// area code); it is left out here and flagged in the report. No street address is published; the site says
// "Serving All Houston Metro Area".
// Photos: Mayra's, Jose's and Arlette's portraits, the Spring Picnic 2023 photos, the staff holiday photo from the
// Meet Our Team post, and the child photos from the home sections and hero slider are from their site. The six
// service photos are the stock images already on their service pages.
// The homepage heading "Our Misssion" is written correctly here. No reviews from families are published; the two
// quotes are staff words from their Meet Our Team post, labelled as such. No insurers or social profiles are named
// on the site, so there is no insurance strip and no social icons. The site describes no intake steps, so the
// how-it-works band is left out of `order`.
// Logo: their transparent logotipo_2.png (the boy touching a star), trimmed. Colours: the logo navy and the teal
// of "ABA".

const t = (p: string) => `/t/beautiful-minds-aba/${p}`;

export const beautifulMindsAba: Tenant = {
  slug: "beautiful-minds-aba",
  name: "Beautiful Minds ABA",
  source: "https://beautifulmindsaba.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 900, height: 226, alt: "Beautiful Minds ABA" },
  motif: "plain",
  font: "fredoka",
  theme: {
    brand: "#1d1c50",
    onBrand: "#ffffff",
    onBrandMuted: "#d3d2f0",
    brandDeep: "#00737a",
    soft: "#e9f6f7",
    accent: "#00a8b0",
    accentHover: "#1bbac2",
    onAccent: "#14133a",
    accentSoft: "#e2f5f6",
    ink: "#1b1a3a",
    ink2: "#4d4c66",
    line: "#dcdeea",
    deep: "#14133a",
    onDeepMuted: "#c5c4e6",
  },

  contact: {
    // (949) 294-6802 is listed on /index.php/enroll-now/ and Mayra's team page
    phone: "(949) 294-6802",
    phoneHref: "tel:+19492946802",
    email: "mayracm@beautifulmindsaba.com",
  },
  primaryAction: "Request a consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "About us" },
    { href: "#team", label: "Our team" },
    { href: "#values", label: "Community" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Our Logo: "Each child with autism is wonderfully different, but all of them have Beautiful Minds full of potential."
    lead: "Every child has a",
    highlight: "beautiful mind",
    sub: "In-home and community ABA across the Houston metro area, founded by a BCBA and medical doctor whose son inspired our name. Fun, play-based and tailored to each child.",
    background: {
      src: t("hero-boy-grass.jpg"),
      alt: "A boy in a red cap lying in the grass, looking closely at something in his hands",
      position: "40% 50%",
    },
    photos: [
      { src: t("hero-painted-horse.jpg"), alt: "A white horse painted in bright colors by children at the Beautiful Minds Spring Picnic", position: "45% 50%" },
    ],
    finderTitle: "Serving the whole Houston metro area",
  },

  areas: [{ name: "Houston metro area" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "trees", label: "In the community" },
    { icon: "video", label: "By telehealth" },
  ],

  proofs: [
    { icon: "award", label: "Founded by a BCBA and medical doctor" },
    { icon: "home", label: "In-home, community and telehealth ABA" },
    { icon: "sparkles", label: "Fun, play-based naturalistic teaching" },
    { icon: "pin", label: "Serving all of the Houston metro area" },
  ],

  // Home "Our Services" and the five service pages; "While waiting for Diagnosis" on the home page
  services: {
    title: "ABA wherever your child learns best",
    intro: "One-to-one therapy from our Registered Behavior Technicians, with parent training and group practice built in.",
    items: [
      {
        id: "home",
        short: "Home-based therapy",
        title: "Home-based therapy",
        body: "Our Registered Behavior Technicians provide individualized treatment in your family's own home.",
        photo: t("svc-home.jpg"),
        alt: "A family playing a board game together at home",
      },
      {
        id: "community",
        short: "Community-based therapy",
        title: "Community-based therapy",
        body: "Skills need to work everywhere, so our RBTs carry 1:1 plans into your community, from behavior at the store and the park to ordering at a restaurant.",
        photo: t("svc-community.jpg"),
        alt: "Children holding up a rainbow parachute together in a sunny field",
      },
      {
        id: "parent",
        short: "Parent training",
        title: "Parent training",
        body: "Our BCBAs train parents for at least two hours a month, and we highly recommend weekly meetings, to build skills, manage challenging behaviors and support growth at home.",
        photo: t("svc-parent.jpg"),
        alt: "Two women and two children baking together in a kitchen",
      },
      {
        id: "telehealth",
        short: "Telehealth",
        title: "Telehealth services",
        body: "Children with autism may behave differently in an office, so remote sessions let us see your child's baseline behavior in a natural setting.",
        photo: t("svc-telehealth.jpg"),
        alt: "Two women talking at a table with a laptop open",
      },
      {
        id: "social",
        short: "Social skills",
        title: "Social skills groups",
        body: "Group sessions use evidence-based strategies so children can practice with peers the skills they learn in 1:1 therapy.",
        photo: t("svc-social.jpg"),
        alt: "Two smiling children dressed up in superhero masks",
      },
      {
        id: "waiting",
        short: "While waiting for diagnosis",
        title: "While you wait for a diagnosis",
        body: "A program for parents whose child is still waiting for a formal autism diagnosis, so those early months are not lost. Short lessons cover autism, the basics of ABA, behavior management and PRT.",
        photo: t("svc-waiting.jpg"),
        alt: "A parent and a professional talking across a table by a bright window",
      },
    ],
  },

  // Home "Our Approach" (Pivotal Response Treatment)
  approach: {
    title: "Kids are kids only once, so ABA has to be fun",
    body: "We focus on naturalistic teaching. Every member of our staff and every parent learns the components of Pivotal Response Treatment (PRT), a play-based therapy initiated by the child and built on the principles of ABA.",
    photo: { src: t("approach-bear.jpg"), alt: "A smiling boy relaxing against a giant teddy bear with a toy alien in his lap" },
    points: [
      ["Motivation", "Natural rewards: if a child makes a meaningful attempt to ask for a stuffed animal, the reward is the stuffed animal, and a good attempt counts even when it is not perfect."],
      ["Communication and language", "PRT works on pivotal areas rather than one behavior at a time, so gains spread across social skills, communication, behavior and learning."],
      ["Social interaction", "Children learn to start social interactions, and positive social behaviors grow."],
      ["Self-management", "Responding to multiple cues and managing their own behavior, with relief from disruptive self-stimulatory behaviors."],
    ],
  },

  // Not shown: the site describes no intake steps, and "how" is not in `order`
  steps: {
    title: "Getting started",
    intro: "Fill in the enrollment form or email Mayra directly.",
    items: [
      { title: "Enroll now", body: "Send the enrollment form on our site." },
      { title: "Talk with us", body: "Email mayracm@beautifulmindsaba.com with any questions." },
    ],
  },

  where: {
    title: "Therapy where your child lives and learns",
    body: "We serve families across the whole Houston metro area. Sessions happen in your home and out in your community, with telehealth when a remote session fits best.",
    office: {
      label: "Beautiful Minds ABA PLLC",
      lines: ["Serving all of the Houston metro area", "In-home, community and telehealth ABA"],
    },
    extra: "Our services last from a few months to a couple of years. We are in your child's life for a while, but the change we aim for lasts long after ABA ends.",
  },

  // Home "Our Logo", "About Beautiful Minds" and /team/mayra-corona
  story: {
    eyebrow: "Our story",
    title: "The boy in our logo is my son",
    paragraphs: [
      "Mayra Corona-Moreno completed her medical degree in 1998 and worked as a physician and emergency room doctor until 2005. After her son was diagnosed with severe autism and cerebral palsy, she changed careers and became deeply involved in ABA. She has 19 years of experience with children and adults with special needs, and has spent many years training and mentoring future BCBAs.",
      "\"When I imagined my own ABA company, the first thing I thought of was my son and how much he changed my life. The boy in the logo is my son touching a star, showing me every day that he has a lot of potential.\"",
      "Each child with autism is wonderfully different, but all of them have beautiful minds full of potential. Beautiful Minds was created with care and compassion for every family we serve.",
    ],
    photo: { src: t("story-mayra.jpg"), alt: "Mayra Corona-Moreno, CEO and founder of Beautiful Minds ABA", caption: "Mayra Corona-Moreno, founder", position: "50% 22%" },
    signoff: { name: "Mayra Corona-Moreno, M.D., BCBA, LBA", role: "CEO and Founder" },
  },

  // Home "Our Mission"
  voice: {
    quote: "To improve the life of people with autism and their families by providing an effective treatment that is tailored to each child, while empowering our employees to learn the effectiveness of ABA strategies.",
    name: "Beautiful Minds ABA",
    role: "our mission",
  },

  // Home "Supporting the Community" (written "Label: detail; detail" for the detailed cards)
  values: {
    title: "Supporting the community",
    items: [
      "The Arc of Harris County: Mayra has served on the Board of Directors since August 2023; The Arc advocates for and serves people with intellectual disabilities and their families",
      "Island Joy Riders: Mayra is vice-president and co-founder; Free horse-riding sessions for kids with special needs and their families",
      "Autism Society of Texas: Mayra runs their weekly Spanish support group; She has trained over 100 healthcare professionals",
    ],
  },

  // Home "Our Team" and the two team pages (Mayra leads the story instead)
  team: {
    title: "Meet our team",
    intro: "Alongside our founder, the people who recruit, train and supervise the behavior technicians who work with your child.",
    people: [
      {
        name: "Jose Aguilera, RBT, OBM",
        role: "HR Manager",
        photo: t("team-jose.jpg"),
        bio: "With us since August 2023, Jose leads recruitment, onboarding and training for new behavior technicians. He studied psychology and computer science at Amherst College.",
      },
      {
        name: "Arlette Sanchez, RBT",
        role: "Clinical Supervisor",
        photo: t("team-arlette.jpg"),
        bio: "With us since October 2024, Arlette holds a master's degree in Behavior Analysis. Her favorite moment is seeing a client master a goal and use it with new people and places.",
      },
    ],
  },

  // News post "Meet Our Team" (Jul 7 2025): staff words, verbatim
  reviews: {
    title: "In our team's words",
    intro: "Why our staff love working at Beautiful Minds.",
    items: [
      {
        quote: "I like working at Beautiful minds because this is a company that actually cares about you and your family. Mayra made sure that this company displays the values that are so important to her and near to her heart. You can tell that Beautiful Minds was something created from the heart instilled with all the values that matter most to her while being relatable to other families. This company is the true meaning of a family-oriented business.",
        name: "Jelicia Parker",
        detail: "Behavior Technician since June 2023",
      },
      {
        quote: "At beautiful Minds, we believe ABA should not only be effective, but also enjoyable. I also really like that the company's origin is very personal, as it was founded by someone whose son is also autistic, which drives our shared passion for fun and compassionate care. Our CEO, who is both a BCBA and a medical doctor, is knowledgeable, approachable, and supportive of both her clients and staff.",
        name: "Arlette Sanchez",
        detail: "Clinical Supervisor since October 2024",
      },
    ],
  },

  // News "Spring Picnic 2023" and "Meet Our Team", and the homepage slider
  gallery: {
    title: "Out in the community",
    intro: "Our first community outreach event, the 2023 Spring Picnic, was done in a very Texan style, with lots of families, great smiles and amazing horses.",
    items: [
      { src: t("gallery-paint-horse.jpg"), alt: "A boy and an adult painting a white horse at the Spring Picnic", caption: "Spring Picnic 2023", position: "50% 55%" },
      { src: t("gallery-picnic-tables.jpg"), alt: "Picnic tables set up for arts and crafts under a canopy on a farm", caption: "Arts and crafts", position: "60% 50%" },
      { src: t("gallery-stable.jpg"), alt: "A Beautiful Minds banner beside a horse in its stall", position: "50% 45%" },
      { src: t("gallery-team.jpg"), alt: "The Beautiful Minds team gathered together at a holiday celebration", caption: "Our team", position: "50% 50%" },
      { src: t("gallery-boy-cap.jpg"), alt: "A smiling boy in a cap sitting on a rock outdoors", position: "45% 45%" },
    ],
  },

  order: ["proofs", "services", "approach", "story", "voice", "team", "reviews", "values", "gallery", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA?",
      a: "Applied Behavior Analysis is a therapy based on the science of learning and behavior. It applies how behavior works to real situations, to increase helpful behaviors and decrease behaviors that are harmful or get in the way of learning. Therapists have used it with children with autism since the 1960s.",
    },
    {
      q: "What can ABA help my child with?",
      a: "Language and communication, attention, focus, social skills, memory and academics, and reducing problem behaviors.",
    },
    {
      q: "Where do sessions happen?",
      a: "In your home and in your community, such as the store, the park or a restaurant, plus telehealth. We serve families across the Houston metro area.",
    },
    {
      q: "How involved are parents?",
      a: "Very. Our BCBAs provide parent training for at least two hours a month, and weekly meetings are highly recommended. Parents also learn the components of Pivotal Response Treatment, so play at home becomes learning.",
    },
    {
      q: "My child is still waiting for a diagnosis. Can you help?",
      a: "Yes. Our While Waiting for Diagnosis program is designed for parents whose child is waiting for a formal autism diagnosis, so you can start helping your child now instead of losing months while their brain has the most plasticity.",
    },
    {
      q: "How long do services last?",
      a: "From a few months to a couple of years, depending on your child. Our goal is a change that lasts long after ABA treatment ends.",
    },
    {
      q: "Do you offer social skills groups?",
      a: "Yes. Group sessions use evidence-based strategies so children practice with peers the skills they learned in 1:1 therapy.",
    },
  ],

  start: {
    title: "Request a consultation",
    body: "Tell us about your child and Mayra will get back to you about next steps and how we can help.",
    formTitle: "Enroll now",
    formIntro: "Share your details and we will be in touch.",
  },

  footer: [
    ["Services", ["Home-based therapy", "Community-based therapy", "Parent training", "Telehealth", "Social skills"]],
    ["About us", ["Our story", "Our team"]],
    ["Families", ["Service area", "FAQ", "Contact us"]],
  ],
  copyrightName: "Beautiful Minds ABA PLLC",
  previewNote: "The logo, words, portraits, picnic, team and child photos are from your current site. The service photos are the stock images your site already uses, until we use photos of your own sessions.",
};
