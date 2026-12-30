// Every word the site renders lives here. Facts about the Noon work come from
// the October 2026 handoff pack; the Rusokh, teaching and YAX descriptions
// are the ones Yousef supplied and approved in the October 2026 copy review.
// Keep the voice plain: no em dashes, no comparisons with other people, one
// sentence per claim and no sentence whose only job is to qualify the one
// before it.

const CV = "/cv/Yousef-Alshuwayi-AI-Engineer.pdf";
const EMAIL = "yousefalshuwayi@gmail.com";
const LINKEDIN = "https://linkedin.com/in/yousefalshuwayi";

export type Media = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type Metric = { value: string; label: string };

export type Flow = {
  from: { name: string; items: readonly string[] };
  to: { name: string; items: readonly string[] };
};

export type NoonProject = {
  id: string;
  title: string;
  role: string;
  status: string;
  statusDetail: string | null;
  // The one-paragraph version a visitor reads before opening the full case.
  summary: string;
  description: string;
  work: readonly string[];
  outcomes: readonly string[];
  metrics: readonly Metric[];
  media: readonly Media[];
  // A second image shown beside the preview on the Selected work card.
  highlight?: Media;
  // Public sites, where one exists. Internal tools stay unlinked.
  links: readonly { label: string; href: string }[];
  // How the case lays its media out. "wide" runs the first image across the
  // row and any others in a grid below; "flow" draws a figure from `flow`;
  // "poster" sets the metrics beside one tall image; "none" renders text
  // only, never an empty frame.
  treatment: "wide" | "flow" | "strip" | "poster" | "none";
  flow: Flow | null;
};

export type CredentialId =
  | "aws-saa" | "aws" | "cdmp"
  | "apple" | "sda" | "mckinsey"
  | "vibe-coding" | "kaust-ai" | "michigan-python" | "michigan-ds";

export type Credential = {
  id: CredentialId;
  // A professional certification leads the hero and the Credentials chapter.
  // A programme or bootcamp is listed after them and never dressed as one.
  // Shorter courses follow the programmes in a smaller row.
  category: "certification" | "programme" | "course";
  img: string;
  name: string;
  designation: string | null;
  issuer: string;
  year: string | null;
  href: string | null;
  note: string | null;
  description: string | null;
};

export type WorkRow = {
  id: string;
  kicker: string;
  meta: string | null;
  title: string | null;
  logo: string | null;
  logoAlt: string | null;
  line: string;
  // One real screen of the product, where there is one to show.
  preview: Media | null;
  href: string | null;
  cta: string;
  action: "open-chat" | null;
};

