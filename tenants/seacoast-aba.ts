import type { Tenant } from "./types";

// Facts read from seacoastaba.com on Dec 12 2026: home, /about-us (founding story and the 30-person
// team list), /aba-therapy-services (program, clinic and home ABA, consultation and IEP packages),
// /services (school partnerships and inclusion supports), /partnership-and-program-enrichment,
// /aba-insurance (ten insurer logos, read from the images), /aba-therapy-locations (18 towns),
// /new-client and /getstarted (intake form), /contact and /aba-therapy-careers.
// Family quotes are copied exactly from their home page and trimmed at sentence ends (Amber M.'s
// starts at her second sentence because the first ends in an exclamation mark; Melissa K.'s middle
// is marked with an ellipsis). The mission line in `voice` is theirs.
// Photos are their own: the 2026 staff photo on the About page (cropped for the home card; the hero is the swing room, swapped Dec 13 so a mostly-staff group photo is not the hero),
// the three clinic photos their home page uses as CSS backgrounds (swing room, toy shelf, main
// playroom) and the About page headshots. Seven headshots are cropped to head and hair (modesty rule),
// and two (Samantha Goodstein, Skyler Rodriguez) show initials because their site swaps those two
// photos' file names and captions, so we cannot tell which face is whose. The school card is an
// Unsplash placeholder (kPkRpy6pIIg, photo-1761604478724-13fe879468cf). Logo: their
// seacoastABA_white-04.jpeg with the white made transparent. Navy #4d5fab is their main site colour;
// the pink is the logo's. Service, approach and step wording is condensed from their pages.
// Dec 14 rework: every photo is used once. Two more Unsplash placeholders: the home card
// (photo-1587323655395-b1c77a12c89a, an adult and a child colouring) and the approach photo
// (photo-1675259425125-f8c8bcf097c8, a woman and a boy at a classroom table). The staff photo moves
// to the story and the toy shelf photo sits behind the contact band. Insurer logos are the ten on
// /aba-insurance (2024/11/1.png to 10.png, trimmed). Socials: Facebook and Instagram from the footer.

const t = (p: string) => `/t/seacoast-aba/${p}`;
const m = (p: string) => `/t/seacoast-aba/team/${p}`;

