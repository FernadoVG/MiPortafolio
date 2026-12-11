import ucarpool from "@/public/ucarpool.jpeg";
import ucarpool1 from "@/public/ucarpool1.png";
import ucarpool2 from "@/public/ucarpool2.png";
import ucarpool3 from "@/public/ucarpool3.png";
import acredipucp from "@/public/acredipucp.png";
import acredipucp1 from "@/public/Acredipucp1.png";
import acredipucp2 from "@/public/Acredipucp2.png";
import acredipucp3 from "@/public/Acredipucp3.png";
import qarta from "@/public/qarta.png";
import qarta1 from "@/public/qarta1.jpg";
import qarta2 from "@/public/qarta2.jpg";
import qarta3 from "@/public/qarta3.jpg";
import qartaWebHero from "@/public/qarta-web-hero.png";
import qartaWebFunciones from "@/public/qarta-web-funciones.png";
import qartaWebContacto from "@/public/qarta-web-contacto.png";
import qartaWebLogo from "@/public/qarta-web-logo.png";
import sediproLogo from "@/public/logos/sedipro.png";
import ingramLogo from "@/public/logos/ingram-micro.png";
import ibmLogo from "@/public/logos/ibm.png";
import paloAltoLogo from "@/public/logos/palo-alto.png";
import jumpChileLogo from "@/public/logos/jump-chile.png";
import pucpLogo from "@/public/logos/pucp.png";
import aboLogo from "@/public/logos/abo-akademi.png";
import ucarpoolLogo from "@/public/logos/ucarpool.png";
import techomentoLogo from "@/public/logos/techomento.png";
import techomentoWordmark from "@/public/techomento-wordmark.png";
import techomentoCard from "@/public/techomento-card.png";
import techomentoIcon from "@/public/techomento-icon.png";
import techomentoInstagram from "@/public/techomento-instagram.png";
import techomentoTiktok from "@/public/techomento-tiktok.png";
import techomentoLinkedin from "@/public/techomento-linkedin.png";

// Order matches the order the sections appear on the page.
export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Certificates",
    hash: "#certificates",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

// Every piece of prose rendered on the page lives here so the components and the
// chatbot's knowledge base read from the same source.
// Headings may wrap words in *asterisks*: those render in italic serif.
export const siteSections = {
  home: {
    name: "Fernando Vergara",
    // The two words of the preloader, either side of the slash.
    monogram: ["FERNANDO", "VERGARA"],
    navMeta: [
      { label: "Focus", value: "AI · Cybersecurity · Product" },
      { label: "Open to remote roles", value: "UTC-5 · Based in Peru" },
    ],
    titleLines: ["Products, AI", "*&* Cybersecurity"],
    description:
      "Computer engineer (PUCP). I design security and AI architectures for enterprises, and I build and ship my own products.",
    // Swap `src` for a PNG with a transparent background and set `cutout: true`
    // to get the person standing in front of the carousel without a backdrop.
    portrait: { src: "/fernando-cutout.png", cutout: true },
    intro:
      "I'm Fernando, a Computer Engineer from PUCP who builds and ships products, with 3+ years of enterprise experience in AI, automation and cybersecurity. I co-founded Ucarpool and led its engineering as CTO. On the enterprise side I design solution architectures and run the demos and POCs that close technical evaluations for banks, government agencies and partners.",
    currentFocus: {
      kicker: "Current focus",
      statement:
        "Cybersecurity architectures, AI adoption, enterprise demos and PoCs, and startup execution grounded in technical depth.",
      highlights: [
        { label: "Main angle", value: "Technical storytelling" },
        { label: "Preferred arena", value: "Cybersecurity and enterprise innovation" },
        { label: "Also leading", value: "Events and startup teams" },
      ],
    },
  },
  about: {
    kicker: "About me",
    statement:
      "I'm a computer engineer who *builds products* and sells the technical case for them, across enterprise tech, cybersecurity and startups.",
    paragraphs: [
      "I work in technical presales and I ship products on the side, which means I spend my week explaining systems I could also have built.",
      "That technical side is only part of the story. I've also led university teams, built strategic alliances, coordinated large-scale events, and co-founded a startup for university mobility. Experiences in Chile and Finland also gave me a closer look at how innovation teams work in different contexts.",
    ],
  },
  brands: {
    kicker: "Companies, products & places I've worked on",
  },
  skills: {
    kicker: "How I build",
    heading: "The knowledge, skills and tools I use to bring *ideas to life*",
    intro:
      "AI sits at the center of how I work: building LLM apps and assistants, bringing AI into real business workflows, and designing the security architecture around it, on top of solid web and mobile product delivery.",
  },
  projects: {
    kicker: "Selected work",
    heading: "Things I've *shipped*",
    intro:
      "Not just what I built, but the role I played, the call I pushed for, and the problem each one was actually solving.",
  },
  experience: {
    kicker: "Experience",
    heading: "Where I've *worked*",
    intro:
      "My career has grown through consulting, support, demos, operations, and product-oriented execution. Each step strengthened the way I connect technical detail with real user and business needs.",
  },
  milestones: {
    kicker: "Milestones & recognitions",
    heading: "Some things I'm *proud of*",
  },
  certificates: {
    kicker: "Credentials",
    heading: "Degrees, certificates & *learning*",
    intro:
      "Academic degrees, AI and data specializations, engineering work, and leadership constancias, ordered by how much each one shapes the work I do today. Open any row to preview the original PDF.",
  },
  contact: {
    kicker: "Contact me",
    heading: "Let's build something *useful*.",
    cta: "Send me an email",
    intro:
      "If you're exploring AI, automation, cybersecurity, enterprise demos, product ideas, or a technically grounded web experience, I'd be happy to connect.",
    email: "fer.vergaraguzman@gmail.com",
    linkedin: "https://www.linkedin.com/in/fernando-abel-vergara-guzman",
    github: "https://github.com/FernadoVG",
  },
  footer: {
    name: "Fernando Vergara",
    tagline: "AI, cybersecurity, automation and digital product execution.",
    builtWith:
      "Built with Next.js, TypeScript, Tailwind CSS and Framer Motion, in an editorial dark design.",
  },
} as const;

