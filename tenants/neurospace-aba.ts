import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from neurospaceaba.com (a React single-page site), the practice's own site: home, /about,
// /services, /f-a-q (answers read from the site's own content bundle, where the accordion text lives), /contact and
// /resources. Every fact and photo is logged with its page URL in aba-previews-src/neurospace-aba/NOTES.md.
// Their own images: the round logo, the astronaut mascot from the homepage welcome block and the "Our Family" photo
// on /about (Jennifer Waugh with her family; 600x299 on their site, shown here in the wide hero tile it suits).
// Every other photo on their site is website-builder stock (the starfield, the service-age photos, the blog
// thumbnails, the chalk rainbow), so none of it is reused; three labelled Unsplash placeholders stand in.
// No insurers, reviews or team beyond the founder are published, so there are no insurance, reviews or team sections.
// The values are their homepage "Our Core Values"; "Supporting progress" is the S and P of their name.

const t = (p: string) => `/t/neurospace-aba/${p}`;

export const neurospaceAba: Tenant = {
  slug: "neurospace-aba",
  name: "Neuro S.P.A.C.E. ABA",
  source: "https://neurospaceaba.com",
  readOn: "Dec 16 2026",

  // Their round badge logo, with the name set beside it
  logo: { src: t("logo.png"), width: 300, height: 300, alt: "Neuro S.P.A.C.E. ABA", wordmark: "Neuro S.P.A.C.E. ABA" },
  motif: "plain",
  font: "lexend",
  // Deep space indigo and violet from the logo ring, teal from the logo figures
  theme: {
    brand: "#2f2463",
    onBrand: "#ffffff",
    onBrandMuted: "#dad3f6",
    brandDeep: "#4a3596",
    soft: "#f2effb",
    accent: "#5bb3ab",
    accentHover: "#4ca59d",
    onAccent: "#0f2826",
    accentSoft: "#e3f4f2",
    ink: "#1d1a2b",
    ink2: "#4d4860",
    line: "#e3def1",
    deep: "#1e1745",
    onDeepMuted: "#cfc8ee",
  },

  contact: {
    phone: "(814) 801-3371",
    phoneHref: "tel:+18148013371",
    email: "Contact@neurospaceaba.com",
    address: ["105 Mount Vernon Ave", "Huntingdon, PA 16652"],
  },
  primaryAction: "Join our waitlist",

  nav: [
    { href: "#services", label: "Who we serve" },
    { href: "#story", label: "Our story" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Counties" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their mascot artwork: "Make Space for Every Mind"
    lead: "Make space",
    highlight: "for every mind",
    sub: "Local, family-owned ABA therapy from Huntingdon, PA, for children and young people from 18 months to 21 years across Blair, Centre, Huntingdon, Mifflin and Juniata counties.",
    background: {
      src: t("family.jpg"),
      alt: "Founder Jennifer Waugh and her family sitting together on wooden steps outdoors",
      position: "50% 45%",
    },
    finderTitle: "Counties we serve",
  },

  // County names without "County": every heading around them already says counties, and the full names
  // wrapped onto two lines in the two-column list on phones.
  areas: [
    { name: "Huntingdon" },
    { name: "Blair" },
    { name: "Centre" },
    { name: "Mifflin" },
    { name: "Juniata" },
  ],
  // /services "Who We Serve"
  settings: [
    { icon: "heart", label: "Early learners" },
    { icon: "school", label: "School-age children" },
    { icon: "users", label: "Adolescents" },
  ],

  proofs: [
    { icon: "home", label: "Local and family-owned" },
    { icon: "award", label: "Founded by a BCBA and parent" },
    { icon: "users", label: "Ages 18 months to 21 years" },
    { icon: "pin", label: "Five Central PA counties" },
  ],

  // Homepage "The Mission" and "Our Core Values"
  approach: {
    title: "The values behind our name",
    body: "S.P.A.C.E. stands for Supporting Progress with Acceptance, Compassion and Evidence-based strategies. Guided by the principles of Applied Behavior Analysis, we uphold these values in everything we do.",
    photo: {
      src: t("stock-rocket-launch.jpg"),
      alt: "Two boys on a grassy field watching their model rocket launch (placeholder photo)",
    },
    points: [
      ["Supporting progress", "Celebrating each child's unique strengths and promoting growth through compassionate care."],
      ["Acceptance", "Embracing each child's individuality and neurodiversity."],
      ["Compassion", "Providing compassionate care with empathy and patience."],
      ["Evidence-based practice", "Grounding our approach in proven ABA strategies."],
      ["Collaboration", "Partnering with families, caregivers and professionals."],
      ["Empowerment", "Equipping families with tools to thrive within our neurodiverse community."],
    ],
  },

  // /services, in their words
  services: {
    title: "Who we serve",
    intro: "Children and adolescents with developmental and behavioral needs, with a primary focus on Autism Spectrum Disorder. Every program is tailored to each child's developmental, social and emotional needs.",
    items: [
      {
        id: "early-learners",
        short: "Early learners",
        title: "Early learners, 18 months to 5 years",
        body: "An emphasis on foundational skills, including communication, play and early learning.",
        photo: t("stock-boy-sorting.jpg"),
        alt: "A little boy in a red sweater sorting small pieces into trays at a table (placeholder photo)",
      },
      {
        id: "school-age",
        short: "School-age children",
        title: "School-age children, 6 to 12 years",
        body: "A focus on functional communication, behavior regulation and fostering independence.",
        photo: t("stock-binoculars.jpg"),
        alt: "A boy in a green jacket looking through toy binoculars (placeholder photo)",
      },
      {
        id: "adolescents",
        short: "Adolescents",
        title: "Adolescents, 13 to 21 years",
        body: "Targeted development in social-emotional skills, executive functioning and peer relationships.",
        photo: t("stock-rocket-launch.jpg"),
        alt: "Two boys on a grassy field watching their model rocket launch (placeholder photo)",
      },
      {
        id: "social-group",
        short: "Social skills group",
        title: "Adolescent social skills group",
        body: "A structured group for teens with ASD and related conditions, building perspective-taking, conversation skills, emotional management, friendships and real-world social skills.",
        photo: t("stock-rocket-launch.jpg"),
        alt: "Two boys on a grassy field watching their model rocket launch (placeholder photo)",
      },
      {
        id: "family-collaboration",
        short: "Holistic care",
        title: "Holistic, collaborative care",
        body: "We address co-occurring conditions such as anxiety, ADHD or trauma-related symptoms alongside ASD, working closely with families and other care providers.",
        photo: t("stock-rocket-launch.jpg"),
        alt: "Two boys on a grassy field watching their model rocket launch (placeholder photo)",
      },
    ],
  },

  // /about "Our Story" and "Our Family"
  story: {
    eyebrow: "Our story",
    title: "Local, family-owned and five years in the making",
    paragraphs: [
      "We are a local, family-owned business, founded to enhance Intensive Behavioral Health Services for families in Central Pennsylvania and born from five years of careful planning.",
      "Our founder, a parent herself, saw the need for accessible, high-quality behavioral health services tailored to each child. Drawing on personal experience and professional expertise, she started Neuro S.P.A.C.E. ABA to fill the gap in services for families in the region.",
      "Jennifer Waugh, MS, BCBA, LBS, brings over 28 years of combined experience in early childhood education and behavioral therapy. She holds a Master of Science in Applied Behavior Analysis with a focus on ASD, a Bachelor of Science in Psychology and an Associate of Science in Human Development and Family Studies.",
    ],
    photo: { src: t("mascot.jpg"), alt: "The Neuro S.P.A.C.E. ABA astronaut mascot waving hello", position: "50% 50%" },
  },

  // Homepage "The Mission"
  voice: {
    quote: "Our mission is to celebrate each child's unique strengths, promote growth through compassionate care, and empower families with collaborative support.",
    name: "Neuro S.P.A.C.E. ABA",
    role: "Our mission",
  },

  // /f-a-q "How do I begin ABA therapy services for my child?" and the /contact waitlist block
  steps: {
    title: "How to begin services",
    intro: "From the waitlist to your child's first session, here is the path we follow with every family.",
    items: [
      { title: "Join the waitlist", body: "Our brief waitlist form is quick, free and non-binding, and puts you among the first to hear when an opening becomes available." },
      { title: "Documents and intake forms", body: "Send in your child's documents and complete our intake forms." },
      { title: "Family interview and assessment", body: "We meet with your family, then complete a clinical assessment of your child." },
      { title: "Treatment plan and authorization", body: "Your BCBA writes the treatment plan, and your insurance approves services before therapy begins." },
    ],
  },

  where: {
    title: "Serving five Central PA counties",
    body: "Blair, Centre, Huntingdon, Mifflin and Juniata counties, from our office in Huntingdon.",
    office: { label: "Our office", lines: ["105 Mount Vernon Ave", "Huntingdon, PA 16652"] },
    extra: "Office hours are Monday to Friday, 8:00 AM to 6:00 PM. We close on all major holidays so our team can spend time with their loved ones.",
  },

  order: ["proofs", "approach", "story", "voice", "services", "how", "where", "faq", "start"],

  // /f-a-q, answers from their site
  faqs: [
    {
      q: "What is Applied Behavior Analysis (ABA) therapy?",
      a: "ABA therapy is an evidence-based approach that uses structured techniques to teach and reinforce positive behaviors while reducing challenging ones. It is widely recognized for its effectiveness in supporting individuals with autism spectrum disorder and other developmental disabilities.",
    },
    {
      q: "What does a typical session involve?",
      a: "Sessions are highly individualized. They may include rapport building through preferred activities, Discrete Trial Training that breaks skills into small steps, Natural Environment Training that teaches skills in everyday settings, and play-based learning that builds social skills.",
    },
    {
      q: "How can parents be involved?",
      a: "Parents are encouraged to take part in sessions alongside therapists, reinforce skills at home in daily routines, and share observations and feedback with the team.",
    },
    {
      q: "How often are sessions?",
      a: "Sessions are held multiple times a week, from 10 to 40 hours per week. This intensity allows for consistent learning and skill development.",
    },
    {
      q: "What goals does ABA target?",
      a: "Skill acquisition, communication, social skills and behavior reduction, each tracked through measurable objectives tailored to your child's needs, preferences and environment.",
    },
    {
      q: "Which diagnoses do you work with?",
      a: "Our primary focus is Autism Spectrum Disorder. We also support ADHD, intellectual disabilities, anxiety and mood disorders that occur with ASD, sensory processing challenges, oppositional or aggressive behavior, executive functioning deficits and delays in adaptive skills such as hygiene, self-care and safety awareness.",
    },
    {
      q: "How do I begin services for my child?",
      a: "Join our waitlist. The process then runs through document submission, intake forms, a family interview, a clinical assessment, a treatment plan and service authorization, which is insurance approval before therapy begins.",
    },
  ],

  start: {
    title: "Interested in ABA services?",
    body: "We understand how important it is to find compassionate care for your family. Join our waitlist and you will be among the first to know when openings become available.",
    formTitle: "Join our waitlist",
    formIntro: "Quick, free and non-binding. We will be in touch when a spot opens up.",
  },

  footer: [
    ["Who we serve", ["Early learners", "School-age children", "Adolescents", "Social skills group"]],
    ["Counties", ["Huntingdon", "Blair", "Centre", "Mifflin", "Juniata"]],
    ["About", ["Our story", "FAQ", "Contact"]],
  ],
  copyrightName: "Neuro S.P.A.C.E. ABA LLC",

  // Footer icons on every page
  socials: [
    { network: "facebook", href: "https://www.facebook.com/685557474635332" },
    { network: "instagram", href: "https://www.instagram.com/neuro_s.p.a.c_aba/" },
  ],
  previewNote:
    "Your logo, your astronaut mascot, your family photo and the words are your own. The other photos on your current site are website-builder stock, so three labelled Unsplash placeholders stand in until we add photos of your team and families.",
};