export const seacoastAba: Tenant = {
  slug: "seacoast-aba",
  name: "Seacoast ABA Therapy & Consulting",
  source: "https://seacoastaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 1292, height: 230, alt: "Seacoast ABA Therapy & Consulting" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#4d5fab",
    onBrand: "#ffffff",
    onBrandMuted: "#dfe3f5",
    brandDeep: "#41519a",
    soft: "#eef0fa",
    accent: "#e93f95",
    accentHover: "#d92f85",
    onAccent: "#1a0d17",
    accentSoft: "#fde8f2",
    ink: "#1d2238",
    ink2: "#4a5068",
    line: "#dde1f0",
    deep: "#121735",
    onDeepMuted: "#c3c9e8",
  },

  contact: {
    phone: "(603) 359-0549",
    phoneHref: "tel:+16033590549",
    email: "info@seacoastaba.com",
    fax: "(855) 644-3507",
    address: ["1037 Calef Hwy", "Barrington, NH 03825"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "About us" },
    { href: "#team", label: "Our team" },
    { href: "#reviews", label: "Families" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Child-led ABA",
    highlight: "on the Seacoast",
    sub: "Play-based ABA therapy for children with special needs, at our Barrington clinic, at home, at school and out in the community.",
    background: {
      src: t("svc-clinic-swing.jpg"),
      alt: "The swing room at the Seacoast ABA clinic in Barrington, with a hanging saucer swing, a climbing ramp and soft floor mats",
      position: "center 60%",
      mobilePosition: "40% 60%",
    },
    finderTitle: "Where we work with families",
  },

  areas: [{ name: "Barrington" }, { name: "Dover" }, { name: "Durham" }, { name: "Portsmouth" }, { name: "Rochester" }],
  settings: [
    { icon: "pin", label: "At our Barrington clinic" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "heart", label: "Child-led and play-based" },
    { icon: "users", label: "One-to-one with every learner" },
    { icon: "sparkles", label: "Clinic day program for ages 2 to 6" },
    { icon: "home", label: "Serving Seacoast families since 2020" },
    { icon: "award", label: "Speech therapy on site with Garrison City Speech" },
  ],

  approach: {
    title: "Communication comes first",
    body: "Our program is primarily child-led, play-based and taught in the natural environment. Our primary focus is strong communication, honoring each child's requests whenever possible. When children have the right ways to get their wants and needs met, we find that challenging behaviors tend to diminish without placing emphasis on formal interventions to reduce them.",
    photo: {
      src: t("stock-classroom.jpg"),
      alt: "A woman and a young boy working side by side at a classroom table (placeholder photo)",
    },
    points: [
      ["Relaxed, happy and engaged", "Children learn best when they are relaxed, happy and engaged, so sessions follow your child's lead."],
      ["A plan for your child", "No two children have the same strengths or areas of deficit. Each behavior plan meets your child where they are and helps them blossom into their remarkably unique self."],
      ["One-to-one support", "Our behavior technicians work one-to-one with learners at our clinic, in their homes, at school and in the community."],
      ["Skills for everyday life", "Communication, social skills, toilet training, daily living, community safety and academic readiness."],
    ],
  },

  services: {
    title: "ABA therapy where your child needs it",
    intro: "A clinic day program in Barrington, home-based therapy across the greater Seacoast, and partnerships with local schools.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "clinic",
        short: "Clinic ABA",
        title: "Clinic day program for ages 2 to 6",
        body: "A partial or full-day program at our Barrington clinic. Alongside each child's own goals, the clinic lets us target social skills through contrived and naturally occurring opportunities, as well as small group instruction.",
        photo: t("story-clinic.jpg"),
        alt: "The main playroom at the Barrington clinic, with a climbing wall, a dotted rug, toy shelves and small green tables",
      },
      {
        id: "home",
        short: "Home ABA",
        title: "Home and community ABA",
        body: "Treatment goals designed where behaviors naturally occur, so new skills carry across home, community and school. If your child attends early intervention groups, outside therapies or summer programs, support can be provided on-site.",
        photo: t("stock-coloring.jpg"),
        alt: "An adult and a young boy colouring with markers at a small table (placeholder photo)",
      },
      {
        id: "schools",
        short: "Schools",
        title: "School partnerships and inclusion support",
        body: "We train and supervise school staff working with students with intensive needs, and provide full or part-time 1:1 inclusion staff so children with behavioral challenges can remain in the general education classroom.",
        photo: t("svc-schools-placeholder.jpg"),
        alt: "A teacher guiding young children as they draw at a classroom table (placeholder photo)",
      },
    ],
  },

  story: {
    eyebrow: "Our story",
    title: "From in-home care to our Barrington clinic",
    paragraphs: [
      "Seacoast ABA Therapy & Consulting was founded in 2020, at the onset of the pandemic. At first we provided in-home services only. While the world was shutting down, the need for support in the home only increased.",
      "Over the next two years our therapists were immersed in homes, schools and community activities across the greater Seacoast area, serving more than 40 families.",
      "In September 2023 we opened our first clinic in Barrington, NH, welcoming children ages 2 to 6 to our day program.",
      "We are proud to be a part of this community and honored to be a part of your children's stories.",
    ],
    photo: {
      src: t("hero-team.jpg"),
      alt: "The Seacoast ABA team gathered on a playground for their 2026 staff photo",
      caption: "Our team, 2026",
      position: "50% 50%",
    },
  },

  voice: {
    quote: "Our mission is to foster personal growth while promoting dignity, encouraging autonomy, and communicating respect.",
    name: "Seacoast ABA Therapy & Consulting",
    role: "Our mission",
  },

  steps: {
    title: "Getting started with Seacoast ABA",
    intro: "Tell us about your child and we will take it from there.",
    items: [
      { title: "Tell us about your child", body: "Fill out our new client form with your child's details, diagnosis and whether you are looking for clinic or in-home therapy." },
      { title: "We reply within 24 hours", body: "Questions and inquiries are answered within 24 hours, by email or by phone, whichever you prefer." },
      { title: "A plan made for your child", body: "We learn whether your child is eligible and how we can best serve your family, then build an individualized behavior plan." },
    ],
  },

  team: {
    title: "Meet the Seacoast ABA team",
    intro: "Behavior analysts, behavior technicians, graduate students and the office team who support families across the Seacoast.",
    style: "portrait",
    people: [
      {
        name: "Brittany Raiche, M.S., BCBA",
        role: "Founder",
        photo: m("brittany-raiche.jpg"),
        alt: "Brittany Raiche",
        bio: "Founded Seacoast ABA in 2020 and worked with families in their homes through the pandemic.",
      },
      { name: "Amber Malone, RBT", role: "Office Manager", photo: m("amber-malone.jpg"), alt: "Amber Malone" },
      { name: "Kristin Walsh, M. Ed., BCBA, LABA", role: "Board Certified Behavior Analyst", photo: m("kristen-walsh.jpg"), alt: "Kristin Walsh" },
      { name: "Emily Hendrickson, M.S., BCBA", role: "Board Certified Behavior Analyst", photo: m("emily-hendrickson.jpg"), alt: "Emily Hendrickson" },
      { name: "Emily Cameron, M.S., BCBA", role: "Board Certified Behavior Analyst", photo: m("emily-cameron.jpg"), alt: "Emily Cameron" },
      { name: "Miles Plannette, M. Ed., BCBA", role: "Advocate", photo: m("miles.jpg"), alt: "Miles Plannette" },
      { name: "Jules Cavarretta, RBT", role: "Graduate Student in Applied Behavior Analysis", photo: m("jules-cavarretta.jpg"), alt: "Jules Cavarretta" },
      { name: "Ryan Shaheen, RBT", role: "Graduate Student in Applied Behavior Analysis", photo: m("ryan-shaheen.jpg"), alt: "Ryan Shaheen" },
      { name: "Tatyana Long, RBT", role: "Graduate Student in Applied Behavior Analysis", photo: m("tatyana-long.jpg"), alt: "Tatyana Long" },
      { name: "Tiffany Davis, RBT", role: "Graduate Student in Applied Behavior Analysis", photo: m("tiffany-davis.jpg"), alt: "Tiffany Davis" },
      { name: "Emma Dubois, RBT", role: "Scheduling Coordinator", photo: m("emma-dubois.jpg"), alt: "Emma Dubois" },
      { name: "Kathryn Nolan", role: "Lead RBT", photo: m("kathryn-nolan.jpg"), alt: "Kathryn Nolan" },
      { name: "Eliza Noon", role: "Lead RBT", photo: m("eliza-noon.jpg"), alt: "Eliza Noon" },
      { name: "Chino Madahar, RBT", role: "Registered Behavior Technician", photo: m("chino-madahar.jpg"), alt: "Chino Madahar" },
      { name: "Samantha Moore, RBT", role: "Registered Behavior Technician", photo: m("samantha-moore.jpg"), alt: "Samantha Moore" },
      { name: "Ainsley Brayen, RBT", role: "Registered Behavior Technician", photo: m("ainsley-brayen.jpg"), alt: "Ainsley Brayen" },
      { name: "Luci Wogan, RBT", role: "Registered Behavior Technician", photo: m("luci-wogan.jpg"), alt: "Luci Wogan" },
      { name: "Emily Wright, RBT", role: "Registered Behavior Technician", photo: m("emily-wright.jpg"), alt: "Emily Wright" },
      { name: "Nichole Poirier, RBT", role: "Registered Behavior Technician", photo: m("nichole-poirier.jpg"), alt: "Nichole Poirier" },
      { name: "Megan Clough, RBT", role: "Registered Behavior Technician", photo: m("megan-clough.jpg"), alt: "Megan Clough" },
      { name: "Heather Jones, RBT", role: "Registered Behavior Technician", photo: m("heather-jones.jpg"), alt: "Heather Jones" },
      { name: "Leah George, RBT", role: "Registered Behavior Technician", photo: m("leah-george.jpg"), alt: "Leah George" },
      { name: "Michael Ainaire, RBT", role: "Registered Behavior Technician", photo: m("michael-ainaire.jpg"), alt: "Michael Ainaire" },
      { name: "Samantha Goodstein, RBT", role: "Registered Behavior Technician" },
      { name: "Gabriella Chouinard, RBT", role: "Registered Behavior Technician", photo: m("gabriella-chouinard.jpg"), alt: "Gabriella Chouinard" },
      { name: "Skyler Rodriguez, RBT", role: "Registered Behavior Technician" },
      { name: "Amber Keiran, BT", role: "Behavior Technician", photo: m("amber-keiran.jpg"), alt: "Amber Keiran" },
      { name: "Spencer Rhyne, BT", role: "Behavior Technician", photo: m("spencer-rhyne.jpg"), alt: "Spencer Rhyne" },
      { name: "Morgann Colby, BT", role: "Behavior Technician", photo: m("morgann-colby.jpg"), alt: "Morgann Colby" },
      { name: "Jaclyn Boyd", role: "Classroom Assistant", photo: m("jaclyn-boyd.jpg"), alt: "Jaclyn Boyd" },
    ],
  },

  where: {
    title: "Serving the greater Seacoast from Barrington",
    body: "Our clinic is on Calef Highway in Barrington. Our therapists also work in homes, schools and community activities across the greater Seacoast area.",
    office: { label: "Clinic", lines: ["1037 Calef Hwy", "Barrington, NH 03825"] },
    extra: "Towns we serve include Barrington, Dover, Durham, Epping, Exeter, Greenland, Madbury, New Castle, Newington, Newmarket, North Hampton, Nottingham, Portsmouth, Rochester, Rollinsford, Rye, Somersworth and Stratham. If your town is not listed, please contact us. We are constantly expanding the locations we serve.",
    photo: {
      src: t("approach-toys.jpg"),
      alt: "A toy shelf and a blue bean bag between therapy rooms at the Barrington clinic",
    },
  },

  reviews: {
    title: "In our families' words",
    intro: "Parents of former clients, in their own words. All testimonials were solicited for use on our website.",
    items: [
      {
        quote: "I had struggled to get help for my daughter for years with zero help or answers. Once I got my Daughter into ABA therapy I finally felt like someone understood what our daily struggles were like. Brittany was amazing from the beginning.",
        name: "Randi W.",
        detail: "Parent of former client",
      },
      {
        quote: "Our family welcomed Brittany into our home when our daughter was 5 years old. Brittany instantly connected with our daughter, establishing a relationship of respect and trust with her that put us all at ease. … Today, thanks in large part to ABA therapy with Brittany, our daughter is a happy, thriving 8 year old in mainstream 2nd grade and still dancing.",
        name: "Melissa K.",
        detail: "Parent of former client",
      },
      {
        quote: "Brittany's attention and knowledge has had so many positive impacts on our son, and ultimately our whole family.",
        name: "Amber M.",
        detail: "Parent of former client",
      },
    ],
  },

  order: ["proofs", "services", "approach", "story", "how", "voice", "team", "reviews", "where", "faq", "start"],

  faqs: [
    {
      q: "Who do you work with?",
      a: "Seacoast ABA is a pediatric behavioral health organization. We teach communication, social skills and activities of daily living to children with special needs. Our clinic day program welcomes children ages 2 to 6, and home-based therapy is available across the greater Seacoast.",
    },
    {
      q: "What will my child work on?",
      a: "Every plan is individualized, and families see progress in areas such as communication (expressive and receptive language), toilet training, social skills, independence in daily living skills, community safety skills and academic readiness.",
    },
    {
      q: "Which insurance plans do you accept?",
      a: "We accept HPI, Aetna, BlueCross BlueShield, Anthem, AmeriHealth Caritas New Hampshire, NH Healthy Families, Harvard Pilgrim Health Care, WellSense Health Plan, Tufts Health Plan and UnitedHealthcare.",
    },
    {
      q: "What if insurance is not an option for us?",
      a: "Our ABA Consulting Package is an out-of-pocket flat fee for 5 consults with a Board Certified Behavior Analyst: a caregiver meeting, an in-person observation at home or in the community, then three sessions planned with you, such as strategy meetings, a Behavior Support Plan and in-the-moment coaching. Follow-up consults are $175 an hour. It also suits families who need fewer hours than our weekly therapy minimum.",
    },
    {
      q: "Can you help with my child's IEP?",
      a: "Yes. Our Advocacy & IEP Support Package (3 hour minimum) can include a review of your child's current IEP, a strategy meeting and a Behavior Analyst attending the IEP meeting. Additional hours can be purchased as needed.",
    },
    {
      q: "Do you offer speech, OT or PT?",
      a: "Speech therapy is offered at our clinic through our partnership with Garrison City Speech, and our therapists overlap during those sessions so techniques and goals carry through your child's whole day. We also collaborate with Help Me Grow Pediatric Rehab Services for physical and occupational therapy.",
    },
    {
      q: "Is there support for parents and caregivers?",
      a: "We host a monthly caregiver support group, with free childcare for our ABA clients and their siblings during meetings. We also offer a Parent's Night Out, where siblings under 12 are welcome too. There is no therapy during that time, just safe fun.",
    },
  ],

  start: {
    title: "Take the first step with us",
    body: "We are excited to get to know your child and discover how we can best support your family.",
    formTitle: "Get started",
    formIntro: "Leave your details and we will reply within 24 hours.",
  },

  footer: [
    ["Services", ["Clinic ABA", "Home ABA", "Schools", "Consultation bundles"]],
    ["About", ["About us", "Our team", "Partnerships", "Careers"]],
    ["Families", ["Insurance", "Towns we serve", "Get started", "Contact us"]],
  ],
  copyrightName: "Seacoast ABA Therapy & Consulting, LLC",
  previewNote: "The logo, the team photo, the clinic photos, the insurer logos and the headshots are from your own website. The approach photo and the home and school card photos are Unsplash placeholders.",

  insurance: {
    title: "Insurance we accept",
    intro: "Seacoast ABA works with these plans. If insurance is not an option for your family, ask us about our ABA Consulting Package.",
    items: [
      { name: "HPI", logo: t("ins-hpi.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "BlueCross BlueShield", logo: t("ins-bcbs.png") },
      { name: "Anthem", logo: t("ins-anthem.png") },
      { name: "AmeriHealth Caritas New Hampshire", logo: t("ins-amerihealth.png") },
      { name: "NH Healthy Families", logo: t("ins-nhhf.png") },
      { name: "Harvard Pilgrim Health Care", logo: t("ins-harvard-pilgrim.png") },
      { name: "WellSense Health Plan", logo: t("ins-wellsense.png") },
      { name: "Tufts Health Plan", logo: t("ins-tufts.png") },
      { name: "UnitedHealthcare", logo: t("ins-uhc.png") },
    ],
  },
  socials: [
    { network: "facebook", href: "https://www.facebook.com/seacoastaba" },
    { network: "instagram", href: "https://www.instagram.com/seacoast_aba/" },
  ],
};
