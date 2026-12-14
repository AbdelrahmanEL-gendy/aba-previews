import type { Tenant } from "./types";

// Facts read from basicsabatherapy.com on Dec 12 2026: home, /our-approach, /services-1 (Trauma
// Informed ABA), /in-school-suport, /parent-consulting, /trainings, /meet-our-ceo, /our-policies,
// /contact, /basics-careers and the blog interview "Interview with Saundra Bishop, CEO and Clinical
// Director of BASICS ABA Therapy, LLC by Kristin Thomas" (May 6 2021).
// Years of experience follow the home page (over 20 years in ABA, a BCBA for 15); the older
// Meet Saundra page still says 18 and 11. The site lists no phone number and no street address,
// so the page leads with email and the inquiry form.
// Photos: every photo is their own, from the professional shoot of Saundra working with clients
// that runs through their home, Therapy, Our Approach and careers pages, plus her two headshots.
// Crops keep the children in front and stop at the waist where she sits on the floor; her
// sleeveless studio headshot is cropped to head and hair. Their Squarespace template stock
// (swing, pay phones, tablet) and three studio shots that look like stock are not used.
// The family-style quotes are copied exactly from their home page and /trainings.
// Logo: their own "ABA Basics Final.png" (opaque purple tile with the rainbow, #666AB1).

const t = (p: string) => `/t/basics-aba/${p}`;

