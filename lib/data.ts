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

export const introStats = [
  { value: "700+", label: "registrations coordinated for a national virtual event during the pandemic" },
  { value: "10", label: "people led in public relations and event execution teams" },
  { value: "3", label: "startup and innovation programs where Ucarpool stood out or won recognition" },
] as const;

export const profilePillars = [
  {
    title: "AI and automation focus",
    items: [
      "Technical presales around automation, AI, integration, observability, and enterprise platforms",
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
      "Currently leading Ucarpool, a university-focused carpooling startup recognized in PCI 2024, CAP 2024, and Jump Chile",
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
  },
  {
    title: "Ucarpool",
    eyebrow: "Mobility startup",
    description:
      "Leading a university-focused carpooling startup, shaping the product vision, technical direction, partnerships, and team coordination around a real mobility pain point.",
    impact:
      "The project earned recognition in PCI 2024 and CAP 2024 at PUCP, and also reached the top 100 in Jump Chile, validating both the concept and the execution behind it.",
    spotlight:
      "Built around a real campus mobility problem, with product strategy, startup execution, and technical direction all moving together.",
    role: "Founder, PM, and technical lead",
    stack: ["React Native", "Node.js", "Google APIs", "Product Strategy"],
    overview:
      "Ucarpool started from a simple but high-friction problem: students with similar routes still moved independently, losing time, money, and convenience. I led the initiative from the product side and the technical side, shaping the concept, narrative, prototype direction, and the startup momentum around it.",
    contributions: [
      "Defined the product vision, user value proposition, and the roadmap for validating the idea inside the university context.",
      "Coordinated technical decisions, team execution, and external storytelling for programs, recognitions, and startup opportunities.",
      "Connected the solution to practical mobility behavior instead of treating it as just another app idea without adoption logic.",
    ],
    outcomes: [
      "Recognized in PCI 2024 and CAP 2024 at PUCP.",
      "Reached the top 100 in Jump Chile, helping validate the concept beyond a local classroom setting.",
      "Strengthened my experience combining founder mindset, product thinking, and technical leadership in one initiative.",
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
  },
  {
    title: "Qarta",
    eyebrow: "Commerce experience",
    description:
      "Designed and developed a digital commerce concept that connects people with local businesses through chat, rewards, and discovery.",
    impact:
      "Framed the product around engagement loops, lightweight communication, and repeat-purchase incentives instead of a traditional catalog-only experience.",
    spotlight:
      "A commerce concept centered on conversation, loyalty, and discovery instead of static browsing alone.",
    role: "Product-minded full-stack builder",
    stack: ["React", "Next.js", "SQL", "Tailwind", "Framer Motion"],
    overview:
      "Qarta explored how local commerce could feel more dynamic and relationship-driven. Instead of building a generic catalog experience, the product concept focused on helping people discover nearby businesses through chat, rewards, and repeat-engagement mechanics.",
    contributions: [
      "Designed the overall product concept with an emphasis on user engagement loops and lightweight merchant-customer interaction.",
      "Developed the web experience and shaped the interface around a more conversational commerce flow.",
      "Used product framing to differentiate the solution from a standard listing marketplace or coupon-only approach.",
    ],
    outcomes: [
      "Created a stronger identity for the concept through clearer positioning and interaction design.",
      "Explored retention-oriented mechanics that could support repeat usage and merchant value.",
      "Served as a practical exercise in combining product strategy, frontend execution, and business-model thinking.",
    ],
    gallery: [
      {
        imageUrl: qarta,
        alt: "Qarta main preview",
      },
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
  },
] as const;

export const certificatesData = [
  {
    title: "IBM AI & Automation Foundations",
    issuer: "Example placeholder document",
    date: "2025",
    description:
      "Sample slot for a technical certificate related to AI, automation, or enterprise tooling. You can later replace this PDF with the final official file while keeping the same layout and metadata structure.",
    fileUrl: "/certificates/ibm-ai-automation-foundations.pdf",
  },
  {
    title: "Product Innovation Recognition",
    issuer: "Example placeholder document",
    date: "2024",
    description:
      "Useful for awards, innovation programs, hackathons, or acceleration recognitions where you want a quick preview and a short explanation of why the achievement matters.",
    fileUrl: "/certificates/product-innovation-recognition.pdf",
  },
  {
    title: "Advanced Web Development Course",
    issuer: "Example placeholder document",
    date: "2023",
    description:
      "Designed for course certificates, workshops, or constancias. The card keeps the PDF visible without opening it first and lets visitors download the document directly when they click.",
    fileUrl: "/certificates/advanced-web-development-course.pdf",
  },
] as const;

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
    title: "Enterprise toolkit",
    description: "Platforms I use in consulting, demos, and solution design.",
    items: ["watsonx", "Instana", "Guardium", "API Connect", "webMethods", "Power BI", "Anthropic tools"],
  },
] as const;

export const experiencesData = [
  {
    title: "Pre-Sales Technical Consultant - IBM Specialist",
    location: "Ingram Micro, Peru",
    description:
      "Supporting partners and enterprise clients in IBM-related initiatives across AI, automation, security, integration, and observability. My role combines technical discovery, demos, workshops, and solution guidance while I continue deepening my focus on AI adoption and automation use cases.",
    icon: React.createElement(CgWorkAlt),
    date: "Aug 2025 - Present",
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
