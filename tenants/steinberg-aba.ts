import type { Tenant } from "./types";

// Facts read from sbsaba.com (www.sbsaba.com) on Dec 12 2026: home, /about, /about/our-team, /aba-services,
// /aba-services/chicago-aba-therapy, /aba-therapy, /what-is-aba-therapy, /what-is-aba-therapy/in-home-aba-therapy,
// /insurance, /contact, /schools-academic-partnerships, /abacareers, /professionals and the seven service pages
// (social skills, school consultations, behavior plans & parent coaching, feeding, potty training, sleep).
// Areas: the homepage "ABA Therapy in Chicago" paragraph. Insurance: /insurance (BCBS of Illinois PPO and BCBS HMO,
// single-case agreements, Missing Piece billing). Award: the 2019 Best of Skokie badge in the site footer.
// Story: /about "About our founder". Team: /about/our-team, leadership and behavior analysts pictured; the 11 ABA
// therapists listed by name only. Socials: every page footer (Facebook, X, LinkedIn) and /contact (Pinterest).
// Badges: the site footer (2019 Best of Skokie award, BACB ACE provider logo). Reviews: copied word for word from /aba-services/feeding-therapy
// (Jill Harte), /professionals (Gail) and /aba-services/social-skills (Lakey Silber).
// Photos: every photo is their own. The team night photo is on /abacareers; the founder photo is on /about; the
// headshots are the round cut-outs on /about/our-team, cropped inside the circle (head-*.jpg). The three event booth
// photos are from their WordPress uploads (2018/04 and 2020/01) and are not shown on a live page today.
// The service photos on their live site are Shutterstock images, so none of them are used.
// Service descriptions are condensed from their pages for them to review.

const t = (p: string) => `/t/steinberg-aba/${p}`;