const noonProjects: readonly NoonProject[] = [
  {
    id: "noon-training-development",
    title: "Training & Development Portal",
    role: "Built the platform and improved it with the training team.",
    status: "Live",
    statusDetail: null,
    summary:
      "Built a training portal covering trainee, trainer and administration workflows. The team runs standard cohorts without routine engineering support.",
    description:
      "I built a portal covering the trainee journey, trainers' daily work and programme administration. Trainees can see their agenda, complete exercises, reflect on each day and follow their progress. Trainers can manage attendance, run activities and record assessments. The training team can set up cohorts, update content, review results and export reports without needing engineering for normal programme changes.",
    work: [
      "Built separate workflows for trainees, trainers, programme administrators and read-only oversight.",
      "Brought agendas, attendance, exercises, reflections and practical assessments into one training record.",
      "Sent each trainee's final result, passed or failed, to the main database and the HR system.",
      "Added cohort setup, content management, completion decisions, analytics, archives and Excel exports.",
      "Worked through the training team's post-launch feedback and addressed 26 points in five days.",
    ],
    outcomes: [
      "The Training & Development team can launch and run standard cohorts without routine engineering support.",
    ],
    metrics: [],
    links: [{ label: "Visit trainingat.noon.edu.sa", href: "https://trainingat.noon.edu.sa/" }],
    media: [
      {
        src: "/media/noon/training-trainee-day.jpg",
        alt: "A trainee holds a phone showing the Arabic daily agenda and self-assessment in Noon's training portal.",
        caption: "Daily agenda and self-assessment in Noon's training portal.",
        width: 2000,
        height: 843,
      },
      {
        src: "/media/photo-portal-trainer.jpg",
        alt: "A trainer marking attendance for a workshop batch in the Training and Development Portal",
        caption: "A trainer taking attendance",
        width: 1600,
        height: 1535,
      },
      {
        src: "/media/photo-portal-trainee.jpg",
        alt: "A trainee answering a competency scenario question in the portal on a phone",
        caption: "A trainee answering a competency question",
        width: 1600,
        height: 1182,
      },
      {
        src: "/media/photo-portal-hr.jpg",
        alt: "The portal's daily absence report arriving as a phone notification",
        caption: "The daily absence report arriving by email",
        width: 696,
        height: 700,
      },
    ],
    treatment: "wide",
    flow: null,
  },
  {
    id: "noon-ops-hr-integration",
    title: "Ops-to-HR placement integration",
    role: "Built, tested and handed over the integration.",
    status: "Live and handed over",
    statusDetail: "Daily placement updates are live and the integration has been handed over.",
    summary:
      "Built and handed over a daily placement-data integration, keeping operational updates aligned with HR records.",
    description:
      "I built a daily integration that keeps employees' work locations, sections and direct managers in the HR platform aligned with their operational placements. I cleaned the source data, reviewed the proposed changes and ran three weeks of integration testing before handing it over. Job titles and employment decisions stay with HR; unmatched records are held for review.",
    work: [
      "Connected ops-system placement data to the HR platform's API.",
      "Set clear ownership: the ops system provides placement and reporting data; the HR platform retains job titles and employment records.",
      "Cleaned up data, reviewed proposed changes and added safeguards for missing matches and unavailable manager information.",
      "Completed three weeks of integration testing before handover.",
    ],
    outcomes: [
      "Go-live reconciled a few hundred records with zero errors.",
      "Routine placement changes reach HR records without manual re-entry.",
    ],
    metrics: [],
    links: [],
    media: [],
    treatment: "flow",
    flow: {
      from: { name: "Ops system", items: ["Work locations", "Sections", "Direct managers"] },
      to: { name: "HR platform", items: ["Job titles", "Employment records", "Employment decisions"] },
    },
  },
  {
    id: "noon-mcit-genai",
    title: "MCIT × Noon: generative AI learning platform",
    role: "Built the full platform and created the learning content.",
    status: "Live",
    statusDetail: "The MCIT partnership closed with a ceremony for the Riyadh students who earned the certificate.",
    summary:
      "Built the student, teacher and admin platform and its learning content. It reached 7,000+ students in Saudi Arabia, and an edition for Palestine's Ministry of Telecommunications and Digital Economy reached 1,000+ more.",
    description:
      "I built the student platform, teacher board and admin tools, and created the learning content. Students learn how generative AI works, practise writing better prompts, and build a small app they can test, improve and share. I also wrote the activities, knowledge checks, prompt-feedback rubric and teacher guidance. The platform links each student's answers, prompt attempts and app versions, so the programme can follow the learning process rather than collect final project links alone.",
    work: [
      "Built an eight-step student journey from initial questions through prompt practice, app creation and the final knowledge check.",
      "Built prompt feedback with retries, app generation, improvement requests, saved versions and project sharing.",
      "Created the curriculum, on-screen activities, knowledge questions and teacher guidance.",
      "Built teacher session controls, progress reporting, admin tools and AI-spending safeguards.",
      "Tested the full flow end to end.",
      "Joined the MCIT meetings and helped find the trainers.",
      "Delivered an edition for Palestine's Ministry of Telecommunications and Digital Economy midway through the project.",
    ],
    outcomes: [
      "7,000+ students in Saudi Arabia and 1,000+ in Palestine.",
      "One platform for students, teachers and admins, tested from start to end.",
    ],
    metrics: [],
    links: [
      { label: "Visit noonai.noon.edu.sa", href: "https://noonai.noon.edu.sa/" },
      { label: "Visit the Palestine edition", href: "https://noonai.noon.edu.sa/mtde" },
    ],
    highlight: {
      src: "/media/noon/mcit-closing-ceremony.jpg",
      alt: "Three men in white thobes on a stage in front of a large illustrated screen, one speaking into a microphone, with an audience seen from behind in the foreground.",
      caption: "The closing ceremony for the Riyadh students who earned the certificate.",
      width: 1600,
      height: 1128,
    },
    media: [
      {
        src: "/media/noon/mcit-entry-2026-12.jpg",
        alt: "Arabic entry page of the Noon learning portal: the headline, a class-code field and a sign-in option beside an illustration of two students at a laptop.",
        width: 1440,
        height: 900,
      },
      {
        src: "/media/noon/mcit-tracks-2026-12.jpg",
        alt: "Two cards on a cream background for the learning tracks, generative AI and agentic AI, each with a short Arabic description and a small illustration.",
        caption: "Two learning tracks: generative AI and agentic AI.",
        width: 1440,
        height: 370,
      },
      {
        src: "/media/noon/mcit-in-class-2026-12.jpg",
        alt: "The in-class section with two illustrated cards, one for an app built from an idea and one for a working AI assistant, each listing three numbered steps in Arabic.",
        caption: "What students build in class, step by step.",
        width: 1440,
        height: 705,
      },
      {
        src: "/media/noon/mcit-projects-2026-12.jpg",
        alt: "The projects library page in Arabic, with project categories as cards and year filters below.",
        caption: "The library of projects made by students.",
        width: 1440,
        height: 705,
      },
      {
        src: "/media/noon/mtde-entry-2026-12.jpg",
        alt: "Arabic entry page of the Palestine edition, with the Palestinian, Saudi ministry and Noon logos, an introductory text box and the class-code form.",
        caption: "The edition for Palestine's Ministry of Telecommunications and Digital Economy.",
        width: 1440,
        height: 900,
      },
      {
        src: "/media/noon/mcit-curriculum-prompt-parts.jpg",
        alt: "Arabic curriculum slide explaining goal, context, constraints and output format.",
        caption: "Curriculum: goal, context, constraints and output format.",
        width: 1456,
        height: 819,
      },
      {
        src: "/media/noon/mcit-curriculum-test-improve.jpg",
        alt: "Arabic curriculum slide asking students to test the main function, record one observation and describe how to reproduce a bug.",
        caption: "Curriculum: test an app and describe what needs fixing.",
        width: 1456,
        height: 819,
      },
    ],
    treatment: "strip",
    flow: null,
  },
  {
    id: "noon-ai-week",
    title: "AI Week, the boys' session",
    role: "Co-created and delivered the session.",
    status: "Delivered",
    statusDetail: "Delivered on 15 October 2026.",
    summary:
      "Co-created and delivered the boys' AI Week session, with 525 attendees and 88% positive responses in the end-of-session survey.",
    description:
      "I co-created and delivered the boys' AI Week session. We used short challenges around image understanding, reading tone and testing code. Students tried the tasks themselves, compared their answers with Claude and discussed where AI helped or got things wrong. The aim was simple: use AI, but check its work and make your own judgement.",
    work: [
      "Prepared the session and learning activities.",
      "Co-delivered the boys' session using hands-on challenges and live student participation.",
      "Used examples that encouraged students to test AI outputs instead of accepting them at face value.",
    ],
    outcomes: [],
    metrics: [
      { value: "525", label: "attended the session" },
      { value: "88%", label: "positive responses in the end-of-session survey" },
    ],
    links: [],
    media: [
      {
        src: "/media/noon/ai-week-programme-artwork.png",
        alt: "Arabic AI Week programme banner with illustrated learning, coding and creative-AI symbols.",
        caption: "Noon AI Week programme artwork.",
        width: 1200,
        height: 1800,
      },
    ],
    treatment: "poster",
    flow: null,
  },
];

