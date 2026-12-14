import type { Service, Tenant } from "./types";

// Facts read from www.abahelps.com (a Google Sites build; the bare domain does not load) on Dec 12 2026:
// home, /about-us, /services, /locations, /funding, /contact-us, /intake-form, /resources and /careers.
// Story and team: /about-us (Dina Gray, Chief Executive Officer and founder; Kerri Brown, Chief Clinical
// Officer and co-founder; Julianna Calvello, Senior Operations Manager; Kate Gilligan, Professional
// Development Director). Insurance: /funding (MassHealth in-network; Tufts, Beacon, Optum, Blue Cross Blue
// Shield, Cigna listed as accepted funders). Areas: /locations lists Massachusetts regions and New Hampshire
// cities as served, then a "Coming Soon" block for other states. Only MA and NH are named as served here.
// Ages are left out: the homepage says 1 to 22+, /services says "beginning at age 2".
// Photos: the outdoor photo on their homepage (Dina, her daughter Emilia and Kerri Brown, identified by
// matching faces to the /about-us headshots) and the four /about-us headshots are their own. The homepage
// banner, the /services photos and the /resources images are stock and are not used. The outdoor photo runs
// whole in the hero (Dec 14, at the owner's request: the earlier crop to Dina and Emilia cut Kerri off), and Kerri's headshot is padded onto its own black background
// to make the 3:2 approach photo. No reviews are published on their site, so there is no reviews section.
//
// v2 (Dec 14), moved onto the healyra skin. The full three-person photo runs in the split hero so it is
// shown whole. The services grid uses five free Unsplash stock photos, each labelled as stock in its alt
// text and in previewNote (Unsplash photo IDs: stock-numbers 1771765767087-ce71e4a7916a, stock-table-dad
// 1714646793453-e17fece09c2c, stock-reading 1583468982228-19f19164aee2, stock-reading-2
// 1583468991267-3f068b607ae1, stock-blocks 1501686637-b7aa9c48a882). No photo is used twice on the page:
// Dina's headshot sits with her story, so the team grid shows the other three leaders, and the approach
// grid ends in a call-to-action card instead of repeating Kerri's headshot.
// Insurers: /funding (in-network with MassHealth; accepted funders Masshealth, Tufts, Beacon, Optum, Blue
// Cross Blue Shield, Cigna). Logos cropped from the /funding logo collages (ins-*.png); MassHealth has no
// logo there, so it is set as a wordmark. Badges: the BACB ACE, HIPAA Verified and CASP member logos in
// the home page footer (badge-*). Socials: Facebook and LinkedIn, linked from the home page footer.

const t = (p: string) => `/t/aba-helps/${p}`;
const hero = t("hero-family.jpg");
// Services carry an object-position for the skin; built here so the extra field type-checks
const svc = (s: Service & { position?: string }) => s;