export const basicsAba: Tenant = {
  slug: "basics-aba",
  name: "BASICS ABA Therapy",
  source: "https://www.basicsabatherapy.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 600, height: 476, alt: "BASICS ABA Therapy" },
  motif: "plain",
  font: "nunito",
  theme: {
    brand: "#5a5ea6",
    onBrand: "#ffffff",
    onBrandMuted: "#e4e5f5",
    brandDeep: "#4b4f99",
    soft: "#eeeff9",
    accent: "#fcf466",
    accentHover: "#f3e94a",
    onAccent: "#24264f",
    accentSoft: "#fefbd8",
    ink: "#1e1f3a",
    ink2: "#4d4f6b",
    line: "#dcdcee",
    deep: "#2b2d5e",
    onDeepMuted: "#c9cbea",
  },

  contact: {
    email: "info@basicsaba.com",
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Therapy" },
    { href: "#story", label: "Meet Saundra" },
    { href: "#how", label: "How it works" },
    { href: "#reviews", label: "Trainings" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Home page: "people engage in behaviors in order to have a need met"
    lead: "Every behavior",
    highlight: "meets a need",
    sub: "Trauma-informed ABA therapy in Washington, DC, at home, at school and after school, that teaches self advocacy rather than compliance.",
    background: {
      src: t("hero-girl.jpg"),
      alt: "A smiling girl in a butterfly dress trading toy pieces with her therapist during a session at home",
      position: "45% center",
    },
    photos: [
      {
        src: t("hero-hands.jpg"),
        alt: "Saundra Bishop and a girl sitting on the living room floor, both with toys balanced on their heads",
      },
      {
        src: t("hero-kitchen.jpg"),
        alt: "Saundra Bishop following a picture recipe card at the stove during a cooking session",
        position: "60% center",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Washington, DC" }],
  settings: [
    { icon: "home", label: "In your home" },
    { icon: "school", label: "At school, daycare or homeschool" },
    { icon: "users", label: "In after-school programs" },
    { icon: "video", label: "By telehealth" },
  ],

  proofs: [
    { icon: "award", label: "Over 20 years in ABA, and a BCBA for 15" },
    { icon: "heart", label: "Led by a Certified Clinical Trauma Professional" },
    { icon: "users", label: "Children and young adults, ages 2 to 26" },
    { icon: "sparkles", label: "OSSE certified to provide CEU trainings for schools" },
  ],

  values: {
    title: "What we believe",
    items: [
      "We presume competence",
      "Students can say no",
      "Self advocacy matters",
      "Parents are partners",
      "Data graphed daily",
      "Autistic voices matter",
      "Neurodivergence is celebrated",
      "Culturally competent, anti-racist programming",
    ],
  },

  approach: {
    title: "We look for the need, then teach a kinder way",
    body: "Behavior is a form of communication, and it is important to understand it rather than control it. Traditional ABA may use consequences to control behavior. We use them to help your child self advocate and get a need met, with a focus on trauma-informed care.",
    photo: {
      src: t("approach-writing.jpg"),
      alt: "A child in a patterned headband writing on a worksheet at the table during a session",
    },
    points: [
      ["We find the need", "We work out what need a behavior is meeting for your child, whether that is escape, attention, access or a self-stimulatory effect."],
      ["We teach a new way", "Your child learns an effective way to get that need met, such as asking for a break with a card, a gesture or calm words."],
      ["We make it easier", "We add accommodations that make the situation easier to manage, and teach any missing foundational skills."],
      ["Your child can always say no", "Students are allowed to say no, ask for breaks and decline touch. We do not practice extinction."],
    ],
  },

  services: {
    title: "Therapy that honors the whole child and family",
    intro: "We use your child's own data to build behavioral, communication and social skills goals, working together with your child, your family and other professionals.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "aba",
        short: "Trauma-informed ABA",
        title: "Trauma-informed ABA at home and by telehealth",
        body: "Well-trained ABA therapists carry out a program written by your BCBA, with facilitated playdates with peers and group outings to restaurants, museums, parks and libraries to practice new skills.",
        photo: "",
        alt: "Saundra Bishop in a rainbow face mask handing a toy piece across the living room floor",
      },
      {
        id: "school",
        short: "School support",
        title: "Support in daycare and private school",
        body: "We join your child in daycare, private school or a homeschool program, giving 1:1 support alongside teachers with behavior, language and social skills, half day or full day if clinically appropriate.",
        photo: "",
        alt: "A young man in a cap and a child working through worksheets together at a table",
      },
      {
        id: "parents",
        short: "Parent consulting",
        title: "Parent coaching and consulting",
        body: "For families facing big tantrums, hitting siblings, threats or yelling. Saundra assesses, writes a behavior plan that is realistic for your family, then coaches you through it, ideally in less than 10 sessions.",
        photo: "",
        alt: "Saundra Bishop laughing with a young woman as they cook together at the stove",
      },
    ],
  },

  story: {
    eyebrow: "Meet Saundra",
    title: "A DC practice built on kindness",
    paragraphs: [
      "Saundra Bishop founded BASICS ABA Therapy in Washington, DC. She has over 20 years of experience in Applied Behavior Analysis and with Autistic people, and has been a BCBA for 15 years.",
      "She is especially passionate about trauma-informed behavior management and about teaching models that focus on self advocacy rather than compliance. She is a Certified Clinical Trauma Professional and is Level 1 PRT certified.",
      "In the District, most BASICS clients are boys and young men of color, so the team teaches social and communication skills that fit the communities those students live in. Before any program starts, they check with parents that the goal is being taught the way they want it taught.",
      "She is licensed in Virginia and Maryland, certified to give trainings for Type-2 CEUs, DC Public Schools CEUs and CFSA foster parent hours, and a frequent conference speaker. She was a foster parent for 7 years and now has 4 daughters, with and without special needs.",
    ],
    photo: {
      src: t("story-saundra.jpg"),
      alt: "Saundra Bishop smiling in front of a blue backdrop",
    },
    signoff: { name: "Saundra Bishop, MS, BCBA, LBA, CCTP", role: "Founder, CEO and Clinical Director" },
  },

  steps: {
    title: "How therapy starts at BASICS",
    intro: "Every program is built from your interview and from time spent with your child.",
    items: [
      { title: "Send an inquiry", body: "Email info@basicsaba.com or send our inquiry form, and tell us a little about your child." },
      { title: "Interview and observation", body: "Your BCBA interviews you and observes your child, then completes a functional behavior assessment." },
      { title: "A plan with your goals", body: "You receive a treatment plan and a behavior plan, usually with 20 to 30 individual skill goals." },
      { title: "Therapy and team meetings", body: "Sessions usually run 2.5 to 3 hours, 5 days a week, with a quarterly team meeting to review progress together." },
    ],
  },

  where: {
    title: "In your home and your child's school, across DC",
    body: "BASICS ABA Therapy provides services in-home, at school and in after-school programs in the District of Columbia, and by telehealth. We also join children in their daycare, private school and homeschool programs.",
    // "Place: detail" lines render as one row each
    office: {
      label: "Where therapy happens",
      lines: [
        "Washington, DC: In homes, at school and in after-school programs across the District",
        "Daycare and private school: 1:1 support alongside teachers, if clinically appropriate",
        "Telehealth: ABA and parent coaching by telehealth",
      ],
    },
    extra: "Therapy hours are Monday to Friday, 9:00 am to 7:30 pm, and Saturday, 9:00 am to 3:00 pm.",
  },

  reviews: {
    title: "What professionals say about Saundra's trainings",
    intro: "Saundra trains BCBAs, clinicians, teachers and parents. These words come from people who attended.",
    items: [
      {
        quote: "Saundra provides a learner-focused, respectful, and dignified approach to behaviour intervention, that considers the impact of an individual’s complete learning history and range of experiences on current behaviour.",
        name: "Shelley McLean (she, her, hers), M.Ed., BCBA",
        detail: "Coordinator, Autism in Education, Atlantic Provinces Special Education Authority (APSEA)",
      },
      {
        quote: "I enjoyed the session and trauma is an area I really work to gain competence. Your passion and knowledge for this topic was transferred during the webinar. I look forward to more trainings.",
        name: "Webinar attendee",
      },
      {
        quote: "I would recommend this training to others for sure. I really enjoyed the presenter and the information was applicable and useful in what I do.",
        name: "Training attendee",
      },
    ],
  },

  voice: {
    quote: "Our field can only get better if we have a variety of voices.",
    name: "Saundra Bishop",
    role: "CEO and Clinical Director",
  },

  order: ["proofs", "approach", "where", "story", "services", "how", "reviews", "voice", "faq", "start"],

  faqs: [
    {
      q: "Where do you provide therapy?",
      a: "In homes, at school and in after-school programs across the District of Columbia, and by telehealth. We also support children in daycares, private schools and homeschool programs.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We accept HSCSN, Aetna, United and AmeriHealth, among others. Email info@basicsaba.com and we will check your plan.",
    },
    {
      q: "What ages do you work with?",
      a: "We work with clients from age 2 to 26, children and young adults with and without disabilities.",
    },
    {
      q: "How long are sessions?",
      a: "Students typically receive services 5 days a week, and each session is usually 2.5 to 3 hours. Therapy runs Monday to Friday, 9:00 am to 7:30 pm, and Saturday, 9:00 am to 3:00 pm.",
    },
    {
      q: "Is my child allowed to say no?",
      a: "Yes. Students are allowed to say no, ask for breaks and decline touch. We teach self advocacy rather than compliance, and we do not practice extinction.",
    },
    {
      q: "Can I see my child's progress?",
      a: "Yes. Data is graphed daily and parents have access to it. Most families also have a quarterly team meeting of 1 to 2 hours to review progress and troubleshoot behavior.",
    },
    {
      q: "Do you offer trainings for schools and providers?",
      a: "Yes. We are OSSE certified to provide CEU trainings for schools, and we offer BCBA CEU trainings and trainings for organizations, including ABCs of Behavior and Trauma-Informed Behaviorism.",
    },
  ],

  start: {
    title: "Tell us about your child",
    body: "Send us a note and our team will reach out about services, availability and next steps.",
    formTitle: "Inquiry form",
    formIntro: "Leave your details and we will be in touch by email.",
  },

  footer: [
    ["Therapy", ["Trauma-informed ABA", "School support", "Parent consulting"]],
    ["About", ["Our approach", "Meet our CEO", "Safety protocols", "Policies"]],
    ["More", ["Trainings", "Blog", "Careers", "Contact"]],
  ],
  copyrightName: "BASICS ABA Therapy, LLC",

  // Home page: "We accept HSCSN, Aetna, United, Careerist and Ameri-Health." /our-policies: "Amerihealth
  // and HSCN". "Careerist" cannot be matched to a real insurer, so it is covered by "among others".
  // Their site shows no insurer logos, so these render as wordmarks.
  insurance: {
    title: "Insurance we accept",
    intro: "We accept HSCSN, Aetna, United and AmeriHealth, among others.",
    items: [{ name: "HSCSN" }, { name: "Aetna" }, { name: "United" }, { name: "AmeriHealth" }],
    note: "Email info@basicsaba.com and we will check your plan.",
  },
  // Linked in their site footer
  socials: [
    { network: "facebook", href: "https://www.facebook.com/BASICS-ABA-Therapy-147692491913101" },
    { network: "linkedin", href: "https://www.linkedin.com/company/b.a.s.i.c.s.-aba-therapy-llc/" },
  ],
  // The BHCOE seal in their site-wide footer
  badges: [{ name: "BHCOE Accredited", logo: t("badge-bhcoe.png"), detail: "2021" }],
  previewNote: "Every photo and the logo are from your own website.",
};