export const introStats = [
  { value: "100+", label: "demos and POCs delivered for 20+ partners, banks and government agencies" },
  { value: "1,750", label: "users have downloaded Ucarpool, 1,400 of them in the pilot's first three weeks" },
  { value: "5", label: "products shipped to production: two on the app stores, one institutional platform, one landing page and a tech media channel" },
] as const;

// Not rendered on the page anymore; kept so the chatbot can still answer from it.
export const profilePillars = [
  {
    title: "Cybersecurity, AI, and automation focus",
    items: [
      "Technical presales across cybersecurity, automation, AI, integration, observability, and enterprise platforms",
      "Currently designing and proposing security architectures with Palo Alto Networks, BeyondTrust, Proofpoint, and Netskope, pushing each tool as far as its capabilities allow",
      "Hands-on understanding of foundational models, RAG patterns, and how to turn them into usable business solutions",
      "Strong familiarity with Anthropic tooling, launches, and product evolution through continuous follow-up of their ecosystem",
    ],
  },
  {
    title: "Builder and researcher",
    items: [
      "Earned my professional title as a Computer Engineer with a thesis on a RAG assistant with an admin layer for BI analysis, sentiment signals, recurring topics, and end-user feedback",
      "Comfortable moving from prototype to product thinking through web apps, automation flows, and solution demos",
      "Able to connect technical implementation with analytics and decision-making instead of treating AI as a one-off feature",
    ],
  },
  {
    title: "Leadership and momentum",
    items: [
      "Led public relations initiatives and strategic alliances for Sedipro PUCP while coordinating a 10-person team",
      "Co-managed events with 80+ in-person attendees and helped run CONEGP 2021, a national virtual event with 700+ registered participants",
      "Co-founded Ucarpool, which went live as a campus pilot and reached 1,400 registered users in three weeks with an NPS of 46 (1,750 downloads today), after recognition in PCI 2024, CAP 2024, and Jump Chile",
    ],
  },
] as const;

// Cards of the 3D carousel in the hero and the logo marquee.
// - `to` is the id of the element a click scrolls to.
// - `image` shows a screenshot on the card; without it the card shows `name`
//   as a wordmark on a `plate` / `ink` colored plate.
// - Logos in /public/logos are 800x500 canvases with the logo centered on its own
//   brand background, so they fill the plate with `cover` and always read centered.
//   Set `plate` to that background color.
export type Brand = {
  id: string;
  name: string;
  role: string;
  tag: string;
  to: string;
  plate?: string;
  ink?: string;
  image?: typeof ucarpool;
  fit?: "cover" | "contain";
};

export const brandsData: Brand[] = [
  { id: "ingram", name: "Ingram Micro", role: "Pre-Sales Consultant", tag: "World's largest IT distributor", to: "exp-ingram-micro", plate: "#1570ef", image: ingramLogo },
  { id: "ucarpool", name: "Ucarpool", role: "Co-founder & CTO", tag: "1,750 users", to: "project-ucarpool", plate: "#5b44c7", image: ucarpoolLogo },
  { id: "ibm", name: "IBM", role: "Data & AI Intern", tag: "Global teams, 5+ countries", to: "exp-ibm", plate: "#ffffff", image: ibmLogo },
  { id: "qarta", name: "Qarta", role: "Product Manager", tag: "Loyalty app, live on both stores", to: "project-qarta-app", image: qarta },
  { id: "techomento", name: "Techomento", role: "Founder & host", tag: "Tech explained on video", to: "project-techomento", plate: "#000000", image: techomentoLogo },
  { id: "bbva", name: "BBVA", role: "Infra & Ops Intern", tag: "Global bank", to: "exp-bbva", plate: "#072146", ink: "#ffffff" },
  { id: "acredipucp", name: "AcrediPUCP", role: "Frontend Developer", tag: "Official PUCP platform", to: "project-acredipucp", image: acredipucp },
  { id: "pucp", name: "PUCP", role: "Computer Engineer", tag: "Professional title, 2026", to: "ms-title", plate: "#ffffff", image: pucpLogo },
  { id: "qarta-web", name: "Qarta Web", role: "Design & Frontend", tag: "Solo build, live site", to: "project-qarta-web", image: qartaWebLogo, fit: "contain" },
  { id: "palo-alto", name: "Palo Alto Networks", role: "Security architectures", tag: "Vendor I design with", to: "exp-ingram-micro", plate: "#ffffff", image: paloAltoLogo },
  { id: "jump-chile", name: "Jump Chile", role: "Top 100 with Ucarpool", tag: "Startup competition, 2024", to: "ms-ucarpool", plate: "#ffffff", image: jumpChileLogo },
  { id: "abo", name: "Åbo Akademi", role: "Exchange student", tag: "Finland, 2022", to: "ms-exchange", plate: "#ffffff", image: aboLogo },
  { id: "sedipro", name: "Sedipro PUCP", role: "PR Coordinator", tag: "Project management org", to: "exp-sedipro-pucp", plate: "#1d2d58", image: sediproLogo },
];

