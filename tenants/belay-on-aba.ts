import type { Tenant } from "./types";

// Facts read from belayonautismservices.com on Dec 12 2026: home, /about, /about/<six staff pages>,
// /aba-services, /locations, /locations/prosper-texas-aba-therapy, /locations/frisco-texas-aba-therapy,
// /faq, /insurance, /contact, /open-enrollment, /open-enrollment/full-day-services, /what-is-aba-therapy.
// No street address is published (in-home only, clinics "coming soon"), so contact has phone and email only.
// Hours (Mon to Fri 8:00am to 6:00pm) are from the Prosper and Frisco location pages.
// No reviews or testimonials anywhere on the site, so reviews are left out. No gallery: no photos of
// their own sessions, rooms or events exist on the site.
// Photos: the six team headshots are their own (About page). The five women's headshots are cropped to
// head and hair (modesty rule); Derek's is used whole. Every other image on their site is licensed stock;
// the service, approach, area and hero inset photos below are those same stock images from their own
// pages. The hero climbing photo is an Unsplash placeholder: GGlz-QSvL38 (photo-1509398484917-2a5b6439feef),
// chosen for the "Belay On" name story. Skipped: young-boy-playing-with-blocks.jpg (already used by
// admire-aba), the holiday dinner blog image (table set with glasses), and the woman-with-phone blog image.
// Logo: their own Belay-On-Logo-1.png (transparent), trimmed. Colours: #5ebb4f green from the logo, the deep
// brand tone darkened from the logo's charcoal "Autism Services" text.

const t = (p: string) => `/t/belay-on-aba/${p}`;