// Professional certifications first, in the order the hero shows them, then
// the programmes. Components pick credentials by id, never by position.
const credentials: readonly Credential[] = [
  {
    id: "aws-saa",
    category: "certification",
    img: "/media/cert-aws-solutions-architect-associate.png",
    name: "AWS Certified Solutions Architect",
    designation: "Associate",
    issuer: "Amazon Web Services Training and Certification",
    year: "2026",
    href: "https://www.credly.com/badges/29d10787-a7f7-4ef0-95dd-acb0e12e8da7",
    note: null,
    description: "Covers designing secure, scalable, resilient and cost-aware systems on AWS.",
  },
  {
    id: "aws",
    category: "certification",
    img: "/media/cert-aws-ai-business-strategist.png",
    name: "AWS Certified AI Business Strategist",
    designation: "Early Adopter",
    issuer: "Amazon Web Services Training and Certification",
    year: "2026",
    href: "https://www.credly.com/badges/2d8a0251-c153-4109-9181-cce562481783",
    note: null,
    description:
      "Business-focused certification covering AI investment decisions, business cases, responsible governance and adoption from pilot to production.",
  },
  {
    id: "cdmp",
    category: "certification",
    img: "/media/cert-cdmp-badge.png",
    name: "Certified Data Management Professional (CDMP)",
    designation: "Associate",
    issuer: "DAMA",
    year: "2026",
    href: "https://eu.credential.net/1c13a3e1-5f2d-4840-a944-afc2a1c5f720",
    note: null,
    description: null,
  },
  {
    id: "apple",
    category: "programme",
    img: "/media/cert-apple.jpg",
    name: "Apple AI Program",
    designation: null,
    issuer: "Apple Developer Academy & Tuwaiq",
    year: "2025",
    href: null,
    note: "Selected 1 of 66",
    description: null,
  },
  {
    id: "sda",
    category: "programme",
    img: "/media/cert-sda.png",
    name: "Agentic AI Bootcamp",
    designation: null,
    issuer: "SDA Academy",
    year: "2026",
    href: null,
    note: "Selective admission",
    description: null,
  },
  {
    id: "mckinsey",
    category: "programme",
    img: "/media/cert-mckinsey-badge.png",
    name: "McKinsey Forward",
    designation: null,
    issuer: "McKinsey & Company",
    year: "2026",
    href: "https://www.credly.com/badges/f8b63388-6689-450b-a8e3-a55681465472",
    note: null,
    description: null,
  },
  {
    id: "vibe-coding",
    category: "course",
    img: "/media/cert-sdaia-vibe-coding.jpg",
    name: "Vibe Coding",
    designation: null,
    issuer: "SDAIA, Saudi Data & AI Authority",
    year: "2026",
    href: null,
    note: null,
    description: null,
  },
  {
    id: "kaust-ai",
    category: "course",
    img: "/media/cert-kaust-intro-ai.jpg",
    name: "Introduction to Artificial Intelligence",
    designation: null,
    issuer: "KAUST Academy",
    year: "2026",
    href: null,
    note: null,
    description: null,
  },
  {
    id: "michigan-python",
    category: "course",
    img: "/media/cert-michigan-data-collection.jpg",
    name: "Data Collection and Processing with Python",
    designation: null,
    issuer: "University of Michigan",
    year: "2025",
    href: "https://www.coursera.org/account/accomplishments/verify/A1D0418XLNYD",
    note: null,
    description: null,
  },
  {
    id: "michigan-ds",
    category: "course",
    img: "/media/cert-michigan-data-science.jpg",
    name: "Introduction to Data Science in Python",
    designation: null,
    issuer: "University of Michigan",
    year: "2025",
    href: "https://www.coursera.org/account/accomplishments/verify/FNW0SI05C1RJ",
    note: null,
    description: null,
  },
];

