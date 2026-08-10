import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import acredipucp from "@/public/acredipucp.png";
import acredipucp1 from "@/public/Acredipucp1.png";
import acredipucp2 from "@/public/Acredipucp2.png";
import acredipucp3 from "@/public/Acredipucp3.png";
import ucarpool from "@/public/ucarpool.jpeg";
import ucarpool1 from "@/public/ucarpool1.png";
import ucarpool2 from "@/public/ucarpool2.png";
import ucarpool3 from "@/public/ucarpool3.png";
import qarta from "@/public/qarta.png";
import qarta1 from "@/public/qarta1.jpg";
import qarta2 from "@/public/qarta2.jpg";
import qarta3 from "@/public/qarta3.jpg";
import qartaWebHero from "@/public/qarta-web-hero.png";
import qartaWebFunciones from "@/public/qarta-web-funciones.png";
import qartaWebContacto from "@/public/qarta-web-contacto.png";
import qartaWebLogo from "@/public/qarta-web-logo.png";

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
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Certificates",
    hash: "#certificates",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

// Every piece of prose rendered on the page lives here so the components and the
// chatbot's knowledge base read from the same source.
export const siteSections = {
  home: {
    kicker: "AI and automation / technical presales / startup leadership",
    badges: ["based in Peru", "enterprise + startup perspective"],
    headline: [
      { text: "I connect", tone: "default" },
      { text: " AI, automation, ", tone: "accent" },
      { text: "and", tone: "default" },
      { text: " product leadership ", tone: "olive" },
      { text: "into work that creates real momentum.", tone: "default" },
    ],
    intro:
      "I'm Fernando, a computer engineer working in technical presales, currently focused on cybersecurity: demos, proofs of concept, and security architectures across Palo Alto Networks, BeyondTrust, Proofpoint, and Netskope. I came into it from AI and automation, and I keep building a strong point of view around foundational models, RAG systems, and user-centered solution design. I also lead teams, partnerships, events, and startup initiatives when the opportunity calls for it.",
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
    kicker: "About",
    heading: "Part consultant. Part builder.",
    paragraphs: [
      "My profile blends technical depth with leadership and execution. As a computer engineer, I currently work in technical presales, focusing on automation and AI tools while helping translate complex technologies into demos, workshops, and solutions that make sense for real clients.",
      "That technical side is only part of the story. I've also led university teams, built strategic alliances, coordinated large-scale events, and now drive a startup for university mobility. I enjoy being the person who can understand the system, explain the opportunity, and mobilize people around it. Experiences in Chile and Finland also gave me a closer look at how innovation teams work in different contexts.",
    ],
  },
  projects: {
    kicker: "Selected work",
    heading: "Projects with product thinking behind them.",
    intro:
      "Inspired by case-study style portfolios, this section highlights not just what I built, but the role I played, the product angle I pushed, and the type of problem each project was trying to solve.",
  },
  certificates: {
    kicker: "Credentials",
    heading: "Certificates, awards, and learning milestones.",
    intro:
      "Academic degrees, AI and data specializations, engineering work, and leadership constancias, ordered by how much each one shapes the work I do today. Every card previews the original PDF and downloads it with one click.",
  },
  skills: {
    kicker: "Capabilities",
    heading: "The stack behind the delivery.",
    intro:
      "Instead of listing everything as one long cloud, I grouped the tools around how I actually use them: building interfaces, shaping systems, and supporting enterprise solution work.",
  },
  experience: {
    kicker: "Experience",
    heading: "A path shaped by enterprise technology.",
    intro:
      "My career has grown through consulting, support, demos, operations, and product-oriented execution. Each step strengthened the way I connect technical detail with real user and business needs.",
  },
  contact: {
    kicker: "Contact",
    heading: "Let's build something useful.",
    intro:
      "If you're exploring AI, automation, enterprise demos, product ideas, or a technically grounded web experience, I'd be happy to connect.",
    email: "fer.vergaraguzman@gmail.com",
    linkedin: "https://www.linkedin.com/in/fernando-abel-vergara-guzman",
    github: "https://github.com/FernadoVG",
  },
  footer: {
    name: "Fernando Vergara",
    tagline: "AI, automation, consulting, and digital product execution.",
    builtWith:
      "Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, React Email, and a redesigned visual system inspired by editorial portfolio storytelling.",
  },
} as const;