// "Skills" and "Knowledge" columns of the How I build section.
export const capabilities = [
  "Building LLM apps, AI agents and RAG assistants",
  "AI solution architecture: automation, integration and MCP",
  "AI adoption: turning models into real business workflows",
  "Multi-vendor security architecture design",
  "Technical presales: demos, PoCs and workshops",
  "Full-stack product development, web and mobile",
  "Workflow automation and API integration",
  "Product management and roadmapping",
  "Technical storytelling for enterprise buyers",
  "Dashboards and BI reporting",
] as const;

export const knowledgeAreas = [
  "Artificial Intelligence: foundation models, LLMs, agents and RAG",
  "Machine Learning and the AI tooling ecosystem",
  "Cybersecurity: network, identity, email and cloud access",
  "Enterprise integration and observability",
  "Software engineering and system design",
  "Product management and startup building",
  "Data analytics and BI",
  "Async work with international teams",
] as const;

export const blogPostsData = [
  {
    title: "What makes AI adoption actually move inside a company",
    eyebrow: "Field note",
    date: "June 2026",
    format: "Commentary",
    description:
      "A short reflection on why AI initiatives usually fail when they stay at the demo layer and never connect to a real operational pain point.",
    content:
      "Most teams do not struggle because they lack access to models. They struggle because they have not yet translated the model into a workflow, a role, a decision, or a recurring pain that people truly want removed. When I think about AI adoption, I keep coming back to one idea: usefulness has to be concrete. If the tool saves time, reduces confusion, or makes one part of the job easier to execute, the conversation changes from curiosity to momentum.",
    imageUrl: null,
  },
  {
    title: "Building products with a founder mindset, even before the startup exists",
    eyebrow: "Idea",
    date: "May 2026",
    format: "Image + note",
    description:
      "How I think about product direction, validation, and storytelling before a project is mature enough to be called a company.",
    content:
      "Some of the most important product decisions happen long before the product looks polished. The early stage is where you define the pain, the narrative, the user behavior you expect, and the reason someone should care. I like working in that stage because it forces clarity. It is less about features and more about whether the idea earns attention, trust, and repeated use.",
    imageUrl: ucarpool,
  },
  {
    title: "Notes I keep coming back to when designing technical demos",
    eyebrow: "Working principles",
    date: "April 2026",
    format: "Text post",
    description:
      "A compact set of principles for making technical demos feel credible, understandable, and relevant to real stakeholders.",
    content:
      "A good demo should do more than prove that a feature works. It should make the audience understand why the feature matters. I usually optimize for three things: context, clarity, and consequence. Context explains the problem. Clarity removes unnecessary noise. Consequence shows what changes for the user or the business once the solution exists.",
    imageUrl: null,
  },
  {
    title: "Interfaces should reduce friction before they try to impress",
    eyebrow: "Design thought",
    date: "March 2026",
    format: "Image + note",
    description:
      "A reminder I use when working on interfaces that serve process-heavy or operational tasks.",
    content:
      "Visual polish helps, but trust is built through comprehension. When a user faces a workflow with multiple dependencies, deadlines, or approvals, the best interface is the one that makes the next step obvious. I care a lot about that kind of design because many useful products are not glamorous, they are simply the tools people rely on to move work forward without second-guessing themselves.",
    imageUrl: qarta,
  },
] as const;