export const steinbergAba: Tenant = {
  slug: "steinberg-aba",
  name: "Steinberg Behavior Solutions",
  source: "https://www.sbsaba.com",
  readOn: "Dec 12 2026",

  // Their current transparent logo: teal puzzle piece, black figures and a black wordmark panel
  logo: { src: t("logo.png"), width: 300, height: 155, alt: "Steinberg Behavior Solutions" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#17606d",
    onBrand: "#ffffff",
    onBrandMuted: "#d6eff3",
    brandDeep: "#1a6f7e",
    soft: "#eaf6f8",
    accent: "#48bad2",
    accentHover: "#3aaac2",
    onAccent: "#10282e",
    accentSoft: "#dff3f7",
    ink: "#1c2628",
    ink2: "#4a5b5f",
    line: "#d5e6e9",
    deep: "#0f3f48",
    onDeepMuted: "#cde6eb",
  },

  contact: {
    phone: "847.676.5398",
    phoneHref: "tel:+18476765398",
    email: "info@sbsaba.com",
    address: ["3109 W. North Shore Ave.", "Chicago, IL 60645"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#story", label: "Our founder" },
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Areas" },
  ],

  hero: {
    // Their own line: "One step at a time, we will teach your child how."
    lead: "One step",
    highlight: "at a time",
    sub: "In-home and in-school ABA therapy for young children with autism in Chicago and the northern suburbs. Every program is designed and supervised by a Board Certified Behavior Analyst.",
    background: {
      src: t("team-night.jpg"),
      alt: "The Steinberg Behavior Solutions team, men and women, standing together in front of a brick wall at a team night",
      position: "30% 40%",
    },
    photos: [
      {
        src: t("booth-selfie.jpg"),
        alt: "Sarah Steinberg and two colleagues in white Steinberg Behavior Solutions polo shirts, smiling at their event booth",
        position: "50% 30%",
      },
      {
        src: t("booth-team.jpg"),
        alt: "Three team members in #SBSFamily shirts beside the One step at a time banner at an event",
        position: "60% 40%",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [
    { name: "Chicago" },
    { name: "Evanston" },
    { name: "Skokie" },
    { name: "Wilmette" },
    { name: "Glenview" },
    { name: "Northbrook" },
    { name: "Highland Park" },
    { name: "Deerfield" },
    { name: "Lincolnshire" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school, daycare or camp" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "award", label: "Every program designed and supervised by a BCBA" },
    { icon: "calendar", label: "Your BCBA visits your family every week" },
    { icon: "shield", label: "In-network with Blue Cross Blue Shield of Illinois" },
    { icon: "sparkles", label: "2019 Best of Skokie Award winner" },
  ],

  // /aba-services/chicago-aba-therapy: "How We Teach", "The Evaluation Process", "Generalization and Maintenance",
  // "Program Supervision Meetings"
  approach: {
    title: "In teaching your child, we first just play",
    body: "Our therapist becomes someone your child wants to play with. Once we know the goal, we find the step your child can already do, then break the skill down and teach each part until it is mastered, before moving to the next.",
    photo: {
      src: t("booth-table.jpg"),
      alt: "The Steinberg Behavior Solutions table at an event, with the team seated behind brochures and the One step at a time banner",
    },
    points: [
      ["An evaluation at home or school", "A BCBA meets with you first to learn your child's history and your goals, then uses assessments such as the VB-MAPP, ABLLS-R, AFLS, EFLS and PEAK."],
      ["Every area of development", "Language, play, social skills, motor skills and self-help, from feeding, sleep and potty training to dressing and toothbrushing."],
      ["Use it or lose it", "Each skill is practiced across people, places and materials, then reviewed daily so your child keeps it."],
      ["Weekly supervision meetings", "Your BCBA comes to your family every week, adds new goals as old ones are mastered and shows you how to carry skills into daily life."],
    ],
  },

  // /about: "About our founder"
  story: {
    eyebrow: "About our founder",
    title: "The heart of a sister and a mother",
    paragraphs: [
      "Sarah grew up with a younger brother with autism. Today she is a wife and the mother of seven young children, and she brings the heart of a sister and a mother to every family she meets.",
      "She received her Masters in Psychology: Applied Behavior Analysis from California State University, Los Angeles, and is a Board Certified Behavior Analyst with over 15 years of experience in home, school and clinical settings.",
    ],
    photo: {
      src: t("story-sarah.jpg"),
      alt: "Sarah Steinberg, founder of Steinberg Behavior Solutions",
      position: "50% 30%",
    },
    signoff: { name: "Sarah Steinberg, MS, BCBA, LBA-IL", role: "Founder & President" },
  },

  voice: {
    quote: "Connect to each child and family with the brain of a behavior analyst and the heart of a friend.",
    name: "Steinberg Behavior Solutions",
    role: "Our mission",
  },

  services: {
    title: "Individualized and comprehensive ABA programs",
    intro: "Each of these is part of your child's comprehensive ABA program, planned and supervised by your BCBA.",
    draft: true,
    items: [
      {
        id: "home-school-aba",
        short: "ABA programs",
        title: "In-home and in-school ABA therapy",
        body: "One-on-one therapy where your child's day really happens: clothing in their own closet, meal time at your kitchen table, routines in their classroom. Early intervention is available for children from 18 months to 5 years.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
      {
        id: "parent-coaching",
        short: "Parent coaching",
        title: "Behavior plans and parent coaching",
        body: "A functional assessment shows what your child is trying to communicate. We write the behavior plan and coach you through the hardest times, such as dinner time or bed time, until the new routine holds.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
      {
        id: "school-consultations",
        short: "School consultations",
        title: "School consultations",
        body: "Classroom behavior plans, teacher and staff training, 1:1 aide supervision and advocacy at IEP meetings, with schools, daycares and camps.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
      {
        id: "social-skills",
        short: "Social skills",
        title: "Social skills",
        body: "Taught in the natural environment with video modeling and role play, often with siblings and peers, so your child builds the confidence to make and keep friends.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
      {
        id: "feeding",
        short: "Feeding therapy",
        title: "Feeding therapy for picky eaters",
        body: "A detailed feeding evaluation, then systematic desensitization with positive reinforcement at every step, to gently expand your child's menu.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
      {
        id: "potty",
        short: "Potty training",
        title: "Potty Party Plans",
        body: "A step by step plan built on shaping and positive reinforcement, with visuals and charts, support in the bathroom and daily follow up by phone.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
      {
        id: "sleep",
        short: "Sleep support",
        title: "Sleep consultations",
        body: "Once medical issues are ruled out, we find what drives the night time behavior and write a plan that ends with your child asleep on time, in their own bed.",
        photo: t("booth-table.jpg"),
        alt: "The Steinberg Behavior Solutions table at an event",
      },
    ],
  },

  team: {
    title: "Get to know our team",
    intro: "A handpicked team of highly skilled professionals: our leadership and behavior analysts, and the ABA therapists who work one-on-one with children.",
    style: "round",
    // Headshots are their own round cut-outs from /about/our-team, cropped inside the circle so only the photo shows.
    // The ABA therapists are listed by name only. Safia Sultana's card on their site uses a stock silhouette
    // (girl-employee-placeholder), so no therapist photos are shown and nobody is given a placeholder face.
    people: [
      { name: "Sarah Steinberg", role: "MS, BCBA, LBA-IL · Founder & President", photo: t("head-sarah.jpg"), alt: "Sarah Steinberg" },
      { name: "Jill Hollederer", role: "MS, BCBA, LBA-IL · Clinical Director", photo: t("head-jill.jpg"), alt: "Jill Hollederer" },
      { name: "Jennifer Negrete", role: "Client Services Coordinator", photo: t("head-jennifer.jpg"), alt: "Jennifer Negrete" },
      { name: "Dan Lynch", role: "MS, BCBA, LBA-IL · BCBA, Clinical Lead Supervisor", photo: t("head-dan.jpg"), alt: "Dan Lynch" },
      { name: "Brendan Birmingham", role: "MS, BCBA, LBA-IL · BCBA", photo: t("head-brendan.jpg"), alt: "Brendan Birmingham" },
      { name: "Elena Molloy", role: "MA, BCBA, LBA-IL · BCBA", photo: t("head-elena.jpg"), alt: "Elena Molloy" },
      { name: "Faith Cardenas", role: "MA, BCaBA, LBA-IL · BCaBA", photo: t("head-faith.jpg"), alt: "Faith Cardenas" },
      { name: "Uche Chinweokwu", role: "ABA Therapist" },
      { name: "Grace Coyne", role: "ABA Therapist" },
      { name: "Tucker Felts", role: "ABA Therapist" },
      { name: "Dora Herrera", role: "ABA Therapist" },
      { name: "Cassie Jao", role: "ABA Therapist" },
      { name: "Alexa Karp", role: "ABA Therapist" },
      { name: "Esther (Esti) Kohn", role: "ABA Therapist" },
      { name: "Mahreen Qureshi", role: "ABA Therapist" },
      { name: "Safia Sultana", role: "ABA Therapist" },
      { name: "Alexandra Szarej", role: "ABA Therapist" },
      { name: "Miranda Yasak", role: "ABA Therapist" },
    ],
  },

  // /aba-therapy "How ABA Therapy Works at SBS" and /what-is-aba-therapy/in-home-aba-therapy
  steps: {
    title: "How ABA therapy works at SBS",
    intro: "From the first call to weekly supervision meetings, a Board Certified Behavior Analyst guides your child's program.",
    items: [
      { title: "Consultation and assessment", body: "Call 847.676.5398 or fill out our form. A BCBA meets with you and evaluates your child's needs, behaviors and goals at home or at school." },
      { title: "A personalized plan", body: "Your BCBA writes a treatment plan that targets every area of your child's development." },
      { title: "Weekly 1:1 therapy", body: "Sessions take place at home, in school or daycare, or in the community, with a trained ABA therapist." },
      { title: "Progress and parent support", body: "We review the data continuously, adjust the plan and train you to reinforce skills at home." },
    ],
  },

  where: {
    title: "Chicago and the northern suburbs",
    body: "We provide in-home and in-school ABA therapy across Chicago, and school and home consultations in Evanston, Skokie, Wilmette, Glenview, Highland Park, Northbrook, Deerfield and Lincolnshire.",
    office: { label: "Main office", lines: ["3109 W. North Shore Ave.", "Chicago, IL 60645"] },
    extra: "You can also reach us at 773.345.4608 or info@sbsaba.com.",
  },

  // Copied word for word from their service pages and /professionals
  reviews: {
    title: "In the words of families and schools",
    intro: "Parents and educators who have worked with Sarah and the SBS team.",
    items: [
      {
        quote: "Thank you, from the bottom of my heart for caring, truly caring, about my child and for being the most loving and wonderful person. I don’t know how we got so lucky, but the day you walked through our door, was the day everything changed.",
        name: "Jill Harte",
        detail: "Parent",
      },
      {
        quote: "Throughout the process, Sarah helped me mold the structure to fit my daughter’s constantly changing needs while giving me the confidence and encouragement I needed to trust my own intuition to know when it was time to take the next step. The results were precisely as Sarah had predicted each step of the way.",
        name: "Gail",
        detail: "Parent, Chicago",
      },
      {
        quote: "Sarah started working with a student in our school who had selective mutism. The child did not speak for two and a half years in our school. Within the first week, the child said many words to Sarah and in the second week, the child started saying words to the teacher.",
        name: "Lakey Silber",
        detail: "Early Childhood Director, Cheder Lubavitch Hebrew Day School",
      },
    ],
  },

  order: ["proofs", "approach", "story", "services", "team", "how", "reviews", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is a scientific approach to understanding and improving behavior. Endorsed by the US Surgeon General, it is recognized as a highly effective treatment for children on the autism spectrum. We collect and analyze data so your BCBA can see where your child is making progress and change the program where support is most needed.",
    },
    {
      q: "Why have therapy at home?",
      a: "Your child learns in the place they know best, without the stress of new and unfamiliar settings. We can teach about clothing in your child's closet, meal time skills at your kitchen table and toothbrushing in your bathroom, and you learn strategies you can use every day.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We are in-network with Blue Cross Blue Shield of Illinois PPO and Blue Cross Blue Shield HMO. If your carrier is not listed, ask us about a single-case agreement. We work with Missing Piece Billing and Consultation Services, and together we handle everything from eligibility and authorizations to exclusions and denials.",
    },
    {
      q: "What ages do you work with?",
      a: "Our early intervention program is designed for young children from 18 months to 5 years. As our clients grow, we use assessment tools that follow them through the life span, from home and school skills to independent living.",
    },
    {
      q: "How involved will I be?",
      a: "Very. We involve you from the start, and parents are strongly encouraged to attend the weekly supervision meetings and take part in sessions, so the same strategies are used when the therapy team is not there.",
    },
    {
      q: "Can you work with my child's school?",
      a: "Yes. Your BCBA can assess your child in the classroom, write a behavior plan and train the teachers, supervise a 1:1 aide and advocate for you at IEP meetings. We have partnered with schools, daycares and camps such as Arie Crown Hebrew Day School, Akiba Schechter Jewish Day School, Bright Horizons and Ramah Day Camp.",
    },
    {
      q: "Who will work with my child?",
      a: "Every program is designed and supervised by one of our Board Certified Behavior Analysts, and a team of direct behavior therapists provides the therapy. Every therapist completes a comprehensive training curriculum before working with any child.",
    },
    {
      q: "How do I get started?",
      a: "Call our main office at 847.676.5398 or fill out the form below. Our intake coordinator will answer your questions and set up a consultation.",
    },
  ],

  start: {
    title: "Contact us to find out how to help your child succeed",
    body: "If you are looking to change your child's life, get started right away. We are here to help.",
    formTitle: "Get started",
    formIntro: "Leave your details and our intake coordinator will be in touch.",
  },

  // /insurance (plans, single-case agreements, Missing Piece) and the homepage "Insurance" and "No Paperwork" blocks.
  // Their site shows no insurer logos, so the names render as wordmarks.
  insurance: {
    title: "Insurance we accept",
    intro: "We make all the calls and do all the legwork to get the insurance coverage you need, and we handle all of the paperwork, including authorization and appeals.",
    items: [{ name: "Blue Cross Blue Shield of Illinois PPO" }, { name: "Blue Cross Blue Shield HMO" }],
    note: "If your carrier is not listed, ask us about a single-case agreement to be covered as in-network. We work with Missing Piece Billing and Consultation Services on everything from eligibility and authorizations to exclusions and denials.",
  },
  // Footer of every page (Facebook, X, LinkedIn) and /contact (Pinterest)
  socials: [
    { network: "facebook", href: "https://www.facebook.com/SteinbergBehaviorSolutions" },
    { network: "x", href: "https://twitter.com/ChildBehaviors" },
    { network: "linkedin", href: "https://www.linkedin.com/company/steinberg-behavior-solutions" },
    { network: "pinterest", href: "https://www.pinterest.com/SteinbergBS/" },
  ],
  // Site footer: the 2019 Best of Skokie award and the BACB ACE provider logo (files from their uploads)
  badges: [
    { name: "2019 Best of Skokie Award, Educational Consultant", logo: t("badge-best-of-skokie-2019.png"), detail: "Best of Skokie 2019" },
    { name: "BACB Authorized Continuing Education (ACE) Provider", logo: t("badge-bacb-ace.png"), detail: "BACB ACE Provider" },
  ],

  footer: [
    ["Services", ["ABA therapy", "Parent coaching", "School consultations", "Social skills", "Feeding therapy", "Potty training", "Sleep support"]],
    ["Families", ["What is ABA therapy?", "In-home ABA therapy", "Insurance", "Books", "Blog", "Contact"]],
    ["About", ["About us", "Our team", "Schools & partnerships", "Careers"]],
  ],
  copyrightName: "Steinberg Behavior Solutions",
  previewNote:
    "Every photo and the logo are your own: your team night photo, event booth photos from your site's uploads, Sarah's About page photo and your team headshots, cropped inside their circles. ABA therapists are listed by name, so the placeholder silhouette on your team page is not shown. No stock photos are used.",
};