export function credentialById(id: CredentialId): Credential {
  const c = credentials.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown credential: ${id}`);
  return c;
}

export function noonProjectById(id: string): NoonProject {
  const p = noonProjects.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown Noon project: ${id}`);
  return p;
}

// Rusokh leads Selected work, and the site itself is the small demonstration beside the contact block.
const work: readonly WorkRow[] = [
  {
    id: "rusokh",
    kicker: "Founder",
    meta: "Live at rusokh.com",
    title: "Rusokh",
    logo: "/media/rusokh-logo.png",
    logoAlt: "Rusokh",
    line: "I hit the same walls on every platform I taught on, so I built my own. It started as a small project and kept improving, release after release. Today it is a live platform where multiple instructors in different fields publish their courses, with payments and video delivery, and 3,000+ students in total.",
    preview: {
      src: "/media/rusokh-home-2026-11-13.jpg",
      alt: "The Rusokh homepage in Arabic: the hero headline and course buttons beside a Digital Logic Design course card and a tablet showing a lesson.",
      width: 1440,
      height: 830,
    },
    href: "https://rusokh.com",
    cta: "Visit rusokh.com",
    action: null,
  },
  {
    id: "site",
    kicker: "AI-powered portfolio",
    meta: null,
    title: "This portfolio, built as a product",
    logo: null,
    logoAlt: null,
    line: "Streaming AI chat, input validation, rate limits and prompt guardrails. An interactive example of the systems I build.",
    preview: null,
    href: null,
    cta: "Ask about my work",
    action: "open-chat",
  },
];