export const projectsData = [
  {
    title: "Ucarpool",
    eyebrow: "Mobility startup",
    description:
      "The first carpooling app in Peru built for closed communities. I co-founded it and led engineering as CTO, acting as PM for a team of 6. Live on iOS and Android.",
    impact:
      "The pilot launched at the university and reached 1,400 registered users in three weeks, 200 drivers and 1,200 passengers, with an NPS of 46. Today 1,750 users have downloaded the app. It raised 11,000 USD in funding, won a sponsored innovation trip to Chile, and ranked Top 100 in Jump Chile 2024.",
    spotlight:
      "A campus mobility problem taken all the way to two app stores and a live pilot, now with 1,750 users.",
    role: "Co-founder and CTO",
    stack: ["React Native", "Node.js", "Google Maps APIs", "Monorepo"],
    overview:
      "Ucarpool started from a simple but high-friction problem: students with similar routes still moved independently, losing time, money, and convenience. I led it from both sides, product and engineering, from concept to a live pilot on campus.",
    contributions: [
      "Led technical architecture, roadmap, and delivery as CTO and acting PM for a team of 6, on React Native, Node.js, and the Google Maps and Places APIs over a shared monorepo.",
      "Defined the product vision, user value proposition, and the roadmap for validating the idea inside a closed university community.",
      "Took the product from concept to a live pilot on both app stores, covering onboarding for the two sides of the marketplace and measuring satisfaction with NPS.",
      "Drove the external storytelling that turned the project into funding, innovation programs, and recognitions.",
    ],
    outcomes: [
      "1,400 registered users in the first three weeks of the pilot: 200 drivers and 1,200 passengers.",
      "1,750 users have downloaded the app to date.",
      "NPS of 46 from pilot users, indicating real satisfaction rather than one-time curiosity.",
      "Raised 11,000 USD in funding and won a sponsored innovation trip to Chile.",
      "Ranked Top 100 in Jump Chile 2024, and recognized in PCI 2024 and CAP 2024 at PUCP.",
      "Published and downloadable on both the App Store and Google Play.",
    ],
    liveLinks: [
      {
        label: "App Store",
        url: "https://apps.apple.com/pe/app/ucarpool/id6744122670",
        kind: "appStore",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.anonymous.ucarpoolfrontend",
        kind: "googlePlay",
      },
    ],
    gallery: [
      {
        imageUrl: ucarpool,
        alt: "Ucarpool main preview",
      },
      {
        imageUrl: ucarpool1,
        alt: "Ucarpool onboarding flow",
      },
      {
        imageUrl: ucarpool2,
        alt: "Ucarpool mobile screen detail",
      },
      {
        imageUrl: ucarpool3,
        alt: "Ucarpool route map view",
      },
    ],
    imageUrl: ucarpoolLogo,
    imageFit: "cover",
  },
  {
    title: "Techomento",
    eyebrow: "Tech media brand",
    description:
      "A short-form video channel I founded and host, explaining the AI tools, launches and tech news that actually matter, in Spanish, on Instagram, TikTok and LinkedIn.",
    impact:
      "Most AI channels list the five best tools. Techomento explains them from the side that sells and implements them in real companies: what a tool costs, who ends up buying it, and why an implementation falls apart.",
    spotlight:
      "Technology explained with the judgment of someone who has fought for it inside a company.",
    role: "Founder and host",
    stack: ["Short-form video", "Scriptwriting", "Video editing", "AI", "Cybersecurity", "Startups"],
    overview:
      "There are a thousand channels telling you 'the 5 best AI tools'. Almost none of them are made by someone who sells and implements those tools in real companies. I worked in presales at IBM and Ingram Micro, so I don't only know what a tool does: I know what it costs, who ends up buying it, and why the implementation sometimes collapses. That is Techomento: technology explained with the judgment of someone who has fought for it inside a company.",
    contributions: [
      "Created the brand from zero: the name, a play on 'tech' and the Spanish 'te comento' (let me tell you), the visual identity, and the tagline 'Te comento la tecnología que sí importa'.",
      "Pick the stories, research them, and write every script around four pillars: AI, tools, startups and news.",
      "Turn launches and incidents, such as new AI models, the SAP source-code theft, or AI agents shopping on Black Friday, into one-minute explanations with a business angle.",
      "Host every video on camera and edit it into vertical reels with hooks, subtitles and motion graphics.",
      "Publish across Instagram, TikTok and LinkedIn, adapting the same story to each platform's audience.",
    ],
    outcomes: [
      "33+ videos published with a consistent visual identity across three platforms.",
      "Pinned TikTok videos reached between 1,200 and 1,700+ views each.",
      "Videos also published on my LinkedIn, followed by 1,100+ people from the enterprise tech world.",
      "Turns what I learn in presales every week into public, useful explanations, and keeps me current on the AI and cybersecurity landscape.",
    ],
    liveLinks: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/techomento/",
        kind: "instagram",
      },
      {
        label: "TikTok",
        url: "https://www.tiktok.com/@techomento",
        kind: "tiktok",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/fernando-abel-vergara-guzman/",
        kind: "linkedin",
      },
    ],
    gallery: [
      {
        imageUrl: techomentoWordmark,
        alt: "Techomento wordmark in lime green on black",
      },
      {
        imageUrl: techomentoIcon,
        alt: "Techomento icon: a microphone inside a speech bubble",
      },
      {
        imageUrl: techomentoInstagram,
        alt: "Techomento Instagram profile with the latest reels",
      },
      {
        imageUrl: techomentoTiktok,
        alt: "Techomento TikTok profile with pinned videos",
      },
      {
        imageUrl: techomentoLinkedin,
        alt: "Techomento videos published on Fernando's LinkedIn",
      },
    ],
    // Shown whole on a black plate so the wordmark stays large at any card
    // ratio instead of being cropped by `cover`.
    imageUrl: techomentoCard,
    imageFit: "contain",
    imagePlate: "#000000",
  },
  {
    title: "Qarta App",
    eyebrow: "Loyalty platform",
    description:
      "Product management for a mobile app that connects physical stores with their customers through a points-and-achievements loyalty system.",
    impact:
      "Framed the product around engagement loops and repeat-purchase incentives instead of a catalog-only experience: stores publish like a social feed, customers earn points from in-person purchases.",
    spotlight:
      "A commerce concept centered on loyalty, conversation, and discovery instead of static browsing alone.",
    role: "Product manager",
    stack: ["Product management", "Mobile app", "Loyalty mechanics", "Roadmap"],
    overview:
      "Qarta explored how local commerce could feel more dynamic and relationship-driven. Rather than selling products directly, the app works as an interactive catalog where stores show what they offer and customers explore, accumulate points, and unlock benefits from their in-person purchases.",
    contributions: [
      "Defined the overall product concept with an emphasis on engagement loops and lightweight merchant-customer interaction.",
      "Shaped the roadmap and prioritization around the loyalty mechanics that drive repeat visits.",
      "Used product framing to differentiate the solution from a standard listing marketplace or coupon-only approach.",
    ],
    outcomes: [
      "Created a stronger identity for the concept through clearer positioning and interaction design.",
      "Explored retention-oriented mechanics that could support repeat usage and merchant value.",
      "Served as a practical exercise in combining product strategy with business-model thinking.",
      "Shipped to production and available on the App Store and Google Play.",
    ],
    liveLinks: [
      {
        label: "App Store",
        url: "https://apps.apple.com/pe/app/qarta-puntos/id6757201987",
        kind: "appStore",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.qarta.qartaapp",
        kind: "googlePlay",
      },
    ],
    gallery: [
      {
        imageUrl: qarta1,
        alt: "Qarta mobile home view",
      },
      {
        imageUrl: qarta2,
        alt: "Qarta community interface",
      },
      {
        imageUrl: qarta3,
        alt: "Qarta commerce feed detail",
      },
    ],
    imageUrl: qarta,
    imageFit: "cover",
  },
  {
    title: "Qarta Web",
    eyebrow: "Marketing site",
    description:
      "The public website for Qarta, designed and built entirely by me: visual design from scratch, frontend implementation, and the animation work throughout the page.",
    impact:
      "Turned the product story into a landing page that explains the loyalty model before asking for a download, moving from the value proposition to social proof to the app-store call to action.",
    spotlight:
      "A solo build: no template and no design handoff, from blank canvas to a live site in production.",
    role: "Design and frontend developer",
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "SQL"],
    overview:
      "Qarta App needed a public face that could explain a loyalty product to business owners who had never heard of it. I took the whole thing on my own: I designed the layout and visual language from zero and then implemented it, building the page as a narrative that walks from the headline promise through what Qarta actually is, the feature set, social proof from real merchants, and finally the download.",
    contributions: [
      "Designed the entire interface from scratch, defining layout, typography, and visual language without a template.",
      "Built the site in Next.js with TypeScript, structuring the page as a progressive narrative rather than a feature dump.",
      "Implemented the animation work across the page to give the scroll a sense of rhythm and guide attention between sections.",
      "Built the conversion path end to end: a five-section navigation covering features, benefits, and pricing, closing on a demo request form for business owners who are not ready to download yet.",
      "Made the experience responsive so it holds up for business owners browsing from a phone.",
    ],
    outcomes: [
      "Shipped and live in production at qartapuntos.com.",
      "Gave the product a credible public presence that supports the app-store conversion path.",
      "The clearest example of me owning both the design and the code of a product surface end to end.",
    ],
    liveLinks: [
      {
        label: "Live site",
        url: "https://qartapuntos.com/",
        kind: "web",
      },
    ],
    gallery: [
      {
        imageUrl: qartaWebLogo,
        alt: "Qarta wordmark used across the website",
      },
      {
        imageUrl: qartaWebHero,
        alt: "Qarta website hero section with the headline and the app preview",
      },
      {
        imageUrl: qartaWebFunciones,
        alt: "Qarta website features section listing the platform capabilities",
      },
      {
        imageUrl: qartaWebContacto,
        alt: "Qarta website contact section with the demo request form",
      },
    ],
    imageUrl: qartaWebLogo,
    // The wordmark is wide and sits on a light background, so cropping it to
    // fill a tall card would cut the logo in half.
    imageFit: "contain",
  },
  {
    title: "AcrediPUCP",
    eyebrow: "Academic platform",
    description:
      "Frontend delivery for a university accreditation platform used to coordinate evidence, process visibility, and faculty workflows across PUCP.",
    impact:
      "I negotiated with university authorities and secured the acquisition of the system, so a student project became an official institutional platform still in use today.",
    spotlight:
      "Turned a process-heavy academic workflow into a clearer digital experience for faculty and administrative teams.",
    role: "Frontend developer",
    stack: ["React", "Node.js", "MySQL", "Bootstrap", "AWS"],
    overview:
      "AcrediPUCP was built to support accreditation efforts that involved a lot of documentation, coordination, and status tracking across university stakeholders. My focus was on creating a frontend experience that made dense institutional processes feel more understandable and operationally manageable.",
    contributions: [
      "Negotiated with university authorities to secure the acquisition of the system, turning a student project into official institutional software.",
      "Built 12+ React screens end to end and integrated them with Node.js APIs and internal academic systems, in a 9-person team over 4 months.",
      "Led the documentation team and coordinated the presentations that got the platform adopted inside the university.",
      "Designed interface flows that made evidence submission, review, and tracking easier to follow across different user profiles.",
    ],
    outcomes: [
      "Adopted as the official accreditation platform of Peru's number one university, live at acredita.inf.pucp.edu.pe.",
      "Improved visibility into accreditation workstreams that were previously difficult to follow.",
      "Proved I can carry a project past the build and through the institutional decision that gets it used.",
    ],
    liveLinks: [
      {
        label: "Live platform",
        url: "https://acredita.inf.pucp.edu.pe/",
        kind: "web",
      },
    ],
    gallery: [
      {
        imageUrl: acredipucp,
        alt: "AcrediPUCP main preview",
      },
      {
        imageUrl: acredipucp1,
        alt: "AcrediPUCP dashboard view",
      },
      {
        imageUrl: acredipucp2,
        alt: "AcrediPUCP workflow detail",
      },
      {
        imageUrl: acredipucp3,
        alt: "AcrediPUCP records interface",
      },
    ],
    imageUrl: acredipucp,
    imageFit: "cover",
  },
] as const;