export const introStats = [
  { value: "30", label: "technical demos delivered for partners and enterprise clients" },
  { value: "5", label: "proofs of concept led from scoping through client presentation" },
  { value: "1,400", label: "users onboarded in three weeks during the Ucarpool campus pilot" },
] as const;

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
      "Built a thesis project around a RAG assistant with an admin layer for BI analysis, sentiment signals, recurring topics, and end-user feedback",
      "Comfortable moving from prototype to product thinking through web apps, automation flows, and solution demos",
      "Able to connect technical implementation with analytics and decision-making instead of treating AI as a one-off feature",
    ],
  },
  {
    title: "Leadership and momentum",
    items: [
      "Led public relations initiatives and strategic alliances for Sedipro PUCP while coordinating a 10-person team",
      "Co-managed events with 80+ in-person attendees and helped run CONEGP 2021, a national virtual event with 700+ registered participants",
      "Currently leading Ucarpool, which went live as a campus pilot and reached 1,400 registered users in three weeks with an NPS of 41, after recognition in PCI 2024, CAP 2024, and Jump Chile",
    ],
  },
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
    title: "AcrediPUCP",
    eyebrow: "Academic platform",
    description:
      "Frontend delivery for a university accreditation platform used to coordinate evidence, process visibility, and faculty workflows across PUCP.",
    impact:
      "Balanced institutional complexity with a practical interface that helped different faculties move through accreditation tasks with less friction.",
    spotlight:
      "Turned a process-heavy academic workflow into a clearer digital experience for faculty and administrative teams.",
    role: "Frontend developer",
    stack: ["React", "Node.js", "MySQL", "Bootstrap", "AWS"],
    overview:
      "AcrediPUCP was built to support accreditation efforts that involved a lot of documentation, coordination, and status tracking across university stakeholders. My focus was on creating a frontend experience that made dense institutional processes feel more understandable and operationally manageable.",
    contributions: [
      "Designed and implemented interface flows that made evidence submission, review, and tracking easier to follow across different user profiles.",
      "Worked with the existing platform structure to reduce friction in how faculties navigated tasks, deadlines, and required materials.",
      "Focused on clarity, consistency, and usability so the product could support process execution rather than add another layer of confusion.",
    ],
    outcomes: [
      "Improved visibility into accreditation workstreams that were previously difficult to follow.",
      "Helped translate institutional complexity into a more practical and approachable digital workflow.",
      "Created a stronger user experience foundation for a platform with many stakeholders and dependencies.",
      "Live and in use by the Faculty of Science and Engineering at acredita.inf.pucp.edu.pe.",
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
  {
    title: "Ucarpool",
    eyebrow: "Mobility startup",
    description:
      "Leading a university-focused carpooling startup, shaping the product vision, technical direction, partnerships, and team coordination around a real mobility pain point. Now live as a campus pilot.",
    impact:
      "The pilot launched at the university and reached 1,400 registered users in three weeks, 200 drivers and 1,200 passengers, with an NPS of 41. That came on top of recognition in PCI 2024 and CAP 2024 at PUCP and a top 100 spot in Jump Chile.",
    spotlight:
      "Built around a real campus mobility problem, and validated with a live pilot instead of staying at the pitch stage.",
    role: "Founder, PM, and technical lead",
    stack: ["React Native", "Node.js", "Google APIs", "Product Strategy"],
    overview:
      "Ucarpool started from a simple but high-friction problem: students with similar routes still moved independently, losing time, money, and convenience. I led the initiative from the product side and the technical side, shaping the concept, narrative, prototype direction, and the startup momentum around it, all the way to a live pilot on campus.",
    contributions: [
      "Defined the product vision, user value proposition, and the roadmap for validating the idea inside the university context.",
      "Coordinated technical decisions, team execution, and external storytelling for programs, recognitions, and startup opportunities.",
      "Took the product from concept to a real campus pilot, covering onboarding for both sides of the marketplace and measuring satisfaction with NPS.",
      "Connected the solution to practical mobility behavior instead of treating it as just another app idea without adoption logic.",
    ],
    outcomes: [
      "1,400 registered users in the first three weeks of the pilot: 200 drivers and 1,200 passengers.",
      "NPS of 41 from pilot users, indicating real satisfaction rather than one-time curiosity.",
      "Recognized in PCI 2024 and CAP 2024 at PUCP.",
      "Reached the top 100 in Jump Chile, helping validate the concept beyond a local classroom setting.",
      "Strengthened my experience combining founder mindset, product thinking, and technical leadership in one initiative.",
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
    imageUrl: ucarpool,
    imageFit: "cover",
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
    stack: ["TypeScript", "Next.js", "UI design", "Web animation", "Responsive layout"],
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
    title: "B.S. in Computer Engineering",
    issuer: "Pontificia Universidad Católica del Perú",
    date: "Apr 2025",
    category: "Academic",
    description:
      "Bachelor's degree in Science with a mention in Computer Engineering, granted by PUCP in the name of the nation. This is the academic foundation behind everything else in this gallery: software engineering, systems, data, and the engineering judgement I bring to technical presales.",
    fileUrl: "/certificates/bachiller-ingenieria-informatica.pdf",
  },
  {
    title: "Concentration in Artificial Intelligence",
    issuer: "PUCP · Faculty of Science and Engineering",
    date: "Dec 2025",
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

export const skillGroups = [
  {
    title: "Languages",
    description: "Core tools I use to move from idea to implementation.",
    items: ["Python", "JavaScript", "TypeScript", "C++"],
  },
  {
    title: "Frontend",
    description: "Interfaces, interaction, and polished web delivery.",
    items: ["React", "Next.js", "HTML/CSS", "Tailwind", "Bootstrap"],
  },
  {
    title: "Backend & data",
    description: "APIs, databases, and integration-oriented thinking.",
    items: ["Node.js", "GraphQL", "MongoDB", "MySQL", "PostgreSQL", "SingleStoreDB"],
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
      "Guardium",
      "Security architecture",
    ],
  },
  {
    title: "Enterprise toolkit",
    description: "Platforms I use in consulting, demos, and solution design.",
    items: ["watsonx", "Instana", "Guardium", "API Connect", "webMethods", "Power BI", "Anthropic tools"],
  },
] as const;

export const experiencesData = [
  {
    title: "Pre-Sales Consultant - Cybersecurity",
    location: "Ingram Micro, Peru",
    description:
      "Technical presales for the cybersecurity portfolio, working across Palo Alto Networks, BeyondTrust, Proofpoint, and Netskope. I run demos and proofs of concept, and design and propose security architectures that push each vendor's capabilities against the client's real threat surface. I also meet with partners to build pipeline and turn technical conversations into concrete client opportunities.",
    icon: React.createElement(CgWorkAlt),
    date: "Jul 2026 - Present",
  },
  {
    title: "Pre-Sales Technical Consultant - IBM Specialist",
    location: "Ingram Micro, Peru",
    description:
      "Supported partners and enterprise clients in IBM-related initiatives across AI, automation, security, integration, and observability. I delivered 30 technical demos and led 5 proofs of concept, combining technical discovery, workshops, and solution guidance around AI adoption and automation use cases.",
    icon: React.createElement(CgWorkAlt),
    date: "Aug 2025 - Jun 2026",
  },
  {
    title: "Professional Intern - Data & AI Technician",
    location: "IBM, Global Teams",
    description:
      "Supported technical initiatives across Big Data, AI, cybersecurity, and cloud solutions. Built demos, workshops, and proof-of-concept assets for engineering and sales teams, strengthening the bridge between technical potential and commercial adoption.",
    icon: React.createElement(CgWorkAlt),
    date: "Nov 2023 - Jul 2025",
  },
  {
    title: "Public Relations Coordinator - Sedipro PUCP",
    location: "Project management student organization",
    description:
      "Built alliances with external organizations, coordinated a 10-person public relations team, and helped execute events with strong attendance. One of the biggest milestones was helping manage CONEGP 2021, a national virtual event with more than 700 registered participants during the pandemic.",
    icon: React.createElement(CgWorkAlt),
    date: "University leadership stage",
  },
  {
    title: "Infrastructure & Operations Intern",
    location: "BBVA, Peru",
    description:
      "Worked on cloud and operations support, solved internal infrastructure requests, built reporting dashboards, and automated workflows that significantly reduced manual implementation time.",
    icon: React.createElement(CgWorkAlt),
    date: "Jul 2022 - Jul 2023",
  },
  {
    title: "B.S. in Computer Engineering",
    location: "Pontifical Catholic University of Peru (PUCP)",
    description:
      "Built a foundation in software engineering, systems, and data while working on practical web, automation, and product-oriented academic projects.",
    icon: React.createElement(LuGraduationCap),
    date: "Graduated 2024",
  },
] as const;
