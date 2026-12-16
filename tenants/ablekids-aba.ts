import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from ablekidsaba.com (WordPress), the Tucson, Arizona practice's own site: home,
// /about-us, /services and /contact-us. Every fact and photo is logged with its page URL in
// aba-previews-src/ablekids-aba/NOTES.md.
// Their own photos: Wendy Broder's headshot (Wendy3.jpg on /about-us) and her photo with her dog (Wendy1, from
// their media library). The logo mark is their own favicon artwork with rounded corners; the full logo file is
// only 250x50, too small to stay sharp, so the name is set as a wordmark beside the mark.
// Every other photo on their site is stock, so the hero, approach and service photos are Unsplash placeholders:
// hero photo-1768061147139-3a0a8d1bb273 (Unsplash QyrxP0GqZ9E, Surya Teja), approach photo-1758612898788-38a249839c1d,
// in-home photo-1714646793036-ae03830d3a8d, early intervention photo-1646984194087-9277f36d384c,
// tele-ABA photo-1615961766467-198457a6c72f, family training photo-1758687126074-0a283a948730,
// social skills photo-1533222535026-754c501569dd, educational therapy photo-1758687126375-e2c1683219e9,
// advocacy photo-1795233644805-cce472b41a3f.
// The story is paraphrased closely from "about wendy Broder" on /about-us; the voice quote and the values are
// copied from the same page. The site publishes no reviews, team list, socials or badges, so those are left out.

const t = (p: string) => `/t/ablekids-aba/${p}`;

