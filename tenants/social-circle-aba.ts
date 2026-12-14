import type { Tenant } from "./types";

// Facts read from socialcircleaba.com on Dec 12 2026: home, /about, /services, /our-process,
// /careers and /contact-us (every page in their sitemap). The FAQ answers are the accordion on /about.
// The site is behind a Cloudflare challenge, so it was read and the photos fetched through a real browser.
// The only named person on the site is the founder, Bayla Lichter, MS. Ed., BCBA, LBA (/about).
// /about gives her experience as "over 12 years" in the intro and "over 14 years" in her bio, so no
// year count is used here.
// Photos: the five center photos on their home page (Our Facility and the ABA section), Bayla's
// headshot from /about, and three kid-only photos from their home page and careers page that look like
// stock (used on three service cards only). The logo is their logo.svg.
// Service descriptions are condensed from their /services page for them to review.

const t = (p: string) => `/t/social-circle-aba/${p}`;

export const socialCircleAba: Tenant = {
  slug: "social-circle-aba",
  name: "Social Circle ABA",
  source: "https://socialcircleaba.com",
  readOn: "Dec 12 2026",

  // Navy lettering with the coloured ABA blocks: light backgrounds only
  logo: { src: t("logo.svg"), width: 183, height: 82, alt: "Social Circle ABA" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#2c2a50",
    onBrand: "#ffffff",
    onBrandMuted: "#d6d4ec",
    brandDeep: "#1b6fa0",
    soft: "#f3f2fa",
    accent: "#f89a33",
    accentHover: "#e58924",
    onAccent: "#2c2a50",
    accentSoft: "#fff1e0",
    ink: "#23213f",
    ink2: "#4d4c62",
    line: "#e1e0ec",
    deep: "#22203f",
    onDeepMuted: "#c9c7e0",
  },

  contact: {
    phone: "973-630-2633",
    phoneHref: "tel:+19736302633",
    email: "info@socialcircleaba.com",
    address: ["145 Main Ave", "Passaic, NJ 07055"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#gallery", label: "Our center" },
    { href: "#how", label: "Our process" },
    { href: "#story", label: "About" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    lead: "Where kids find",
    highlight: "their circle",
    sub: "Center and home based ABA therapy in Northern NJ, with no waitlist. Our Passaic center welcomes children ages 2 to 9, and we come to your home across Passaic, Bergen and Essex counties.",
    background: {
      src: t("center-book.jpg"),
      alt: "A smiling boy turning the pages of a picture book at the Social Circle ABA center",
      position: "55% 25%",
    },
    photos: [
      {
        src: t("stock-puzzle.jpg"),
        alt: "A child fitting pieces into a colourful wooden number puzzle (placeholder photo)",
        position: "40% 50%",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [
    { name: "Passaic" },
    { name: "Clifton" },
    { name: "Paterson" },
    { name: "Garfield" },
    { name: "Wayne" },
    { name: "Fair Lawn" },
    { name: "Ridgewood" },
    { name: "Hackensack" },
    { name: "Teaneck" },
    { name: "Paramus" },
    { name: "Lyndhurst" },
    { name: "Rutherford" },
    { name: "Montclair" },
    { name: "Nutley" },
    { name: "Bloomfield" },
  ],
  settings: [
    { icon: "pin", label: "At our Passaic center" },
    { icon: "home", label: "In your home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "sparkles", label: "Accepting new clients, no waitlist" },
    { icon: "shield", label: "NJ FamilyCare (Medicaid) accepted" },
    { icon: "award", label: "Founded by a BCBA, Bayla Lichter" },
    { icon: "heart", label: "Weekly parent training with your BCBA" },
  ],

  approach: {
    title: "Why Social Circle ABA?",
    body: "We prioritize the well-being and progress of each child. Our team takes the time to understand your family's needs, so every decision is driven by what is best for your child, in a warm, family-friendly space where parents' voices are heard.",
    photo: {
      src: t("stock-stacking.jpg"),
      alt: "A child stacking cardboard picture blocks into a tower (placeholder photo)",
    },
    points: [
      ["Experienced BCBAs", "BCBAs who understand what each child should work on assess your child and build a plan around their unique abilities."],
      ["The right therapist", "We pair each child with the right therapist, and set up a dedicated BCBA and RBT team around your family's needs and schedule."],
      ["Progress after every session", "Program results are assessed after every session, not just weekly or monthly, and your input shapes the data we collect."],
      ["Parents in the loop", "We stay in close communication with parents, and your BCBA meets with you every week so goals carry over at home."],
    ],
  },

  services: {
    title: "Therapy tailored to your child's needs",
    intro: "Center-based and home-based ABA, with school and community-based therapy too. We check your benefits and handle the insurance paperwork, so you can focus on your child.",
    draft: true,
    items: [
      {
        id: "center",
        short: "Center-based therapy",
        title: "Center-based therapy",
        body: "1:1 therapy on individual goals like communication, plus social skills with peers, group directions and routines. Early Learners (ages 2 to 6) is a full-day program, and After-School (ages 6 to 9) runs Monday to Thursday, 3 to 7 PM.",
        photo: t("center-shape-tiles.jpg"),
        alt: "Three children building with shape tiles together on the floor at the Social Circle ABA center",
      },
      {
        id: "home",
        short: "In-home therapy",
        title: "Home-based ABA",
        body: "A therapist comes to your home and works with your child in their natural environment, on getting along with siblings, playing independently and communicating. On its own or alongside center-based therapy.",
        photo: t("svc-home.jpg"),
        alt: "A young boy playing with a toy on a colourful foam mat",
      },
      {
        id: "assessment",
        short: "Initial assessments",
        title: "Initial assessments",
        body: "One of our experienced BCBAs evaluates your child and builds a customized treatment plan around their unique abilities and your family's needs.",
        photo: t("svc-assessment.jpg"),
        alt: "A boy working on a wooden letter puzzle",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training",
        body: "Practical tools to bring therapy goals into everyday life at home. Your input and active participation make treatment more consistent and more effective.",
        photo: t("svc-parent.jpg"),
        alt: "A laughing toddler playing with building blocks",
      },
    ],
  },

  steps: {
    title: "Our approach to ABA therapy",
    intro: "From the first call to weekly parent support, our team walks you through each step.",
    items: [
      { title: "Intake and insurance", body: "Connect with our team. We collect your insurance information, verify your benefits and get authorization for an initial assessment." },
      { title: "Initial assessment", body: "One of our BCBAs reaches out to schedule an evaluation, then creates a personalized treatment plan for your child." },
      { title: "Setting up a team", body: "We pair you with a dedicated team, including a BCBA and an experienced RBT or BT, to fit your family's needs and schedule." },
      { title: "Parent training and consultation", body: "Your BCBA supports you every week, explaining the treatment process, answering questions and offering suggestions as needed." },
    ],
  },

  gallery: {
    eyebrow: "Our center",
    title: "Where our clients learn, play and grow",
    intro: "Take a look inside our center at 145 Main Ave in Passaic. Every photo here was taken at Social Circle ABA.",
    items: [
      {
        src: t("hero-climbing-wall.jpg"),
        alt: "Two boys on the climbing wall at the Social Circle ABA center",
        caption: "Climbing wall",
        position: "50% 22%",
      },
      {
        src: t("center-tracing.jpg"),
        alt: "A child tracing shapes with a marker at a table by the window",
        caption: "Pre-writing skills",
        position: "50% 30%",
      },
      {
        src: t("center-blocks.jpg"),
        alt: "A boy building with colourful blocks beside his therapist",
        caption: "1:1 therapy",
        position: "60% 40%",
      },
    ],
  },

  where: {
    title: "Serving families across Northern NJ",
    body: "Center-based ABA at 145 Main Ave in Passaic, and in-home ABA throughout Passaic, Bergen and Essex counties and surrounding areas. Community-based services are available as well.",
    office: {
      label: "Our center",
      lines: ["145 Main Ave", "Passaic, NJ 07055"],
    },
    extra: "Early Learners (ages 2 to 6) is a full-day program. After-School (ages 6 to 9) runs Monday to Thursday, 3 to 7 PM.",
  },

  story: {
    eyebrow: "About our founder",
    title: "A vision for personalized behavioral therapy",
    paragraphs: [
      "Social Circle ABA was founded by Bayla Lichter. Her vision is for every child to get the best therapy for their individual needs: experienced BCBAs who understand what each child should work on, the right therapist for each child, and a supportive environment to grow and flourish.",
      "Bayla received her Masters in Early Childhood Education from Mercy College, NY in 2012, and completed her BCBA coursework at the Florida Institute of Technology in 2013.",
      "Before opening her own company, she was Director of Behavioral Services at an ABA center, after working as a clinical supervisor for multiple ABA providers across Northern New Jersey. She has also provided consultation and ongoing supervision on classroom-based behavioral interventions for school districts in New Jersey.",
      "Her work in ABA and early intervention spans clinic, school, home and community settings, with individuals from 1.5 to 21 years of age.",
      "We encourage parental input and stay in close communication with parents to follow progress outside of sessions.",
    ],
    photo: {
      src: t("bayla-lichter.jpg"),
      alt: "Bayla Lichter, founder of Social Circle ABA",
      position: "35% 20%",
    },
    signoff: { name: "Bayla Lichter, MS. Ed., BCBA, LBA", role: "Owner and Founder" },
  },

  voice: {
    quote: "We foster a warm, family-friendly environment from leadership to staff, where every child is cherished, and parents' voices are heard and valued.",
    name: "Social Circle ABA",
    role: "Passaic, New Jersey",
  },

  // Their home page list "ABA Therapy can help your child improve", word for word (details split with ";")
  values: {
    title: "ABA therapy can help your child improve",
    items: [
      "Communication: Understanding and following directions; Requesting desires; Expressing feelings",
      "Social: Interacting with peers; Parallel play; Turn taking",
      "Behavior: Decreasing negative behavior; Increasing functionally appropriate behavior",
      "Functional: Safety skills; Toilet training; Eating with utensils",
    ],
  },

  order: ["proofs", "approach", "values", "services", "how", "gallery", "where", "story", "voice", "faq", "start"],

  // Logos and list from the insurance block on their home page (https://socialcircleaba.com/, read Dec 14 2026).
  // Logo files were fetched there in the browser, trimmed and their white background made transparent.
  insurance: {
    title: "Medicaid and most major insurance accepted",
    intro: "We accept NJ FamilyCare (Medicaid) and most major plans, and we handle the insurance for you.",
    items: [
      { name: "NJ FamilyCare (Medicaid)" },
      { name: "Horizon NJ Health", logo: t("ins-horizon.png") },
      { name: "Aetna Better Health of New Jersey", logo: t("ins-aetna-better-health.png") },
      { name: "Wellpoint", logo: t("ins-wellpoint.png") },
      { name: "Horizon BCBS" },
      { name: "Blue Cross Blue Shield", logo: t("ins-bcbs.png") },
      { name: "Anthem" },
      { name: "Independence" },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Meritain Health", logo: t("ins-meritain.png") },
    ],
    note: "Don't see your insurance? No worries. We can explore out-of-network billing or help you find other payment options.",
  },

  // Footer links on every page of their site
  socials: [
    { network: "facebook", href: "https://www.facebook.com/socialcircleaba" },
    { network: "instagram", href: "https://www.instagram.com/socialcircleaba/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/social-circle-aba/" },
  ],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis (ABA) therapy is grounded in the science of learning and behavior. It is commonly used to support individuals diagnosed with Autism Spectrum Disorder (ASD), helping with communication, behavior and social skills.",
    },
    {
      q: "Which insurance plans do you accept? Do you take Medicaid?",
      a: "We accept NJ FamilyCare (Medicaid) through Horizon NJ Health, Aetna Better Health of NJ and Wellpoint. We also accept Horizon BCBS, Anthem, Independence and other Blue plans, Aetna and Meritain. If you don't see your plan, contact us and we can explore out-of-network billing or other payment options.",
    },
    {
      q: "Are you accepting new clients? Is there a waitlist?",
      a: "Yes, we are accepting new clients and currently have no waitlist.",
    },
    {
      q: "What ages are your center programs for?",
      a: "Our center programs in Passaic are for children ages 2 to 9. Early Learners is a full-day program for ages 2 to 6, and After-School runs Monday to Thursday from 3 to 7 PM for ages 6 to 9.",
    },
    {
      q: "Where are services provided?",
      a: "At our center, 145 Main Ave in Passaic, and in your home throughout Northern NJ, including Passaic, Bergen and Essex counties and surrounding areas. Community-based services are available as well.",
    },
    {
      q: "Do you require a minimum amount of therapy hours?",
      a: "We require at least 10 hours per week to make meaningful progress. Following the established therapy schedule consistently is very important.",
    },
    {
      q: "What does ABA therapy consist of?",
      a: "Weekly direct therapy by an RBT (Registered Behavior Technician), weekly parent training by a BCBA (Board Certified Behavior Analyst), weekly supervision of the RBT by the BCBA, and weekly treatment planning, with the BCBA creating goals and materials for the RBT.",
    },
    {
      q: "What is the cost of ABA therapy?",
      a: "ABA therapy is covered by most insurances for individuals with an autism spectrum disorder diagnosis. Your cost depends on your plan, and we will explain your coverage before services start.",
    },
    {
      q: "Does my child need an autism diagnosis to start ABA therapy?",
      a: "Most insurance plans require an autism diagnosis before ABA therapy starts. Call us at 973-630-2633 and we'll walk you through the next steps.",
    },
  ],

  start: {
    title: "Get started today",
    body: "Your child deserves the best therapy possible. Tell us a little about your child, or ask to schedule a tour of our Passaic center.",
    formTitle: "Get started",
    formIntro: "Leave your details and our team will reach out about services, insurance and next steps.",
  },

  footer: [
    ["Services", ["Center-based therapy", "In-home therapy", "Initial assessments", "Parent training"]],
    ["Families", ["Our process", "Insurance", "FAQ", "Contact us"]],
    ["About", ["About us", "Our center", "Careers"]],
  ],
  copyrightName: "Social Circle ABA",
  previewNote: "The logo, insurance logos and the center and founder photos are from your own website. The photos on the home-based, assessment and parent training cards are the ones your site uses on its home and careers pages. The number puzzle photo by the opening headline and the stacking blocks photo are Unsplash placeholders.",
};