export const belayOnAba: Tenant = {
  slug: "belay-on-aba",
  name: "Belay On Autism Services",
  source: "https://belayonautismservices.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 546, height: 249, alt: "Belay On Autism Services" },
  motif: "plain",
  font: "nunito",
  theme: {
    brand: "#24352a",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe3d0",
    brandDeep: "#2d7a2f",
    soft: "#eaf5e8",
    accent: "#5ebb4f",
    accentHover: "#4fa841",
    onAccent: "#10261a",
    accentSoft: "#e3f3df",
    ink: "#18221b",
    ink2: "#4a564c",
    line: "#d9e4d8",
    deep: "#18241c",
    onDeepMuted: "#b8c9ba",
  },

  contact: {
    phone: "469-423-5658",
    phoneHref: "tel:+14694235658",
    email: "info@belayonautismservices.com",
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Service areas" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // Home page: "Collaborative ABA Therapy ... for children diagnosed with autism in North Texas", plus the
    // name story ("ready to support the climber in case of a slip or fall")
    lead: "Support for",
    highlight: "every climb",
    sub: "Collaborative in-home ABA therapy for North Texas children diagnosed with autism. Like a climbing partner calling “belay on”, we are ready to support your child at every step.",
    background: {
      src: t("hero-climbing.jpg"),
      alt: "A boy in a helmet and harness smiling on an indoor climbing wall while a man below holds the rope (placeholder photo)",
      position: "86% 32%",
    },
    photos: [
      { src: t("hero-inset-boys.jpg"), alt: "Two young boys shaping modeling clay at a table", position: "55% 40%" },
      { src: t("hero-inset-paint.jpg"), alt: "A toddler playing with a paint cup on a playroom floor", position: "50% 45%" },
    ],
    finderTitle: "We come to you",
  },

  areas: [
    { name: "Prosper" },
    { name: "Allen" },
    { name: "Aubrey" },
    { name: "Carrollton" },
    { name: "Celina" },
    { name: "Fairview" },
    { name: "Frisco" },
    { name: "Lewisville" },
    { name: "Little Elm" },
    { name: "McKinney" },
    { name: "Plano" },
  ],
  settings: [
    { icon: "home", label: "In your home" },
    { icon: "clock", label: "Weekdays, 8am to 6pm" },
  ],

  proofs: [
    { icon: "home", label: "In-home ABA across North Texas" },
    { icon: "shield", label: "In network with all major North Texas insurers" },
    { icon: "award", label: "Plans designed by BCBAs" },
    { icon: "heart", label: "Free insurance benefits check" },
  ],

  approach: {
    // Home page, "Our Unique Style of ABA Therapy is:"; Prosper page, "Why Choose Belay On?"
    title: "Why families choose Belay On",
    body: "ABA is widely considered the gold standard in treatment for children diagnosed with autism. We follow best practices and gold-standard ABA techniques to create lasting results, and we shape the therapy around each child.",
    photo: {
      src: t("approach-painting.jpg"),
      alt: "Children's hands painting small stones at a wooden table covered in markers and watercolors",
    },
    points: [
      ["Supportive and engaging", "Our style of ABA therapy for kids diagnosed with autism is collaborative and supportive, so your child feels backed up while learning something new."],
      ["Flexible and customizable", "Each child is different. Therapy is customized on a per-patient basis, with a plan designed around your child's own challenges and goals."],
      ["Based on best practices", "Research on ABA therapy shows it is highly effective in helping children reach goal behaviors, and that is the standard we work to."],
      ["Family in the room", "Family members can take part in in-home sessions, and our BCBAs set goals with parents and caregivers around your family's priorities."],
    ],
  },

  services: {
    layout: "grid",
    // Services page: "Our Unique Blend of ABA Therapy"; open enrollment pages for the daytime card
    title: "Our unique blend of ABA therapy",
    intro: "Every child is unique and will face their own challenges. Together we set goals on a foundation of learning and behavior change, so your child can become more independent and empowered.",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA therapy",
        body: "Your child's home may be the most comfortable place to start. Our BCBAs and RBTs come directly to you, introducing new behaviors and reinforcing the positive ones that already exist, and family members can join in.",
        photo: t("svc-in-home.jpg"),
        alt: "A toddler turning the pages of a picture book on a living room ottoman",
      },
      {
        id: "daytime",
        short: "Daytime sessions",
        title: "Full-day and morning sessions",
        body: "Winter 2026 enrollment is open for daytime in-home therapy, with limited availability remaining for full-day and morning services. After-school services currently have a waitlist.",
        photo: t("svc-daytime.jpg"),
        alt: "Two young girls building with wooden blocks at a small play table",
      },
      {
        id: "goals",
        short: "Goals with your family",
        title: "Goals set with you",
        body: "Our Board Certified Behavior Analysts work closely with parents and caregivers to set specific, measurable goals based on your child's needs and your family's priorities, then review them as progress is made.",
        photo: t("svc-caregivers.jpg"),
        alt: "A parent and a toddler drawing with sidewalk chalk together on a driveway",
      },
      {
        id: "insurance",
        short: "Insurance benefits check",
        title: "A free insurance benefits check",
        body: "Every plan is different, so we review your coverage and give you a clear breakdown of what your plan covers and any out-of-pocket costs. We also help with the insurance process, including submitting claims.",
        photo: t("svc-insurance.jpg"),
        alt: "A parent and child sitting together with a tablet learning game",
      },
    ],
  },

  steps: {
    title: "How getting started works",
    intro: "If your child has an autism diagnosis and you think Belay On may be a good fit, here is what happens next.",
    items: [
      { title: "Reach out", body: "Call 469-423-5658 or send a request, and one of our local team members will reach out to you directly. You can also book an intro call online." },
      { title: "Check your benefits", body: "We review your insurance and give you a clear overview of what your plan covers and any out-of-pocket expenses, at no cost." },
      { title: "Get to know your child", body: "First sessions focus on building rapport and on assessments that show your child's unique strengths and challenges." },
      { title: "Set goals together", body: "Our BCBAs set specific, measurable goals with you and build the treatment plan, then review and adjust it as your child progresses." },
    ],
  },

  where: {
    title: "In-home ABA across North Texas",
    body: "We provide in-home ABA therapy to children diagnosed with autism throughout North Texas, partnering with caregivers to reach lasting results. We are also working toward our first ABA clinics, a dedicated space for more organized and intensive sessions.",
    extra: "Not sure if your town is covered? Call 469-423-5658 and we will let you know.",
    photo: {
      src: t("where-north-texas.jpg"),
      alt: "Two children painting colorful shapes on a large sheet of paper on the wall",
    },
  },

  // About page, "About Belay On Autism Services"; FAQ, "Why is it called Belay On?"
  story: {
    eyebrow: "Our story",
    title: "Why we are called Belay On",
    paragraphs: [
      "In rock climbing, “Belay On” is the voice command a climbing partner gives to say they are ready to support the climber in case of a slip or fall.",
      "As a parent, your dream is to help your child be as independent and happy as possible. You are looking for a supportive partner to help your child reach meaningful and lasting results. Our promise to you is to be that supportive partner.",
      "ABA is the bedrock of Belay On. We follow best practices and gold-standard techniques, and our primary focus is to deliver therapy in the way that best serves each individual child. Today that means therapy in your home, with community treatment centers and in-school therapy on the way.",
    ],
    photo: { src: t("team-derek-barrows.jpg"), alt: "Derek Barrows, founder and CEO of Belay On Autism Services", caption: "Derek Barrows, founder" },
    signoff: { name: "Derek Barrows", role: "Founder and CEO. A husband and father with a background in pediatric healthcare, ABA therapy and therapy operations." },
  },

  // Jenna Martin's staff page, "What's your personal motto?"
  voice: { quote: "Celebrate your tiny victories.", name: "Jenna Martin", role: "BCBA at Belay On" },

  // Derek's headshot already leads the story above, so the grid is the five BCBAs (one photo once per
  // page). Bios are trimmed to the same length from each person's own staff page.
  team: {
    title: "Meet the Belay On team",
    intro: "The Board Certified Behavior Analysts who design and guide each child's plan, led by our Regional Clinical Director. Two of them started at Belay On as behavior technicians.",
    style: "round",
    people: [
      {
        name: "Lissa Bonnstetter",
        role: "Regional Clinical Director, MS, BCBA, LBA",
        photo: t("team-lissa-bonnstetter.jpg"),
        bio: "More than 10 years of ABA with children, teens and adults. She builds consistent care teams for each client, and was a competitive gymnast for 18 years.",
      },
      {
        name: "Alisha Arattuculam",
        role: "BCBA, MS, LBA",
        photo: t("team-alisha-arattuculam.jpg"),
        bio: "Over four years in ABA, advancing at Belay On from Registered Behavior Technician to Lead Therapist to BCBA. Master's in ABA from Monash University.",
      },
      {
        name: "Anna Arn",
        role: "BCBA, MS",
        photo: t("team-anna-arn.jpg"),
        bio: "Introduced to ABA in high school, with a background in Special Education before her Master's in ABA. Her mother was a special education teacher.",
      },
      {
        name: "Jenna Martin",
        role: "BCBA, LBA",
        photo: t("team-jenna-martin.jpg"),
        bio: "Began in ABA in 2020 as an RBT and grew at Belay On from lead RBT to BCBA. Passionate about social skills, life skills and each child's autonomy.",
      },
      {
        name: "Holland Thompson",
        role: "BCBA, M.Ed., LBA",
        photo: t("team-holland-thompson.jpg"),
        bio: "Over a decade in ABA, which began in an inclusive preschool where she saw the impact of early intervention. Experienced in clinic and home settings.",
      },
    ],
  },

  // Home page: "Belay On is currently in network with all major insurance providers in North Texas, including
  // ...", with these eight logos (harvested from /wp-content/uploads/2024/08/, white knocked out), and the
  // complimentary benefits check (home, /insurance). Claims help: /faq.
  insurance: {
    title: "In network with all major North Texas insurers",
    intro: "We offer a complimentary insurance benefits check, with a clear breakdown of what your plan covers and any out-of-pocket expenses you may incur. We also help with the insurance process, including submitting claims.",
    items: [
      { name: "Blue Cross Blue Shield", logo: t("ins-bcbs.png") },
      { name: "Cigna", logo: t("ins-cigna.png") },
      { name: "UnitedHealthcare", logo: t("ins-uhc.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Magellan Health", logo: t("ins-magellan.png") },
      { name: "Tricare", logo: t("ins-tricare.png") },
      { name: "Superior HealthPlan", logo: t("ins-superior.png") },
      { name: "Texas Medicaid & Healthcare Partnership", logo: t("ins-tmhp.png") },
    ],
    note: "Most private health insurers cover ABA therapy. Every plan is different, so ask us for your free benefits check before you start.",
  },

  // Footer social icons on every page of belayonautismservices.com
  socials: [
    { network: "linkedin", href: "https://www.linkedin.com/company/belay-on-autism-services/" },
    { network: "instagram", href: "https://www.instagram.com/belayonautism/" },
    { network: "facebook", href: "https://www.facebook.com/profile.php?id=100089180837758" },
  ],

  order: ["proofs", "services", "where", "approach", "story", "voice", "team", "how", "start", "faq"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis (ABA) is a form of therapy for children diagnosed with autism. Focused on learning and behavior, it is widely considered the gold standard in treatment, and leads to substantial progress and long-term results in quality of life for children and their caregivers.",
    },
    {
      q: "Where does Belay On offer therapy?",
      a: "We offer in-home therapy in Allen, Aubrey, Carrollton, Celina, Fairview, Frisco, Lewisville, Little Elm, McKinney, Plano and Prosper. Therapy centers are coming soon to North Texas.",
    },
    {
      q: "Is ABA therapy one size fits all?",
      a: "No. Each child is different. Our collaborative style of ABA therapy allows for customization on a per-patient basis.",
    },
    {
      q: "Does Belay On accept insurance?",
      a: "Yes. Most private health insurers cover ABA therapy, and we are in network with all major insurance providers in North Texas, including Blue Cross Blue Shield, Cigna, United Healthcare, Aetna, Magellan Health, Tricare, Superior Healthplan and Texas Medicaid & Healthcare Partnership. We help with the insurance process, including submitting claims, and offer a free benefits check.",
    },
    {
      q: "What can I expect during the first few sessions?",
      a: "Initial sessions focus on building rapport with your child and on assessments to understand their unique strengths and challenges. This shapes the tailored treatment plan that guides future sessions.",
    },
    {
      q: "How are therapy goals determined for each child?",
      a: "Our BCBAs work closely with parents and caregivers to set specific, measurable goals based on your child's needs and your family's priorities. Goals are regularly reviewed and adjusted as progress is made.",
    },
    {
      q: "How long does ABA therapy take to show results?",
      a: "ABA is a long-term, gradual approach, and results vary with each child's goals and starting point. Many families start to see improvements within the first few months, though sustained progress often requires ongoing sessions.",
    },
    {
      q: "Why is it called Belay On?",
      a: "In rock climbing, “Belay On” is the voice command given by a climbing partner to say they are ready to support the climber in case of a slip or fall. Our promise to you is to be that supportive partner.",
    },
  ],

  start: {
    title: "Let's talk about your child",
    body: "Tell us what you would like to discuss and one of our local team members will reach out to you directly. Prefer to talk now? Call 469-423-5658.",
    formTitle: "Request to be contacted",
    formIntro: "Leave your details and a member of our team will contact you to answer your questions and talk through how we can help.",
  },

  footer: [
    ["Services", ["In-home ABA", "Daytime sessions", "Goals with your family", "Insurance benefits check"]],
    ["Families", ["How it works", "Service areas", "FAQ", "Contact us"]],
    ["About", ["Our story", "Our team", "Careers", "Blog"]],
  ],
  copyrightName: "Belay On Autism Services, LLC",
  previewNote: "The team photos, logo and words are your own, and the insurer logos are the ones on your current homepage. The climbing photo at the top is an Unsplash placeholder, and the other activity photos are the licensed stock images already on your current site, until we use photos of your own sessions.",
};