export type CertificateCategory =
  | "Academic"
  | "AI & Data"
  | "Engineering"
  | "Innovation"
  | "Leadership";

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  description: string;
  fileUrl: string;
};

// Ordered by relevance to the AI, automation, and product work I do today.
export const certificatesData: Certificate[] = [
  {
    title: "Professional Title · Computer Engineer",
    issuer: "Pontificia Universidad Católica del Perú",
    date: "Sep 2026",
    category: "Academic",
    description:
      "Professional title of Ingeniero Informático (Computer Engineer), conferred by PUCP in the name of the nation. Earned through the thesis modality and approved on 26 Aug 2026; the diploma was issued on 16 Sep 2026. It closes the academic path that started with the bachelor's degree below.",
    fileUrl: "/certificates/titulo-ingeniero-informatico.pdf",
  },
  {
    title: "B.S. in Computer Engineering",
    issuer: "Pontificia Universidad Católica del Perú",
    date: "Apr 2024",
    category: "Academic",
    description:
      "Bachelor's degree in Science with a mention in Computer Engineering, granted by PUCP in the name of the nation. The academic foundation behind everything else in this list: software engineering, systems, data, and the engineering judgement I bring to technical presales.",
    fileUrl: "/certificates/bachiller-ingenieria-informatica.pdf",
  },
  {
    title: "Concentration in Artificial Intelligence",
    issuer: "PUCP · Faculty of Science and Engineering",
    date: "Dec 2024",
    category: "AI & Data",
    description:
      "Formal AI concentration certified by PUCP across 13.50 credits: Machine Learning, Deep Learning, Advanced Data Mining and Intelligent Systems, and Applications of Computer Science. It is the academic backbone of how I read model behavior, data pipelines, and AI adoption in enterprise conversations.",
    fileUrl: "/certificates/concentracion-inteligencia-artificial.pdf",
  },
  {
    title: "Thesis · Virtual assistant built on foundational models",
    issuer: "PUCP · XPOSTEM · Advisor: Claudia Zapata",
    date: "2024",
    category: "AI & Data",
    description:
      "My thesis: a conversational assistant for PUCP's enrollment process, built on foundational models with centralized knowledge and sentiment analysis. It also ships an admin layer with BI metrics, recurring topics, unanswered questions, and feedback, so the assistant improves from real usage instead of guesswork.",
    fileUrl: "/certificates/tesis-asistente-virtual-foundational-models.pdf",
  },
  {
    title: "Software design and development · AcrediPUCP",
    issuer: "PUCP · Faculty of Science and Engineering",
    date: "Aug 2024",
    category: "Engineering",
    description:
      "Official constancia for ten months (Oct 2023 – Jul 2024) designing and developing the system that manages competency measurements and improvement plans for the Faculty's degree programs, under the supervision of Dr. Luis Flores García.",
    fileUrl: "/certificates/constancia-desarrollo-acredipucp.pdf",
  },
  {
    title: "Microsoft Power BI · Advanced",
    issuer: "Levo Learning Center · Microsoft Learning Partner",
    date: "Mar 2023",
    category: "AI & Data",
    description:
      "Advanced specialization course, 16 theory-and-practice hours. Power BI is a recurring piece of my consulting work: turning scattered operational data into dashboards that a business team can actually decide with.",
    fileUrl: "/certificates/power-bi-avanzado.pdf",
  },
  {
    title: "Microsoft Power BI · Basic and Intermediate",
    issuer: "Levo Learning Center · Microsoft Learning Partner",
    date: "Mar 2023",
    category: "AI & Data",
    description:
      "The foundational track of the same specialization, 16 theory-and-practice hours covering modeling, transformation, and reporting fundamentals before moving into the advanced level.",
    fileUrl: "/certificates/power-bi-basico-intermedio.pdf",
  },
  {
    title: "Innovative Solutions Development Program",
    issuer: "PUCP · Centro de Innovación y Desarrollo Emprendedor",
    date: "Apr 2024",
    category: "Innovation",
    description:
      "24-hour program completed with a 17/20 grade, covering innovation opportunity discovery, customer segments, value proposition, business model validation, MVP, and product-market fit. This is the method I applied directly to Ucarpool.",
    fileUrl: "/certificates/desarrollo-soluciones-innovadoras.pdf",
  },
  {
    title: "Bootcamp Sediprano · Organizing team",
    issuer: "Sedipro PUCP · Faculty of Science and Engineering",
    date: "Jun 2024",
    category: "Leadership",
    description:
      "Part of the organizing team for a month-long project management bootcamp (May 2024) built around the Sedipro Core Lite 2.0 framework, covering tools and stages across the full project lifecycle.",
    fileUrl: "/certificates/sedipro-bootcamp-sediprano.pdf",
  },
  {
    title: "Hult Prize at PUCP",
    issuer: "Hult Prize Foundation",
    date: "Mar 2023",
    category: "Innovation",
    description:
      "Volunteer at the PUCP edition of the Hult Prize, the global social-enterprise competition. A close look at how early-stage teams pitch, validate, and defend impact-driven business models.",
    fileUrl: "/certificates/hult-prize-pucp.pdf",
  },
  {
    title: "Infosoft 2021 · Organizing committee",
    issuer: "PUCP · Faculty of Science and Engineering",
    date: "Nov 2021",
    category: "Leadership",
    description:
      "Member of the organizing committee for Infosoft 2021, the Computer Engineering program's flagship event, held across three days in November 2021.",
    fileUrl: "/certificates/infosoft-2021.pdf",
  },
  {
    title: "Public Relations · Sedipro PUCP",
    issuer: "PUCP · Faculty of Science and Engineering",
    date: "2021",
    category: "Leadership",
    description:
      "Constancia signed by the Dean for my role in the Public Relations area of Sedipro PUCP (March – December 2021), where I built alliances with external organizations and coordinated a 10-person team.",
    fileUrl: "/certificates/sedipro-relaciones-publicas-2021.pdf",
  },
  {
    title: "Desafíate PUCP · Monitor",
    issuer: "ADEIN · Industrial Engineering Students Association",
    date: "2020",
    category: "Innovation",
    description:
      "Monitor for Desafíate PUCP, a university innovation-solutions competition, during the second semester of 2020. My first structured exposure to guiding teams from problem framing to a defendable solution.",
    fileUrl: "/certificates/desafiate-pucp-adein.pdf",
  },
  {
    title: "Desafíate PUCP · Representative",
    issuer: "Municipalidad de Lima",
    date: "Dec 2020",
    category: "Innovation",
    description:
      "Recognition from the Municipality of Lima for participating as a representative in the Desafíate PUCP innovation competition during the second semester of 2020.",
    fileUrl: "/certificates/desafiate-pucp-municipalidad-lima.pdf",
  },
];