export const ablekidsAba: Tenant = {
  slug: "ablekids-aba",
  name: "AbleKids ABA",
  source: "https://ablekidsaba.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo-mark.png"), width: 240, height: 240, alt: "AbleKids ABA", wordmark: "AbleKids ABA Tucson, Arizona" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#13124a",
    onBrand: "#ffffff",
    onBrandMuted: "#d9d6f2",
    brandDeep: "#7a2786",
    soft: "#f6f1f8",
    accent: "#eac641",
    accentHover: "#f2d35f",
    onAccent: "#13124a",
    accentSoft: "#fbf1cc",
    ink: "#16153a",
    ink2: "#4f4c68",
    line: "#e4ddeb",
    deep: "#0d0c38",
    onDeepMuted: "#c6c2e2",
  },

  contact: {
    phone: "(520) 844-2200",
    phoneHref: "tel:+15208442200",
    email: "contact@ablekidsaba.com",
    fax: "(520) 652-1256",
  },
  primaryAction: "Apply",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#approach", label: "Our approach" },
    { href: "#story", label: "Our founder" },
    { href: "#how", label: "Next steps" },
    { href: "#where", label: "Areas" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Empowerment through",
    highlight: "education",
    sub: "Evidence-based ABA therapy in Tucson, Phoenix and across Arizona, rooted in inclusive education, collaboration and a deep belief in every child's potential.",
    background: {
      // Review Dec 16: the old reading photo put the boy's face behind the headline on a phone (the full hero lays
      // the copy over the lower two thirds). Here the boy walks away from the camera and his head sits in the top band, clear of the copy at every width.
      src: t("hero-school-bus.jpg"),
      alt: "A boy in a red school uniform with a backpack walking past a yellow school bus (placeholder photo)",
      position: "70% 8%",
      mobilePosition: "79% center",
    },
    finderTitle: "Where we provide ABA",
    photos: [
      { src: t("wendy-with-dog.jpg"), alt: "Wendy Broder, co-founder of AbleKids ABA, sitting on the grass with her dog", position: "50% 30%" },
    ],
  },

  areas: [
    { name: "Tucson" },
    { name: "Phoenix" },
    { name: "Oro Valley" },
    { name: "Marana" },
    { name: "Vail" },
    { name: "Sahuarita" },
    { name: "Casa Grande" },
    { name: "Chandler" },
    { name: "Gilbert" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
    { icon: "video", label: "Tele-ABA" },
  ],

  proofs: [
    { icon: "award", label: "Co-founded by Wendy L. Broder, M.S., M.Ed., BCBA, LBA" },
    { icon: "school", label: "More than 25 years in special education and behavior analysis" },
    { icon: "shield", label: "Most insurance accepted, plus Arizona's ESA funding" },
    { icon: "heart", label: "Accepting new family applications" },
  ],

  approach: {
    title: "ABA and education in one coordinated plan",
    body: "With deep roots in special education, AbleKids ABA brings ABA therapy and educational supports together. We believe every child can grow into a confident, independent adult, and our evidence-based, collaborative approach builds academic and behavioral skills that last a lifetime.",
    photo: {
      src: t("approach-homework.jpg"),
      alt: "A smiling boy in glasses doing schoolwork at a desk (placeholder photo)",
    },
    points: [
      ["Family-centered", "Autism affects the whole family, so our services include parents, siblings, school teams and the other people who support your child."],
      ["Special education background", "Wendy began her career in Tucson as an early childhood special educator, and that classroom experience shapes every plan."],
      ["Evidence-based practices", "Personalized programs grounded in compassion and clinical science, focused on practical learning and authentic connection."],
      ["Collaborative, inclusive support", "We work alongside teachers, IEP teams and speech, physical and occupational therapists, so support stays consistent everywhere."],
    ],
  },

  services: {
    title: "Therapy and education, working together",
    intro: "Whether it is ABA, educational therapy or educational advocacy, every service works toward the same goals, so your child's progress is consistent and meaningful.",
    layout: "grid",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA",
        body: "Personalized ABA therapy in the comfort of your home, empowering families and fostering real-world learning through collaboration and compassionate guidance.",
        photo: t("svc-in-home.jpg"),
        alt: "An adult and a young boy stacking a tower of colourful blocks at home (placeholder photo)",
      },
      {
        id: "early",
        short: "Early intervention",
        title: "Early intervention ABA",
        body: "Targeted early intervention builds critical communication, social and self-help skills, laying a strong foundation for lifelong learning and inclusion.",
        photo: t("svc-early.jpg"),
        alt: "A little boy at a table holding up a wooden block (placeholder photo)",
      },
      {
        id: "tele",
        short: "Tele-ABA",
        title: "Tele-ABA",
        body: "Flexible, evidence-based ABA services delivered virtually, connecting your family with professional support and collaborative guidance wherever you are.",
        photo: t("svc-tele.jpg"),
        alt: "A boy wearing headphones working on a tablet (placeholder photo)",
      },
      {
        id: "family",
        short: "Parent and family training",
        title: "Parent and family training",
        body: "Collaborative coaching equips families with ABA tools, building confidence, consistency and teamwork to support your child's progress across all settings.",
        photo: t("svc-family.jpg"),
        alt: "A father and his son playing a board game together on the floor (placeholder photo)",
      },
      {
        id: "social",
        short: "Group social skills",
        title: "Group social skills",
        body: "Structured peer groups encourage communication, friendships and cooperation, with therapists guiding the practice in a supportive setting.",
        photo: t("svc-social.jpg"),
        alt: "A group of laughing children holding hands as they play outdoors (placeholder photo)",
      },
      {
        id: "edu",
        short: "Educational therapy",
        title: "Educational therapy",
        body: "One-on-one educational therapy builds the reading, writing, math and learning skills behind school success.",
        photo: t("svc-edu.jpg"),
        alt: "A father and his son working through schoolwork together at a desk (placeholder photo)",
      },
      {
        id: "advocacy",
        short: "Educational advocacy",
        title: "Educational advocacy",
        body: "We help you understand the IEP and 504 process, prepare for school meetings and work with educators to secure the right supports, so you feel informed, confident and heard.",
        photo: t("svc-advocacy.jpg"),
        alt: "A man walking down a school hallway with two boys (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "What are the next steps?",
    intro: "Four steps from your first call to your child's first session. Our intake coordinator handles the paperwork with your insurance or ESA provider.",
    items: [
      { title: "Get in touch", body: "We fill you in on the ABA therapy process and answer your questions or concerns." },
      { title: "Get assessed", body: "Our BCBA evaluates your child's skill set and designs a customized care plan proposal." },
      { title: "Get approved", body: "Our intake coordinator submits the care plan for review and approval by your insurance or ESA provider." },
      { title: "Get services", body: "A friendly ABA therapist puts your child's care plan into practice under the BCBA's supervision." },
    ],
  },

  story: {
    eyebrow: "Our founder",
    title: "From the classroom to AbleKids ABA",
    paragraphs: [
      "Wendy Broder's career began in Tucson, Arizona, as an early childhood special educator. After 25 years of teaching and advocating for children, teachers and families, she founded an educational services business in 2018, focused on supporting people with disabilities in community-based settings.",
      "Wanting to bring behavior principles further into education, she went back to school and earned her third Master's degree, in Applied Behavior Analysis, from the Florida Institute of Technology. Today she is a BCBA, a Licensed Behavior Analyst in Arizona and a licensed educator in both Arizona and Nevada.",
      "Wendy leads a multidisciplinary team and works closely with speech and occupational therapists, educators and IEP teams, so every child gets consistent, collaborative support at home and at school.",
    ],
    photo: { src: t("wendy-broder.jpg"), alt: "Wendy L. Broder, co-founder and CEO of AbleKids ABA", position: "center 30%" },
    signoff: { name: "Wendy L. Broder, M.S., M.Ed., BCBA, LBA", role: "Co-founder, CEO and Chief Visionary Officer" },
  },

  voice: {
    quote: "Every child has a right to learn, grow, and belong. At AbleKids ABA, our goal is to unite the passion of families, the science of behavior, and the strength of multidisciplinary teams to create meaningful, lasting change.",
    name: "Wendy Broder",
    role: "Co-founder and CEO",
  },

  values: {
    title: "What we believe",
    items: [
      "Children thrive when families are empowered",
      "Lasting impact comes from collaboration",
      "ABA should be compassionate, individualized and inclusive",
      "Every child deserves to be fully included in their school, community and future",
    ],
  },

  where: {
    title: "ABA across Tucson, Phoenix and beyond",
    body: "We serve families in the greater Tucson and Phoenix areas. Therapy happens where your child lives and learns: at home, at school, in the community, or online with tele-ABA.",
    office: {
      // The card's own call button already shows (520) 844-2200, so the lines carry the other numbers
      label: "Call or text our team",
      lines: ["Toll free: (833) 765-4ABA", "Fax: (520) 652-1256"],
    },
  },

  faqs: [
    {
      q: "What is AbleKids ABA?",
      a: "AbleKids ABA provides Applied Behavior Analysis therapy for families across Arizona, including Tucson, Phoenix and the surrounding areas. Grounded in compassion and evidence-based clinical science, our personalized programs focus on practical learning, authentic connection and full community inclusion for children with autism and developmental delays.",
    },
    {
      q: "Who founded AbleKids ABA?",
      a: "AbleKids ABA was co-founded by Wendy L. Broder, M.S., M.Ed., BCBA, LBA, a licensed educator in Arizona and Nevada with more than 25 years of experience teaching and advocating for children with disabilities.",
    },
    {
      q: "What makes your approach different?",
      a: "Rather than working in isolation, we bring behavior principles into real-world settings and coordinate directly with behavior analysts, speech and occupational therapists, parents and school IEP teams.",
    },
    {
      q: "Which insurance do you accept?",
      a: "Most insurance plans, including Aetna, BCBS AZ, Cigna (Evernorth) and AHCCCS, as well as Arizona's ESA funding, and others. Call (520) 844-2200 for details.",
    },
    {
      q: "Can you help with my child's IEP?",
      a: "Yes. Our educational advocacy helps families understand the IEP and 504 process, prepare for school meetings and work with educators to secure supports that fit your child's needs.",
    },
    {
      q: "Where do you provide services?",
      a: "At home, at school and in the community across Tucson, Phoenix, Oro Valley, Marana, Vail, Sahuarita, Casa Grande, Chandler, Gilbert and the greater Tucson and Phoenix areas. Tele-ABA is available too.",
    },
    {
      q: "Are you taking new families?",
      a: "Yes, we are accepting new family applications. Call or text (520) 844-2200, call toll free on (833) 765-4ABA, or send us a note below.",
    },
  ],

  start: {
    title: "Let's build something that lasts",
    body: "Take the first step toward compassionate, collaborative support that helps your child thrive. We know parents have so many questions, and we are here to answer them.",
    formTitle: "Let's find the right support for your child",
    formIntro: "Free and no obligation. Leave your details and we will be in touch.",
  },

  footer: [
    ["Services", ["In-home ABA", "Early intervention", "Tele-ABA", "Parent and family training", "Group social skills", "Educational therapy", "Educational advocacy"]],
    ["Areas we serve", ["Tucson", "Phoenix", "Oro Valley", "Marana", "Vail", "Sahuarita", "Casa Grande", "Chandler", "Gilbert"]],
    ["About", ["Our approach", "FAQ", "Contact us"]],
  ],
  copyrightName: "AbleKids ABA",

  insurance: {
    title: "Insurance and funding we accept",
    intro: "Most insurance plans are accepted, including these, and others. Call us for details.",
    items: [{ name: "Aetna" }, { name: "BCBS AZ" }, { name: "Cigna, Evernorth" }, { name: "AHCCCS" }, { name: "Arizona ESA funding" }],
  },

  previewNote: "The logo mark and both photos of Wendy are from your own website. The hero, approach and service photos are placeholders from Unsplash.",
};
