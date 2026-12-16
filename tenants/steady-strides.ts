import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from ssbehaviorsolutions.com (WordPress + Elementor), the Philadelphia practice's
// own site: home, /aboutus, /services, /services/center-based-aba, /contact-us and /careers. Not to be confused
// with steadystridesaba.com, a Texas namesake. Every fact and photo is logged with its page URL in
// aba-previews-src/steady-strides/NOTES.md.
// Every photo is their own: the outreach and team photos from their media library (the About page shows two of
// them), and stills from their own group-outing video embedded on the homepage. The middle team photo is cropped
// above the waist. The site publishes no reviews, no insurers and no team page, so none of those are shown.
// Badges: the BBB A+ seal, the BACB ACE provider seal and the WBENC certification from the footer of every page.

const t = (p: string) => `/t/steady-strides/${p}`;

export const steadyStrides: Tenant = {
  slug: "steady-strides",
  name: "Steady Strides",
  source: "https://ssbehaviorsolutions.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 993, height: 195, alt: "Steady Strides Behavior Solutions" },
  motif: "plain",
  font: "poppins",
  theme: {
    // Their sage green (#87BBA2, the site's section colour), deepened into a forest green for the large fields
    brand: "#23463a",
    onBrand: "#ffffff",
    onBrandMuted: "#d3e6dc",
    brandDeep: "#2b5a4a",
    soft: "#eef6f1",
    accent: "#87bba2",
    accentHover: "#6fa98d",
    onAccent: "#13251e",
    accentSoft: "#e3f0e9",
    ink: "#18241f",
    ink2: "#46534d",
    line: "#dfe8e3",
    deep: "#15291f",
    onDeepMuted: "#c0d6ca",
  },

  contact: {
    phone: "(215) 791-8430",
    phoneHref: "tel:+12157918430",
    address: ["1410 N 31st Street, Unit A2", "Philadelphia, PA"],
  },
  primaryAction: "Inquire about therapy",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Where we work" },
    { href: "#how", label: "Getting started" },
    { href: "#story", label: "Our story" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // Home page: "small strides build lasting change"
    lead: "Small strides,",
    highlight: "lasting change",
    sub: "Individualized ABA therapy for children and adolescents in Philadelphia and the surrounding counties, at home, at school, in the community and in our Early Learner Program.",
    background: {
      src: t("hero-booth-wheel.jpg"),
      alt: "A young boy spins the prize wheel at the Steady Strides Behavior Solutions outreach table",
      position: "62% 45%",
    },
    finderTitle: "Where we provide therapy",
  },

  areas: [{ name: "Philadelphia" }, { name: "Surrounding counties" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
    { icon: "users", label: "Early Learner Program" },
  ],

  proofs: [
    { icon: "award", label: "Founded by Khaliah Moody, M.S., BCBA, LBS" },
    { icon: "sparkles", label: "More than a decade of experience in ABA" },
    { icon: "heart", label: "Plans built on functional behavior assessments" },
    { icon: "users", label: "Parents are part of the team" },
  ],

  approach: {
    // Their motto, and the opening paragraph of the home page
    title: "Real goals. Realistic expectations.",
    body: "Our ABA programs are designed around your child's strengths. We build realistic plans with your family, because small strides build lasting change.",
    photo: {
      src: t("team-trio.jpg"),
      alt: "Three members of the Steady Strides team smiling together, one in a black Steady Strides Behavior Solutions shirt",
      position: "50% 30%",
    } as { src: string; alt: string },
    points: [
      ["Real, attainable goals", "Each plan is individualized, based on functional behavior assessments and guided by Applied Behavior Analysis techniques."],
      ["Family-centered care", "We give parents and caregivers the tools, training and support to keep strategies going beyond therapy sessions."],
      ["You know your child best", "We are here to listen, answer your questions and value your input, because you are the expert on your child."],
      ["Community engagement", "We build connections beyond therapy, with workshops, events and partnerships that strengthen families and communities."],
      ["High-quality standards", "Our services follow best practices in ABA, with cultural sensitivity and a focus on lasting outcomes."],
    ],
  },

  services: {
    layout: "grid",
    title: "Support across home, school and community",
    intro: "Comprehensive ABA services for children and families, each one individualized to your child's needs and the places they spend their day.",
    items: [
      {
        id: "school",
        short: "School consultation",
        title: "School consultation",
        body: "Behavior consultation, staff training and individualized strategies, working with teachers and administrators toward positive classrooms.",
        photo: t("svc-school.jpg"),
        alt: "A boy in a grey shirt steps through a course of coloured cones and stepping stones on the lawn",
      },
      {
        id: "home",
        short: "In-home ABA",
        title: "In-home ABA consultation",
        body: "Therapy in your child's natural environment, building communication, daily living skills and behavior strategies, with hands-on coaching for parents.",
        photo: t("svc-home.jpg"),
        alt: "A young boy in a yellow Steady Strides shirt plays with toy food at a pretend shop",
        position: "50% 0%",
      } as Tenant["services"]["items"][number],
      {
        id: "early",
        short: "Early Learner Program",
        title: "Early Learner Program",
        body: "Our structured, center-based program for young children: communication, play, social interaction and school readiness, one-on-one and in small groups.",
        photo: t("svc-early-learner.jpg"),
        alt: "A boy in a red shirt balances on a yellow stepping stone on the grass",
        position: "50% 15%",
      } as Tenant["services"]["items"][number],
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Groups by age and developmental level where children practice connecting with peers, sharing, taking turns and solving problems together.",
        photo: t("svc-social.jpg"),
        alt: "Children sit together on a blue mat on the lawn while a Steady Strides staff member plays the guitar",
      },
      {
        id: "parents",
        short: "Parent Advocacy Group",
        title: "Parent Advocacy Group",
        body: "Education, resources and community for parents navigating schools, healthcare and special education, and a safe space to connect with other families.",
        photo: t("svc-parents-booth.jpg"),
        alt: "Families and a young girl in a pink coat look at information at the Steady Strides table during an outdoor event",
        position: "50% 35%",
      } as Tenant["services"]["items"][number],
    ],
  },

  steps: {
    title: "How getting started works",
    intro: "From your first message to a plan your family can carry into everyday life.",
    items: [
      { title: "Send us an inquiry", body: "Tell us about your child with the form below, including your zip code, your child's birthday and whether they have a formal diagnosis." },
      { title: "We listen", body: "We talk with you about your child, answer your questions and hear what matters most to your family." },
      { title: "Assessment", body: "A functional behavior assessment shows us your child's strengths and needs." },
      { title: "A plan with real goals", body: "We build an individualized treatment plan with realistic, attainable goals, guided by Applied Behavior Analysis." },
      { title: "Therapy and coaching", body: "Therapy begins at home, at school, in the community or in our Early Learner Program, with hands-on coaching for parents and caregivers." },
    ],
  },

  where: {
    title: "Serving families across Philadelphia",
    body: "We serve Philadelphia and the surrounding counties, providing therapy where your child lives and learns: at home, at school and in the community, plus our center-based Early Learner Program for young children.",
    office: {
      label: "Support office",
      // The address shows right below in the contact lines, so the office card only adds the hours
      lines: ["Open Monday to Friday, 9 am to 4 pm"],
    },
    photo: {
      src: t("where-booth.jpg"),
      alt: "A Steady Strides team member stands beside the Steady Strides table with its prize wheel, information guides and We Are Hiring sign",
      position: "60% 45%",
    } as { src: string; alt: string },
  },

  // About page, told closely in their words
  story: {
    eyebrow: "Our story",
    title: "Every little step becomes a lifelong stride",
    paragraphs: [
      "Steady Strides was founded by Khaliah Moody, M.S., BCBA, LBS. It is built on more than a decade of experience in Applied Behavior Analysis and a deep commitment to serving families in Philadelphia and the surrounding counties.",
      "We specialize in individualized, evidence-based services for children and adolescents with autism and related developmental needs, in the home, at school and in the community. We help children learn new strategies that build independence, and give them the support they need for lasting success.",
      "Parents, we are here to listen. You are the expert on your child, and we believe in working together as one team. Success looks different for every family, and realistic goals lead to meaningful progress with a lasting impact on your child's future.",
    ],
    photo: {
      src: t("story-outing.jpg"),
      alt: "Two boys in yellow Steady Strides shirts and two Steady Strides staff members smile and wave on a ride during a group outing",
      position: "50% 42%",
    },
    signoff: { name: "Khaliah Moody, M.S., BCBA, LBS", role: "Founder" },
  },

  // About page, the mission sentence word for word
  voice: {
    quote: "Our mission is to create a safe, supportive, and empowering space for children with developmental disabilities to reach their full potential.",
    name: "Steady Strides Behavior Solutions",
    role: "Our mission",
  },

  gallery: {
    eyebrow: "In the community",
    title: "Out in the community",
    intro: "We believe in building connections beyond therapy. A few moments from our team, our groups and our outreach tables around Philadelphia.",
    items: [
      {
        src: t("gallery-park-table.jpg"),
        alt: "Two Steady Strides team members behind the Steady Strides table under the trees in a park",
        caption: "Meeting families in the park",
        position: "50% 55%",
      },
      {
        src: t("gallery-guitar.jpg"),
        alt: "A Steady Strides staff member plays the guitar for children sitting on a blue mat on the lawn",
        caption: "Music on the lawn",
        position: "50% 16%",
      },
      {
        src: t("gallery-certificate.jpg"),
        alt: "Three members of the Steady Strides team holding a certificate made out to Steady Strides Behavior Solutions",
        caption: "Our team",
        position: "50% 30%",
      },
      {
        src: t("gallery-walk.jpg"),
        alt: "A boy in a green shirt walks hand in hand with an adult on the lawn",
        caption: "Small strides together",
        position: "50% 20%",
      },
      {
        src: t("gallery-tent.jpg"),
        alt: "A Steady Strides team member stands under a white tent behind the Steady Strides table at an outdoor event",
        caption: "At an outdoor event",
        position: "50% 28%",
      },
    ],
  },

  order: ["proofs", "approach", "services", "where", "how", "story", "voice", "gallery", "faq", "start"],

  faqs: [
    {
      q: "Who do you work with?",
      a: "Children and adolescents with autism and related developmental needs. Every program is individualized to your child's strengths, behavior and environments.",
    },
    {
      q: "Where do you provide therapy?",
      a: "In the home, at school and in the community, across Philadelphia and the surrounding counties. Our Early Learner Program is a center-based service for young children.",
    },
    {
      q: "What does the Early Learner Program teach?",
      a: "Foundational skills for young children: communication, group and individual play, social engagement, self care and daily living skills, gross and fine motor skills, and toilet training. Children work one-on-one and in small groups.",
    },
    {
      q: "What does \"Real goals, realistic expectations\" mean?",
      a: "It is our motto. We create real, attainable goals with proper treatment plans, based on functional behavior assessments, and we help children learn strategies that build independence whenever possible.",
    },
    {
      q: "How are parents involved?",
      a: "Closely. Parents and caregivers receive hands-on coaching so strategies carry over beyond therapy sessions, and our Parent Advocacy Group offers education, resources and a place to connect with other families.",
    },
    {
      q: "Do you work with schools?",
      a: "Yes. We partner with schools on behavior consultation, staff training and individualized strategies for students, working with teachers and administrators.",
    },
    {
      q: "When is your office open?",
      a: "Our support office at 1410 N 31st Street, Unit A2, Philadelphia, is open Monday to Friday, 9 am to 4 pm. Call (215) 791-8430 or send the form below.",
    },
  ],

  start: {
    title: "Inquire about ABA therapy",
    body: "Tell us a little about your child and our team will be in touch to answer your questions and talk through next steps.",
    formTitle: "Start with a conversation",
    formIntro: "Our support office is open Monday to Friday, 9 am to 4 pm.",
  },

  footer: [
    ["Services", ["School consultation", "In-home ABA", "Early Learner Program", "Social skills groups", "Parent Advocacy Group"]],
    ["Areas", ["Philadelphia", "Surrounding counties"]],
    ["About", ["Our story", "FAQ", "Careers", "Contact"]],
  ],
  copyrightName: "Steady Strides Behavior Solutions",

  socials: [
    { network: "facebook", href: "https://www.facebook.com/p/Steady-Strides-Behavior-Solutions-100083264856229/" },
    { network: "instagram", href: "https://www.instagram.com/steadystridesbehaviorsolutions/" },
    { network: "tiktok", href: "https://www.tiktok.com/@steadystridesbehav" },
  ],
  badges: [
    { name: "BBB Accredited Business", logo: t("badge-bbb.png"), detail: "A+ rating" },
    { name: "BACB ACE Provider", logo: t("badge-ace.png"), detail: "Authorized Continuing Education" },
    { name: "WBENC certified", logo: t("badge-wbenc.png"), detail: "Women's Business Enterprise" },
  ],
  previewNote:
    "Every photo is your own: from your outreach tables, your team and your group-outing video on the homepage. The words come from your own pages, and the mission line is quoted exactly from your About page.",
};