// "Tools" rows of the How I build section.
export const skillGroups = [
  {
    title: "AI & automation",
    description: "How I turn models and scripts into working business outcomes.",
    items: [
      "Claude",
      "Claude Code",
      "ChatGPT",
      "Codex",
      "LLM API integration",
      "MCP",
      "IBM watsonx",
      "Workflow automation",
      "Process optimization",
      "Scripting",
    ],
  },
  {
    title: "Cybersecurity",
    description:
      "Vendor platforms I demo, run PoCs on, and design architectures around.",
    items: [
      "Palo Alto Networks",
      "BeyondTrust",
      "Proofpoint",
      "Netskope",
      "Trellix",
      "Guardium",
      "Security architecture",
    ],
  },
  {
    title: "Languages",
    description: "Core tools I use to move from idea to implementation.",
    items: ["TypeScript", "JavaScript", "Python", "C++"],
  },
  {
    title: "Frontend",
    description: "Interfaces, interaction, and polished web and mobile delivery.",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Framer Motion",
      "Bootstrap",
      "HTML/CSS",
    ],
  },
  {
    title: "Backend & data",
    description: "APIs, databases, and integration-oriented thinking.",
    items: [
      "Node.js",
      "REST API design",
      "GraphQL",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Oracle",
      "SingleStore",
    ],
  },
  {
    title: "Enterprise platforms",
    description: "Platforms I use in consulting, demos, and solution design.",
    items: ["IBM Instana", "API Connect", "webMethods", "Power BI", "Git/GitHub", "Vite"],
  },
] as const;