export const siteContent = {
  name: "Yousef Alshuwayi",
  // The one place the domain lives. Metadata, sitemap, robots and the OG
  // card all read it from here, so a move only ever edits these two lines.
  host: "youusef.com",
  url: "https://youusef.com",
  // The broad professional scope. The formal job title stays in hero.currentRole,
  // the Experience row, the metadata and the structured data, as a fact.
  role: "AI Engineer · Educator",
  tagline: "I build AI systems and digital products, from the first requirement to launch and handover.",
  about: {
    title: "About",
    paragraphs: [
      "I'm an AI engineer, AWS Certified Solutions Architect, AWS Certified AI Business Strategist and Certified Data Management Professional (CDMP). I design and deliver complete platforms, from architecture to launch and handover.",
      "At Noon Academy I built a training platform covering the full trainee journey, now run by the training team without routine engineering support. I also delivered an HR integration that keeps employee records aligned with daily operations, with zero errors at go-live, and the MCIT × Noon generative AI learning platform.",
      "I founded Rusokh, a live platform where instructors publish their courses, with 3,000+ students in total. Now I want to build products for more clients, in different sectors.",
    ],
  },
  hero: {
    location: "Riyadh, Saudi Arabia",
    video: "/media/apple-presenting.mp4",
    videoSmall: "/media/apple-presenting-720.mp4",
    poster: "/media/apple-presenting-poster.jpg",
    videoAlt: "Yousef presenting at the Apple Developer Academy",
    videoCaption: "Apple Developer Academy",
    // The three professional certifications, by id, in reading order. The
    // programmes are listed in the Credentials chapter only.
    credentials: ["aws-saa", "aws", "cdmp"] as const,
    currentRole: "Founder of Rusokh. Previously AI Systems Engineer at Noon Academy.",
    // Three facts: the product Yousef built, then two teaching figures. The
    // teaching platform is not named anywhere on the site, by his choice.
    proof: [
      { text: "Built Rusokh, a live learning platform", href: "https://rusokh.com" },
      { text: "2,000+ computer science students taught", href: null },
      { text: "4.9/5 learner rating", href: null },
    ],
    cta: {
      work: "#work",
      workLabel: "View selected work",
      cv: CV,
      cvLabel: "Download CV",
      email: EMAIL,
      emailLabel: "Email me",
      linkedin: LINKEDIN,
      linkedinLabel: "LinkedIn",
    },
  },
  workSection: {
    title: "Selected work",
    lead: "Products and systems I built, with a clear role in each.",
    // The two Noon cases that lead the chapter, by id. The other two live in
    // the Experience chapter behind the "More work at Noon Academy" fold.
    noonCases: ["noon-training-development", "noon-mcit-genai"] as const,
    noonContext: "Built at Noon Academy",
    details: { open: "View project details", close: "Hide project details" },
  },
  work,
  experience: {
    title: "Experience and delivery",
    noonMore: {
      open: "More work at Noon Academy",
      close: "Hide additional work",
      projects: ["noon-ops-hr-integration", "noon-ai-week"] as const,
    },
    toolkit: {
      label: "Core tools",
      items: "Python · TypeScript · React · Next.js · FastAPI · PostgreSQL · AWS",
    },
  },
  noon: {
    logo: "/media/noon-logo.png",
    logoAlt: "Noon Academy",
    url: "https://www.noon.edu.sa/en/",
    linkLabel: "Noon Academy website",
    title: "Noon Academy",
    meta: "AI Systems Engineer, Central Operations, June 2026 to December 2026",
    intro:
      "At Noon Academy, I built training platforms, AI learning experiences and operational integrations, working with the teams that use them.",
    projects: noonProjects,
    hackathon: {
      label: "Also at Noon",
      line: "I judged the Educational Games Industry Hackathon, run with the Ministry of Communications and Information Technology and supported by Replit.",
      photos: [
        {
          src: "/media/photo-hackathon-judging.jpg",
          alt: "Yousef judging project presentations at the Educational Games Industry Hackathon",
          caption: "Evaluation sessions",
          width: 1600,
          height: 1066,
        },
        {
          src: "/media/photo-hackathon-group.jpg",
          alt: "Yousef with the Ministry of Communications and Information Technology and Noon teams at the hackathon closing ceremony",
          caption: "Closing ceremony with the MCIT and Noon teams",
          width: 1600,
          height: 1066,
        },
      ] satisfies readonly Media[],
    },
  },
  yax: {
    logo: "/media/yax-logo.jpg",
    logoAlt: "YAX",
    org: "YAX, Your Amazing Xperience",
    title: "Operational leadership",
    lead: "Staff Manager at YAX for the Riyadh Metro launch, November 2023 to May 2025.",
    lines: [
      "I managed the deployment of 1,500 staff across 85 Riyadh Metro stations in one month for the launch. I was promoted twice within a year.",
    ],
    figure: [
      { value: "1,500", label: "staff deployed" },
      { value: "85", label: "stations" },
      { value: "1", unit: "month", label: "to the launch" },
    ],
    bridge:
      "That experience shaped how I build: clear ownership, reliable execution and systems that work under real operational pressure.",
  },
  teaching: {
    title: "Teaching",
    lead: "Computer science instructor since January 2022.",
    lines: [
      "Taught computer science courses to 2,000+ students, with a 4.9/5 learner rating.",
      "Explaining complex ideas clearly is part of how I build. It helps me align technical teams, support users and make systems easier to understand.",
    ],
    stats: [
      { value: "2,000", unit: "+", label: "Students taught" },
      { value: "4.9", unit: "/5", label: "Learner rating" },
      // A start year, not a duration: it never goes stale and is never counted up.
      { value: "2022", label: "Teaching since" },
    ],
    gallery: [
      {
        src: "/media/photo-sda-presenting.jpg",
        alt: "Yousef presenting at the SDA Agentic AI Bootcamp",
        caption: "Presenting at the SDA Agentic AI Bootcamp",
        width: 1600,
        height: 1200,
      },
      {
        src: "/media/photo-teaching-stage.jpg",
        alt: "Yousef speaking on stage after being honored as best instructor",
        caption: "Honored as best instructor on stage",
        width: 892,
        height: 490,
      },
      {
        src: "/media/photo-teaching-audience.jpg",
        alt: "The audience at one of my sessions",
        caption: "The room at one of my sessions",
        width: 892,
        height: 477,
      },
    ] satisfies readonly Media[],
  },
  method: {
    title: "How I work",
    // No subtitle here on purpose: the lead, the four steps and the closer.
    lead: "I work directly with the people using the system, then build around the workflow they need.",
    steps: [
      { name: "Embed", line: "Understand the workflow with the people responsible for it." },
      { name: "Scope", line: "Define the product, constraints and success criteria." },
      { name: "Ship", line: "Build, test and improve the product through real use." },
      { name: "Hand over", line: "Give the team the tools and guidance to operate it." },
    ],
    // The one place the phrase appears on the page: a way of working, never
    // a job title.
    closer: "I work forward deployed, staying close to the problem from scoping to handover.",
  },
  credentials: {
    title: "Credentials",
    lead: "Credentials supporting my work in AI, data and product delivery.",
    primaryHeading: "Professional certifications",
    programmesHeading: "Selected programmes",
    coursesHeading: "More certificates",
    educationHeading: "Education",
    // The degree is a plain credential: no graduation date anywhere on the site.
    education: "BSc Computer Science, Imam Muhammad ibn Saud Islamic University (IMSIU)",
    verifyLabel: "View credential",
    list: credentials,
    alsoLead: "Also:",
    also: [
      "Data Science & ML scholarship, KAUST Academy, 2025",
    ],
  },
  footer: {
    title: "Let's talk.",
    line: "For AI engineering, product work or a conversation about what I've built, reach me directly.",
  },
  contact: {
    email: EMAIL,
    linkedin: LINKEDIN,
    github: "https://github.com/Yousef4Git",
    cv: CV,
  },
  // The chat is an AI assistant answering from Yousef's public facts. Every
  // label says so; none of them suggests he is typing.
  chat: {
    openLabel: "Ask my AI assistant",
    closeLabel: "Close the chat",
    panelLabel: "AI portfolio assistant",
    title: "Ask about my work",
    subtitle: "AI-generated answers about my work.",
    closeButton: "Close chat",
    starters: [
      "What have you built?",
      "What is Rusokh?",
      "How do you take a project from idea to handover?",
    ],
    you: "You",
    assistant: "AI assistant",
    thinking: "thinking…",
    inputLabel: "Ask about my work",
    placeholder: "Ask about my work…",
    send: "Send",
    errorLine: "The AI assistant is unavailable right now. You can reach me directly:",
    errorLinks: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
  },
  chapters: ["hero", "about", "work", "experience", "teaching", "method", "credentials"] as const,
  locale: "en",
  dir: "ltr",
  // Page metadata and the social card's lines. The broader identity lives
  // here; the formal job title stays in the Person record (lib/jsonld.ts).
  meta: {
    title: "Yousef Alshuwayi · AI Engineer & Educator",
    description:
      "AI engineer and educator. Explore my AI platforms, operational software, Rusokh, teaching and work at Noon Academy.",
    ogLocale: "en_US",
    og: {
      alt: "Yousef Alshuwayi · AI Engineer & Educator",
      line2: "AI ENGINEER · EDUCATOR",
      line3: "AI systems. Digital products. Hands-on delivery.",
      line4: "youusef.com · Riyadh, Saudi Arabia",
    },
  },
  // Interface strings that used to live in the components. Templates carry
  // their slots in braces.
  ui: {
    nav: {
      links: [
        { href: "#work", label: "Work" },
        { href: "#experience", label: "Experience" },
        { href: "#teaching", label: "Teaching" },
        { href: "#credentials", label: "Credentials" },
        { href: "#contact", label: "Contact" },
      ],
      skip: "Skip to selected work",
      backToTop: "Yousef Alshuwayi, back to top",
      sections: "Sections",
      // The other language, named in itself, as a plain link to its page.
      switch: { label: "العربية", href: "/ar", lang: "ar" },
    },
    caseLabels: { work: "What I did", outcomes: "Where it stands" },
    flow: {
      provides: "provides",
      keeps: "keeps",
      aria: "{from} provides placement data; {to} keeps HR records",
    },
    strip: {
      label: "{title} screens",
      prev: "Previous screens",
      next: "Next screens",
      note: "{n} images, from the entry page to the curriculum slides.",
    },
    footerLinks: {
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Download CV",
      signoff: "Yousef Alshuwayi, Riyadh, Saudi Arabia",
    },
    join: { comma: ", ", semicolon: "; " },
  },
} as const;

// The Arabic object (content/site.ar.ts) carries the same shape with its own
// strings, so the shared type widens every literal to string while keeping
// credential ids exact. Components read one locale's object through
// components/LocaleProvider.tsx and never import siteContent directly.
type Widen<T> = T extends string
  ? T extends CredentialId
    ? T
    : string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type SiteContent = Widen<typeof siteContent>;