export const abaHelps: Tenant = {
  slug: "aba-helps",
  name: "ABA Helps",
  source: "https://www.abahelps.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 256, height: 256, alt: "ABA Helps", wordmark: "ABA Helps Hand in hand" },
  motif: "plain",
  font: "nunito",
  theme: {
    brand: "#1f4f7e",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe2f3",
    brandDeep: "#1f5c93",
    soft: "#eef7fd",
    accent: "#f5a03a",
    accentHover: "#ec9024",
    onAccent: "#1d1a16",
    accentSoft: "#fdefdc",
    ink: "#16222e",
    ink2: "#4a5866",
    line: "#dde7ef",
    deep: "#153b60",
    onDeepMuted: "#bcd2e6",
  },

  contact: {
    phone: "(781) 366-4210",
    phoneHref: "tel:+17813664210",
    email: "info@abahelps.com",
  },
  primaryAction: "Start your intake",

  nav: [
    { href: "#story", label: "Our story" },
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Locations" },
  ],

  hero: {
    layout: "split",
    // Their own tagline: "Here to help you hand in hand"
    lead: "Here to help,",
    highlight: "hand in hand",
    sub: "In-home and community ABA therapy for families in Massachusetts and New Hampshire, founded by a mom who has walked the autism journey with her own daughter.",
    background: {
      src: hero,
      alt: "Founder Dina Gray, her daughter Emilia and co-founder Kerri Brown outdoors in autumn",
      position: "50% 40%",
      aspect: "1989 / 1355",
    },
    finderTitle: "Find your area",
  },

  areas: [
    { name: "Greater Boston" },
    { name: "Cambridge" },
    { name: "North Shore" },
    { name: "South Shore" },
    { name: "Metro West" },
    { name: "Worcester" },
    { name: "Cape Cod" },
    { name: "Lowell, Lawrence, Haverhill" },
    { name: "New Hampshire" },
  ],
  settings: [
    { icon: "home", label: "In your home" },
    { icon: "trees", label: "Out in the community" },
    { icon: "users", label: "Social skills groups" },
  ],

  proofs: [
    { icon: "shield", label: "In-network with MassHealth" },
    { icon: "heart", label: "Founded by a special-needs mom" },
    { icon: "award", label: "Every plan overseen by a BCBA" },
    { icon: "users", label: "Caregivers on the therapy team" },
  ],

  // Homepage "Our Mission", "Collaboration" and "Community Outings"; /services "Family Support Services"
  approach: {
    title: "Collaboration, cooperation and coordination",
    body: "We bring everyone around your child together, at home and out in the community, to teach the skills that make each day more independent.",
    // No photo: every one of their own photos already appears elsewhere on the page, so the skin shows a call-to-action card here
    photo: { src: "", alt: "" },
    points: [
      ["Your child's whole team", "We work alongside speech language pathologists, occupational therapists, nutritionists, neurologists, pediatricians, special education teachers and more."],
      ["Improvement through involvement", "Caregivers know their children best. Regular caregiver training keeps you up to date on progress and helps new skills carry over."],
      ["Rooted in science", "ABA is an evidence-based approach grounded in learning theory, and a Board-Certified Behavior Analyst oversees every treatment plan."],
      ["Life beyond the doorway", "We teach in natural settings, so the skills your child learns at home carry into the community."],
    ],
  },

  // /about-us, Dina Gray's section, paraphrased closely
  story: {
    eyebrow: "Why ABA Helps exists",
    title: "A family helping families",
    paragraphs: [
      "Dina Gray left her executive corporate career to care for her family, and especially for her daughter Emilia, who was diagnosed with autism at 18 months.",
      "Raising a child with special needs, she longed for the resources that would help her bridge the gap between home, school and community for Emilia.",
      "So she founded ABA Helps with one mission: to support families, hand in hand, as they navigate their own autism journeys. As a family striving to help families, we hope to bring guidance, hope and meaningful change to your loved one's life.",
    ],
    photo: {
      src: t("team-dina-gray.jpg"),
      alt: "Dina Gray, founder and Chief Executive Officer of ABA Helps",
      position: "50% 22%",
      caption: "Dina Gray, founder and CEO",
    },
    signoff: { name: "Dina Gray", role: "Founder and Chief Executive Officer" },
  },

  // /services. Photos are labelled Unsplash stock, one per card
  services: {
    title: "How we can help",
    intro: "Family-centered ABA at home, in the community and alongside your child's school and medical teams.",
    items: [
      svc({
        id: "home",
        short: "Home-based therapy",
        title: "Home-based therapy",
        body: "Individualized ABA in your home, overseen by a BCBA and a team of therapists, building language, play, adaptive, executive function, cognitive and social skills and easing challenging behaviors.",
        photo: t("stock-blocks.jpg"),
        alt: "Stock photo (Unsplash): a young boy stacking letter blocks at a table at home",
        position: "50% 35%",
      }),
      svc({
        id: "family",
        short: "Family support",
        title: "Family support services",
        body: "Regular caregiver training, help with challenging behaviors, training for siblings and sitters, BCBA assistance at medical appointments, and resources for advocacy, financial aid and respite care.",
        photo: t("stock-table-dad.jpg"),
        alt: "Stock photo (Unsplash): a man and a young boy making a paper craft together at a table",
        position: "30% 40%",
      }),
      svc({
        id: "outings",
        short: "Community outings",
        title: "Community outings",
        body: "Your child's behavioral therapist joins your family at the restaurant, the grocery store or the playground, teaching the skills each place calls for. Our therapists are trained to be discreet.",
        photo: t("stock-reading-2.jpg"),
        alt: "Stock photo (Unsplash): a woman reading a book with a young boy at a public library",
        position: "60% 35%",
      }),
      svc({
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Small groups led by an experienced BCBA and behavioral therapist, where similarly aged peers practice social skills and make lasting friendships. All ages are welcome.",
        photo: t("stock-numbers.jpg"),
        alt: "Stock photo (Unsplash): a teacher in a headscarf counting on her fingers with a boy in a busy classroom",
        position: "46% 35%",
      }),
      svc({
        id: "school-medical",
        short: "School and medical consults",
        title: "School and medical consultations",
        body: "Our BCBAs can attend IEP meetings and align goals with your child's school team, and work with your child's medical team on things like medication changes, pill-swallowing or food selectivity.",
        photo: t("stock-reading.jpg"),
        alt: "Stock photo (Unsplash): a teacher and a boy in a checked shirt reading together in a library",
        position: "58% 30%",
      }),
    ],
  },

  team: {
    title: "Meet our team",
    intro: "Alongside our founder Dina Gray: a co-founder and BCBA with more than 15 years in the field, the person who keeps every family's care running smoothly, and the BCBA who trains our clinicians.",
    style: "portrait",
    people: [
      {
        name: "Kerri Brown, BCBA",
        role: "Chief Clinical Officer",
        photo: t("team-kerri-brown.jpg"),
        alt: "Kerri Brown, BCBA, Chief Clinical Officer",
        bio: "Co-founder and Board-Certified Behavior Analyst with more than 15 years of experience, most of it at the New England Center for Children, in homes, schools and residential settings.",
      },
      {
        name: "Julianna Calvello",
        role: "Senior Operations Manager",
        photo: t("team-julianna-calvello.jpg"),
        alt: "Julianna Calvello, Senior Operations Manager",
        bio: "Handles the logistics so our clinicians can give their full focus to their clients. Off the clock she coaches Learn-to-Skate and skates for Team USA in synchronized skating.",
      },
      {
        name: "Kate Gilligan, M.S., BCBA, LABA",
        role: "Professional Development Director",
        photo: t("team-kate-gilligan.jpg"),
        alt: "Kate Gilligan, Professional Development Director",
        bio: "Leads monthly training for our BCBAs and behavioral therapists. A BCBA since 2006, with experience in home-based services, private schools and public schools.",
      },
    ],
  },

  // Homepage closing line of "Our Mission"
  voice: {
    quote: "From daily challenges to your child's future, we are here to help you hand-in-hand.",
    name: "ABA Helps",
    role: "Our mission",
  },

  steps: {
    title: "Getting started",
    intro: "From the first form to the first session, we walk with you hand in hand.",
    items: [
      { title: "Complete the intake packet", body: "Fill out our intake form so we can learn about your child and your family." },
      { title: "We get in touch", body: "We will be in touch shortly to talk through next steps and your funding options." },
      { title: "Assessment", body: "A BCBA assesses your child's skills and the behaviors that get in the way of daily life." },
      { title: "Therapy begins", body: "Your child's individualized plan starts at home and in the community, with regular caregiver training along the way." },
    ],
  },

  where: {
    title: "Serving Massachusetts and New Hampshire",
    body: "In Massachusetts we serve Cambridge, Greater Boston, the North Shore, Lowell, Lawrence and Haverhill, the South Shore, Worcester, Cape Cod and Metro West. In New Hampshire we serve Manchester, Nashua, Concord, Derry, Dover, Rochester, Salem, Merrimack and Londonderry.",
    extra: "We are growing, with more states coming soon. Contact us about additional locations.",
  },

  order: ["proofs", "approach", "story", "services", "team", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "Which insurance do you accept?",
      a: "We are in-network with MassHealth, and we also accept Tufts, Beacon, Optum, Blue Cross Blue Shield and Cigna. We can accommodate several funding options, so contact us to talk through yours.",
    },
    {
      q: "Where do sessions take place?",
      a: "In your home and out in the community, at places like restaurants, grocery stores and playgrounds. Our social skills groups meet in various locations.",
    },
    {
      q: "How do I sign my child up for a social group?",
      a: "RSVPs are required so we can arrange socially appropriate peer groups. Contact our Chief Clinical Officer, Kerri Brown, at KBrown@abahelps.com.",
    },
    {
      q: "Can you work with my child's school?",
      a: "Yes. Our BCBA can attend IEP meetings, give input on your child's school goals and collaborate with the school team so skills are reinforced in both places.",
    },
    {
      q: "Can you work with my child's doctors?",
      a: "Yes. Our BCBAs can collaborate with your child's medical team, for example on behavior changes after medication adjustments, or on skills like pill-swallowing and food selectivity.",
    },
    {
      q: "Who oversees my child's therapy?",
      a: "A Board-Certified Behavior Analyst oversees every individualized treatment plan and works with a team of therapists to carry it out.",
    },
    {
      q: "Who do you serve?",
      a: "Every family. We do not deny services based on age, gender, race, culture, ethnicity, national origin, religion, sexual orientation, language, disability or social economic status.",
    },
  ],

  start: {
    title: "Here to help you, hand in hand",
    body: "Complete the intake packet and we will be in touch shortly to help you get started. You can also call or email us.",
    formTitle: "Start your intake",
    formIntro: "Tell us a little about your child and the best way to reach you.",
  },

  footer: [
    ["Services", ["Home-based therapy", "Family support", "Community outings", "Social skills groups", "School and medical consults"]],
    ["Locations", ["Greater Boston", "North Shore", "South Shore", "Worcester", "New Hampshire"]],
    ["Company", ["Our story", "Our team", "Careers", "FAQ", "Contact us"]],
  ],
  copyrightName: "ABA Helps LLC",
  previewNote:
    "The family photo and the four headshots are your own, from your homepage and About page. The five photos in the services section are free Unsplash stock placeholders, to be swapped for your own.",

  insurance: {
    title: "Insurance we accept",
    intro: "We are proud to be in-network with MassHealth, and we accept the funders below. We can accommodate several funding options, so contact us to talk through yours.",
    items: [
      { name: "MassHealth" },
      { name: "Tufts Health Plan", logo: t("ins-tufts.png") },
      { name: "Beacon Health Options", logo: t("ins-beacon.png") },
      { name: "Optum", logo: t("ins-optum.png") },
      { name: "Blue Cross Blue Shield", logo: t("ins-bcbs.png") },
      { name: "Cigna", logo: t("ins-cigna.png") },
    ],
  },
  socials: [
    { network: "facebook", href: "https://www.facebook.com/ABAHelps" },
    { network: "linkedin", href: "https://www.linkedin.com/company/abahelps/" },
  ],
  badges: [
    { name: "BACB Authorized Continuing Education provider", logo: t("badge-ace.jpg") },
    { name: "HIPAA Verified", logo: t("badge-hipaa.png"), detail: "Compliancy Group seal" },
    { name: "Council of Autism Service Providers", logo: t("badge-casp.jpg"), detail: "Member" },
  ],
};