// Experience, in the order it is shown. `id` is the anchor the carousel links to.
// Wrap a figure in <b>…</b> inside `points` to highlight it.
export const experiencesData = [
  {
    id: "exp-ingram-micro",
    org: "Ingram Micro",
    location: "Peru",
    about: "World's largest distributor of IT products and services.",
    roles: [
      { title: "Pre-Sales Technical Consultant, Cybersecurity", date: "Jul 2026 to Present" },
      { title: "Pre-Sales Technical Consultant, IBM Specialist", date: "Aug 2025 to Jun 2026" },
    ],
    points: [
      "Design multi-vendor security architectures with <b>Palo Alto Networks, BeyondTrust, Proofpoint and Netskope</b>, matched to each client's risk and compliance requirements.",
      "Deliver demos and proofs of concept in real-world scenarios, and run technical sessions with partners to generate and qualify opportunities.",
      "As IBM specialist, technical advisor to <b>20+ partners and enterprise clients</b>, including Peru's largest banks and government agencies, across AI, automation, security, integration and observability.",
      "Delivered <b>100+ demos and POCs</b>, plus workshops built on real customer use cases, owning solution design and architecture guidance through the presales cycle.",
    ],
    tags: ["Cybersecurity", "Presales", "Solution architecture", "AI", "Automation"],
  },
  {
    id: "exp-ibm",
    org: "IBM",
    location: "Global teams",
    about: "Multinational provider of hybrid cloud, AI, consulting and infrastructure solutions.",
    roles: [{ title: "Professional Intern, Data & AI", date: "Nov 2023 to Jul 2025" }],
    points: [
      "Built demos, proofs of concept and technical workshops for AI, big data, cloud and security solutions. <b>Around 70%</b> of the ones presented to clients converted to a sale.",
      "Worked remotely with <b>6 international teams across 5+ countries</b> on 10 projects, in English and mostly async.",
      "Strengthened the bridge between technical potential and commercial adoption for engineering and sales teams.",
    ],
    tags: ["Data & AI", "Demos", "Cloud", "Remote"],
  },
  {
    id: "exp-bbva",
    org: "BBVA",
    location: "Peru",
    about: "One of the largest retail, wholesale and investment banks in the region.",
    roles: [{ title: "Infrastructure & Operations Intern", date: "Jul 2022 to Jul 2023" }],
    points: [
      "Automated internal processes and cut implementation time by <b>80%</b>.",
      "Built reporting dashboards and integrated internal databases to speed up monthly reporting.",
      "Resolved cloud infrastructure tickets for internal users across the bank, with an SLA <b>above 90%</b>.",
    ],
    tags: ["Automation", "Cloud ops", "Dashboards", "Banking"],
  },
  {
    id: "exp-sedipro-pucp",
    org: "Sedipro PUCP",
    location: "Project management student organization",
    about: "Student organization of the Faculty of Science and Engineering focused on project management.",
    roles: [{ title: "Public Relations Coordinator", date: "Mar to Dec 2021" }],
    points: [
      "Built alliances with external organizations and coordinated a <b>10-person</b> public relations team.",
      "Helped manage CONEGP 2021, a national virtual event with <b>700+ registered participants</b> during the pandemic.",
      "Co-managed events with 80+ in-person attendees.",
    ],
    tags: ["Leadership", "Partnerships", "Events"],
  },
] as const;

