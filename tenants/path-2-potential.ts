import type { Tenant } from "./types";

// Facts read from path2potential.org on Dec 12 2026: home, /about-us, /meet-the-team, /testimonials
// (the Elfsight reviews widget, rendered in headless Chrome), /p2p-core-values, /what-is-aba-therapy,
// /insurance-plans, /enroll-your-child, /free-consultation, /contact-us, /bcba-supervision, /employment,
// /partners, /in-the-press, /social-media, /blog, the nine location pages and the Mar 21 2026 OPWDD blog post.
// Photos of people are all from their own site: the seven Meet the Team headshots, the Angels 4 Autism
// classroom event photo (blog cover, img_0991) and the founders' home visit photo (OPWDD post, img_8189).
// Every other photo on their site is stock (Envato codes, Pexels, another practice's file) or AI-made
// (the ChatGPT hero), so three service cards use Unsplash placeholders:
// home 1714646793000-45fb6d9816a6, parents 1758687126448-df2ab9d1eda9, social 1788882681162-41c2fc0d7594.
// Family quotes are copied exactly from their testimonials page. Service descriptions are condensed
// from their pages for them to review.
// Dec 14 (v2, paedia skin): the approach photo was a crop of the hero photo, so it is now an Unsplash placeholder
// (photo-1560328055-e938bb2ed50a, a boy on his father's shoulders), and the BCBA supervision card no longer repeats
// Jason (he is in the team and the founders photo): Unsplash photo-1508774101194-35d66eccbf63, cropped above the
// adult's face. Badges are the homepage "Featured on" row (CBS, 25 ABC, ABC, Autism Advocate Parenting Magazine),
// the "Our Partnerships & Endorsements" row (Progressive Pediatric Therapy, Forward Function, Love Serving Autism,
// Play4Autism) and the footer logos (Path 4 ABA, BACB ACE, Autism Speaks), all harvested from path2potential.org.
// The footer BBB seal image currently loads as a blank 1x1 pixel, so no BBB claim is made. Socials are the five
// footer icons. The homepage reviews widget shows Google, Facebook and Yelp, 4.8 overall (read Dec 14 2026).

const t = (p: string) => `/t/path-2-potential/${p}`;