// Awards-style list. `id` is optional and lets carousel cards link to a row.
export const milestonesData = [
  {
    id: "ms-title",
    year: "2026",
    title: "Professional title: Computer Engineer, PUCP.",
    detail:
      "Earned through the thesis modality with a virtual assistant built on foundational models. Approved on 26 Aug 2026.",
  },
  {
    id: "ms-ingram",
    year: "2025–26",
    title: "100+ demos and POCs",
    detail: "for 20+ partners, banks and government agencies at Ingram Micro.",
  },
  {
    id: "ms-ucarpool",
    year: "2024",
    title: "Top 100 at Jump Chile 2024 with Ucarpool,",
    detail:
      "plus recognition at PCI 2024 and CAP 2024, 11,000 USD raised and a sponsored innovation trip to Chile.",
  },
  {
    id: "ms-ibm",
    year: "2023–25",
    title: "~70% demo-to-sale conversion at IBM,",
    detail: "working with 6 international teams across 5+ countries.",
  },
  {
    id: "ms-ai",
    year: "2024",
    title: "Concentration in Artificial Intelligence, PUCP.",
    detail: "Machine Learning, Deep Learning, Advanced Data Mining and Intelligent Systems.",
  },
  {
    id: "ms-bachelor",
    year: "2024",
    title: "B.S. in Computer Engineering, PUCP.",
    detail: "Peru's number one university.",
  },
  {
    id: "ms-exchange",
    year: "2022",
    title: "Exchange program at Åbo Akademi University, Finland,",
    detail: "studying Computer Engineering.",
  },
  {
    id: "ms-conegp",
    year: "2021",
    title: "Helped run CONEGP 2021,",
    detail: "a national virtual event with 700+ registered participants.",
  },
] as const;