export const path2Potential: Tenant = {
  slug: "path-2-potential",
  name: "Path 2 Potential",
  source: "https://path2potential.org",
  readOn: "Dec 12 2026",

  // Blue and green on transparent, dark tagline: light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 900, height: 172, alt: "Path2Potential Autism and Behavioral Therapy" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#2a62a3",
    onBrand: "#ffffff",
    onBrandMuted: "#dce9f7",
    brandDeep: "#2a62a3",
    soft: "#eef4fb",
    accent: "#89c643",
    accentHover: "#9cd35a",
    onAccent: "#16301a",
    accentSoft: "#e8f4d9",
    ink: "#1a2436",
    ink2: "#4d5a70",
    line: "#d6e2ef",
    deep: "#132a45",
    onDeepMuted: "#b9cce3",
  },

  contact: {
    phone: "1-833-AUTISM2",
    phoneHref: "tel:+18332884762",
    email: "info@path2potential.org",
    address: ["The Shops at Atlas Park", "71-19 80th Street, Suite 8213", "Glendale, NY 11385"],
  },
  primaryAction: "Free consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#story", label: "Our story" },
    { href: "#reviews", label: "Families" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Your child's",
    highlight: "potential",
    tail: "is waiting to unfold",
    sub: "In-home ABA therapy for children with autism across New York City, Westchester and Long Island, and in New Jersey, Florida and Arizona, plus remote teletherapy. In network with Aetna, Cigna, Oxford, UnitedHealthcare and more.",
    background: {
      src: t("hero-angels-event.jpg"),
      alt: "A classroom of children and adults holding up blue Angels 4 Autism drawstring bags",
      position: "center 35%",
      mobilePosition: "45% 35%",
    },
    finderTitle: "Where we provide ABA therapy",
  },

  areas: [{ name: "New York" }, { name: "New Jersey" }, { name: "Florida" }, { name: "Arizona" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "video", label: "Remote teletherapy" },
  ],

  proofs: [
    { icon: "award", label: "Co-founded in 2017 by Jason Lantier, a licensed behavior analyst since 2009" },
    { icon: "shield", label: "In network with Aetna, Anthem, Cigna, Emblem, Empire, GHI, Optum, Oxford and UnitedHealthcare" },
    { icon: "users", label: "BCBA, BCaBA and RBT providers on one team" },
    { icon: "sparkles", label: "ACE certified for BCBA continuing education" },
  ],

  approach: {
    title: "Every child can reach their full potential",
    body: "With evidence-based practices and qualified professionals trained in ABA, we believe therapy can make a real difference in how your child develops and communicates. Each program is individualized to your child, and we use your child's strengths to help teach and overcome their challenges. From day one we work with you to assemble the right therapist and the right tools for your child and your family.",
    photo: {
      src: t("approach-shoulders.jpg"),
      alt: "A small boy riding on his father's shoulders against a bright sky (placeholder photo)",
    },
    points: [
      ["Your child comes first", "Every decision at Path 2 Potential is weighed first on how it affects your child's skills, challenging behaviors and your satisfaction as a parent."],
      ["Family focused", "We work side by side with you, encouraging, teaching and keeping communication consistent."],
      ["One standard of training", "Our therapists share identical training and program design, so our most advanced therapy reaches every child we serve."],
      ["A team that stays", "We consider our therapists our most valuable asset, and we are proud of our low turnover rate."],
    ],
  },

  services: {
    title: "From ABA therapy to BCBA supervision",
    intro: "As an autism treatment provider, we bring parents, educators and healthcare providers together around your child's progress.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "One-on-one ABA therapy at home",
        body: "Direct ABA therapy with an ABA specialist in your home, following a comprehensive, individualized treatment plan written by one of our Board Certified Behavior Analysts.",
        photo: t("svc-home.jpg"),
        alt: "A man and a young boy building with colourful blocks at a table at home (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training and support groups",
        body: "Education in ABA for parents to get the most out of therapy, plus parent support groups, so the skills your child learns carry on between sessions.",
        photo: t("svc-parents.jpg"),
        alt: "A father helping his son with schoolwork at a colourful desk (placeholder photo)",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Social skills practiced in a group setting with peers of a similar age, the place where new friendships and conversations get easier.",
        photo: t("svc-social.jpg"),
        alt: "A small group of children working together around a table in a classroom (placeholder photo)",
      },
      {
        id: "supervision",
        short: "BCBA supervision",
        title: "BCBA and BCaBA supervision online",
        body: "Remote, low-cost supervision with a monthly payment plan. Our specialists help you prepare for the certification exam and meet your supervised fieldwork requirements.",
        photo: t("svc-supervision-maze.jpg"),
        alt: "Hands working through a pencil maze on paper at a wooden table (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "Getting started with Path 2 Potential",
    intro: "Your free consultation is the first step. Our team handles the insurance checks and keeps you posted along the way.",
    items: [
      { title: "Free consultation", body: "Call 1-833-AUTISM2 or leave your details, and we will reach out to talk through your child's needs." },
      { title: "Preliminary eligibility", body: "We call your insurance to confirm eligibility, benefits and your share of the cost. This usually takes 5 to 10 business days." },
      { title: "Enroll your child", body: "Once you hear back from us about eligibility, you can go ahead and enroll your child." },
      { title: "An individualized plan", body: "One of our BCBAs builds a comprehensive treatment plan around your child's needs, and therapy begins at home." },
    ],
  },

  team: {
    title: "Meet the team",
    intro: "The people behind every session: clinicians, case managers and the operations team that keeps services running smoothly for your family.",
    style: "portrait",
    people: [
      {
        name: "Jason Lantier, MA, MBA, L-BCBA",
        role: "Co-Founder & Chief Executive Officer",
        photo: t("team-jason.jpg"),
        alt: "Jason Lantier",
        bio: "A licensed behavior analyst since 2009, Jason co-founded Path 2 Potential in 2017 after co-founding LUV MICHAEL, which creates jobs for adults with autism.",
      },
      {
        name: "Angelina Acevedo",
        role: "Co-Founder & Chief Operating Officer",
        photo: t("team-angelina.jpg"),
        alt: "Angelina Acevedo",
        bio: "Spent more than seven years as Operations Manager at CARD before co-founding Path 2 Potential, where she leads planning, quality assurance and operations.",
      },
      {
        name: "Nicole Luccisano",
        role: "Clinical Director",
        photo: t("team-nicole.jpg"),
        alt: "Nicole Luccisano",
        bio: "A BCBA and Licensed Behavior Analyst with over 15 years in clinical leadership and school psychology, overseeing the quality of every intervention.",
      },
      {
        name: "Lupe Gonzalez",
        role: "Operations Manager",
        photo: t("team-lupe.jpg"),
        alt: "Lupe Gonzalez",
        bio: "Brings over 24 years in the medical field, and as the mother of a child on the spectrum she understands the concerns of our families.",
      },
      {
        name: "Devona Hemphill",
        role: "Case Manager and Staff Trainer",
        photo: t("team-devona.jpg"),
        alt: "Devona Hemphill",
        bio: "Mentors our therapists so every session is tailored to the child, and helped create the Case Manager role that supports our BCBAs.",
      },
      {
        name: "Donyell Blount",
        role: "Clinical Scheduling Coordinator",
        photo: t("team-donyell.jpg"),
        alt: "Donyell Blount",
        bio: "Has worked at Path 2 Potential as an RBT, Case Manager, Supervisor and Hiring Director, and now keeps schedules running smoothly.",
      },
      {
        name: "Kenneth Andrew Blaz",
        role: "Accounts Receivable and Project Manager",
        photo: t("team-andy.jpg"),
        alt: "Kenneth Andrew Blaz",
        bio: "Andy brings finance and operations experience from J.P. Morgan Chase Bank and the Center for Autism and Related Disorders.",
      },
    ],
  },

  story: {
    eyebrow: "Our founders",
    title: "The organization we once envisioned for families",
    paragraphs: [
      "Jason Lantier has been a licensed behavior analyst since 2009, working with children and adults in schools, hospitals, private homes and residential treatment facilities. Before Path 2 Potential, he co-founded LUV MICHAEL, a food company created to give adults with an autism diagnosis a place to work. He sold his share to start Path 2 Potential in 2017.",
      "Angelina Acevedo spent more than seven years as Operations Manager at the Center for Autism and Related Disorders before co-founding Path 2 Potential. Today she leads the operations that let our clinicians deliver exceptional care.",
      "Angelina's work is guided by a clear conviction: every child deserves the opportunity to realize their fullest potential, and every family deserves the support to make that possible.",
    ],
    photo: {
      src: t("story-founders.jpg"),
      alt: "Co-founders Jason Lantier and Angelina Acevedo in Angels 4 Autism hoodies with a family at home",
      position: "center 40%",
    },
    signoff: { name: "Jason Lantier & Angelina Acevedo", role: "Co-Founders of Path 2 Potential" },
  },

  voice: {
    quote: "At Path 2 Potential we do not see disabilities; we see abilities that need to be nurtured.",
    name: "Path 2 Potential",
    role: "Our mission",
  },

  reviews: {
    title: "In our families' words",
    intro: "Families rate us 4.8 out of 5 across Google, Facebook and Yelp. A few of their words, copied from our testimonials page.",
    items: [
      {
        quote: "P2P has been our son’s ABA provider for nearly 3 years now and without a doubt they are the best behavioral therapy provider we have worked with. Their staffing is consistent without the consistent RBT turnover that we have experienced with previous providers which is important for establishing strong working relationships with clients. Our RBT and BCBA do a great job of establishing both short & long term goals for my son that are manageable and set us up for success. I highly recommend them",
        name: "M Dodge",
        detail: "Parent",
      },
      {
        quote: "Everyone at P2P cares deeply about you as a parent, your child and your family. They do everything possible to ensure that everyone gets the support they need. They make the most difficult situations better through their commitment to caring, communicating and service. Jason is a true professional and is a blessing to the Autism community.",
        name: "Patrick Cicalese",
      },
      {
        quote: "Path 2 Potential has changed my childs life in such a positive way",
        name: "Maria Rojas",
        detail: "Parent",
      },
    ],
  },

  where: {
    title: "In-home ABA in four states",
    body: "Our therapists come to you. In New York we serve all five boroughs of New York City, Westchester and Long Island, and we also serve families in New Jersey, Florida and Arizona, with remote teletherapy available too.",
    office: {
      label: "Our office",
      lines: ["The Shops at Atlas Park", "71-19 80th Street, Suite 8213", "Glendale, NY 11385"],
    },
    extra: "New York: the Bronx, Brooklyn, Manhattan, Queens and Staten Island, plus Westchester and Long Island. New Jersey: Westfield. Florida: Miami and Port St Lucie. Arizona: Scottsdale.",
  },

  order: ["proofs", "approach", "services", "team", "how", "story", "voice", "reviews", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis focuses on how children learn. When a behavior is followed by some sort of reward, it is more likely to be repeated. We use that principle to teach social, motor and verbal skills and reasoning, and to manage challenging behavior, with a plan tailored to your child's strengths.",
    },
    {
      q: "Which insurance plans do you accept?",
      a: "We are in network with Aetna, Anthem Blue Cross, Cigna, Emblem, Empire BCBS, GHI, Optum, Oxford and United HealthCare. We do not currently take Medicaid or any Medicaid managed care plan. If your plan is not listed, reach out and we will see how we can work together.",
    },
    {
      q: "Where does therapy take place?",
      a: "Our ABA therapy is in-home, and our therapists also support children at school and in the community. Remote teletherapy is available as well.",
    },
    {
      q: "How long does the insurance check take?",
      a: "We call your insurance to confirm eligibility, benefits and your responsibility under the plan. This usually takes 5 to 10 business days, and then you can enroll your child.",
    },
    {
      q: "What age is ABA therapy for?",
      a: "ABA is most effective when it begins between the ages of 3 and 5, although older children can still benefit greatly.",
    },
    {
      q: "Is the consultation free?",
      a: "Yes. Call 1-833-AUTISM2 or leave your details, and we will contact you for a free consultation.",
    },
    {
      q: "Do you offer BCBA supervision?",
      a: "Yes. We provide BCBA and BCaBA supervision online at a low cost, with a monthly payment plan, and we are ACE certified for continuing education.",
    },
  ],

  start: {
    title: "Get your family's care plan",
    body: "Tell us a little about your child, and our team will reach out to talk through services, insurance and next steps.",
    formTitle: "Request a free consultation",
    formIntro: "Leave your details and we will contact you.",
  },

  footer: [
    ["Services", ["ABA therapy", "Parent training", "Social skills groups", "BCBA supervision", "Continuing education"]],
    ["Locations", ["Bronx, NY", "Brooklyn, NY", "Manhattan, NY", "Queens, NY", "Staten Island, NY", "Westfield, NJ", "Miami, FL", "Port St Lucie, FL", "Scottsdale, AZ"]],
    ["About", ["P2P core values", "Meet the team", "Insurance plans", "Testimonials", "Careers", "Blog"]],
  ],
  copyrightName: "Path 2 Potential",
  insurance: {
    title: "Insurance plans we accept",
    intro: "We are in network with these plans. We do not currently take Medicaid or any Medicaid managed care plan. If your plan is not listed, reach out and we will see how we can work together.",
    items: [
      { name: "Aetna" },
      { name: "Anthem Blue Cross" },
      { name: "Cigna" },
      { name: "Emblem" },
      { name: "Empire BCBS" },
      { name: "GHI" },
      { name: "Optum" },
      { name: "Oxford" },
      { name: "United HealthCare" },
    ],
  },
  badges: [
    { name: "CBS", logo: t("badge-cbs.png"), detail: "Featured on" },
    { name: "25 ABC", logo: t("badge-abc-25.png"), detail: "Featured on" },
    { name: "ABC", logo: t("badge-abc.png"), detail: "Featured on" },
    { name: "Autism Advocate Parenting Magazine", logo: t("badge-autism-advocate.png"), detail: "Featured on" },
    { name: "Progressive Pediatric Therapy", logo: t("badge-progressive-pediatric-therapy.png"), detail: "Partnerships and endorsements" },
    { name: "Forward Function", logo: t("badge-forward-function.png"), detail: "Partnerships and endorsements" },
    { name: "Love Serving Autism", logo: t("badge-love-serving-autism.jpg"), detail: "Partnerships and endorsements" },
    { name: "Play4Autism", logo: t("badge-play4autism.png"), detail: "Partnerships and endorsements" },
    { name: "Path 4 ABA", logo: t("badge-path4aba.png"), detail: "Partnerships and endorsements" },
    { name: "BACB Authorized Continuing Education provider", logo: t("badge-bacb-ace.png"), detail: "Partnerships and endorsements" },
    { name: "Autism Speaks", logo: t("badge-autism-speaks.png"), detail: "Partnerships and endorsements" },
  ],
  socials: [
    { network: "facebook", href: "https://www.facebook.com/path2potential/" },
    { network: "instagram", href: "https://www.instagram.com/p2potential/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/path-2-potential/" },
    { network: "tiktok", href: "https://www.tiktok.com/@path2potential?lang=en" },
    { network: "youtube", href: "https://www.youtube.com/channel/UC_26tjtdKDVsd0ca1B6F59A" },
  ],
  previewNote: "The logo, the team headshots and the event photos are from your own website. The approach, ABA at home, parent training, social skills and supervision photos are placeholders from Unsplash. The press and partner logos are the ones on your site.",
};
