import "server-only";

import {
  blogPostsData,
  brandsData,
  capabilities,
  certificatesData,
  experiencesData,
  introStats,
  knowledgeAreas,
  links,
  milestonesData,
  profilePillars,
  projectsData,
  siteSections,
  skillGroups,
} from "@/lib/data";
import { cvText } from "@/lib/rag/cvText";

export type KnowledgeChunk = {
  id: string;
  title: string;
  category: string;
  content: string;
  keywords: string[];
};

const TOKEN_SYNONYMS: Record<string, string[]> = {
  fernando: ["fer", "vergara"],
  about: ["sobre", "acerca"],
  personality: ["personalidad", "yourself", "yourself?", "describe", "self", "persona"],
  experience: ["experiencia", "trayectoria", "career", "work"],
  skills: ["habilidades", "stack", "tecnologias", "tecnologías"],
  projects: ["proyectos", "project", "portfolio", "portafolio"],
  certificates: ["certificados", "constancias", "awards", "premios", "courses", "cursos"],
  blog: ["ideas", "posts", "publicaciones", "comentarios", "reflexiones"],
  education: ["educacion", "educación", "estudios", "university", "universidad"],
  degree: [
    "bachiller",
    "grado",
    "titulo",
    "título",
    "titulado",
    "pucp",
    "graduated",
    "graduado",
    "ingeniero",
    "engineer",
    "licensed",
    "diploma",
  ],
  milestones: ["logros", "achievements", "recognitions", "reconocimientos", "proud", "orgulloso", "hitos"],
  thesis: ["tesis", "tesista", "xpostem", "asistente", "assistant", "chatbot"],
  focus: ["enfoque", "current", "actual", "priorities", "prioridades"],
  cybersecurity: [
    "ciberseguridad",
    "seguridad",
    "security",
    "cyber",
    "paloalto",
    "beyondtrust",
    "proofpoint",
    "netskope",
    "trellix",
    "firewall",
    "architectures",
    "arquitecturas",
  ],
  demos: ["demo", "poc", "pocs", "proof", "prueba", "pruebas", "concept", "concepto"],
  website: ["site", "sitio", "web", "page", "pagina", "página", "section", "seccion", "sección"],
  contact: ["contacto", "email", "correo", "linkedin", "github"],
  startup: ["emprendimiento", "founder", "ucrapool", "ucarpool"],
  techomento: [
    "tiktok",
    "instagram",
    "reels",
    "videos",
    "video",
    "contenido",
    "content",
    "creator",
    "creador",
    "canal",
    "channel",
    "redes",
  ],
  ai: ["artificial", "inteligencia", "claude", "chatgpt", "codex", "llm", "anthropic", "openai"],
  automation: ["automatizacion", "automatización"],
  presales: ["pre-sales", "preventa", "technical", "consulting", "consultoria", "consultoría"],
  cv: ["resume", "curriculum", "currículum", "hoja", "vida"],
  hobbies: ["hobby", "hobbie", "interests", "intereses", "likes", "gustos"],
};

const STOP_WORDS = new Set([
  "a",
  "about",
  "al",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "con",
  "de",
  "del",
  "el",
  "en",
  "for",
  "from",
  "how",
  "i",
  "is",
  "la",
  "las",
  "los",
  "me",
  "mi",
  "my",
  "of",
  "on",
  "or",
  "para",
  "por",
  "que",
  "se",
  "sobre",
  "su",
  "the",
  "to",
  "un",
  "una",
  "what",
  "who",
  "y",
]);

let cachedKnowledgePromise: Promise<KnowledgeChunk[]> | null = null;

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function tokenize(value: string) {
  return normalizeText(value)
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function expandTokens(tokens: string[]) {
  const expanded = new Set(tokens);

  for (const token of tokens) {
    const related = TOKEN_SYNONYMS[token];
    if (related) {
      for (const alias of related) {
        expanded.add(alias);
      }
    }

    for (const [key, aliases] of Object.entries(TOKEN_SYNONYMS)) {
      if (aliases.includes(token)) {
        expanded.add(key);
        for (const alias of aliases) {
          expanded.add(alias);
        }
      }
    }
  }

  return [...expanded];
}

// Headings mark italic words with *asterisks*; the chatbot only needs the words.
function stripEmphasis(value: string) {
  return value.replace(/\*/g, "");
}

// Experience points may carry <b> highlights for the page.
function stripTags(value: string) {
  return value.replace(/<[^>]+>/g, "");
}

function makeChunk(
  id: string,
  title: string,
  category: string,
  sections: Array<string | null | undefined>,
  keywords: string[] = [],
): KnowledgeChunk {
  const content = sections.filter(Boolean).join("\n");
  return {
    id,
    title,
    category,
    content,
    keywords,
  };
}

function chunkLongText(prefix: string, title: string, category: string, text: string) {
  const normalized = text.replace(/\s+/g, " ").trim();
  const paragraphSize = 850;
  const chunks: KnowledgeChunk[] = [];

  for (let start = 0; start < normalized.length; start += paragraphSize) {
    const slice = normalized.slice(start, start + paragraphSize);
    chunks.push(
      makeChunk(
        `${prefix}-${chunks.length + 1}`,
        `${title} ${chunks.length + 1}`,
        category,
        [
          `Title/Titulo: ${title}`,
          `Category/Categoria: ${category}`,
          slice,
        ],
        [title, category, "cv", "resume", "curriculum"],
      ),
    );
  }

  return chunks;
}

async function buildKnowledgeBase() {
  const chunks: KnowledgeChunk[] = [];

  chunks.push(
    makeChunk("identity", "Fernando overview", "about", [
      "Category/Categoria: About / Sobre Fernando",
      "Fernando Vergara is a Computer Engineer (professional title, Ingeniero Informatico, PUCP, 2026) based in Peru.",
      "Fernando works in technical presales with a focus on AI, automation, enterprise demos, and digital product execution.",
      "He also leads startup, partnerships, events, and product-oriented initiatives.",
      "Contact/Contacto: fer.vergaraguzman@gmail.com, LinkedIn: fernando-abel-vergara-guzman, GitHub: FernadoVG.",
    ], ["fernando", "about", "contact", "email", "linkedin", "github", "peru"]),
  );

  chunks.push(
    makeChunk("persona", "Fernando personality", "persona", [
      "Category/Categoria: Personality / Personalidad",
      "Fernando is a very happy, empathetic, creative, proactive, detail-oriented, and innovative person.",
      "He is also analytical in many situations and likes balancing warmth with thoughtful reasoning.",
      "He enjoys art, music, and dancing.",
      "His hobbies include playing ping pong and football.",
      "When speaking as Fernando, the tone should feel human, upbeat, kind, emotionally intelligent, and natural rather than robotic.",
      "Default communication style for the portfolio chatbot should be in English unless the user explicitly asks for Spanish.",
    ], [
      "personality",
      "persona",
      "empathetic",
      "creative",
      "innovative",
      "proactive",
      "analytical",
      "art",
      "music",
      "dancing",
      "ping pong",
      "football",
      "hobbies",
    ]),
  );

  // Everything the visitor can actually read on the page, section by section.
  const {
    home,
    about,
    brands,
    projects,
    certificates,
    skills,
    experience,
    milestones,
    contact,
    footer,
  } = siteSections;

  chunks.push(
    makeChunk("site-navigation", "Portfolio sections", "website", [
      "Category/Categoria: Website navigation / Navegacion del portafolio",
      `Sections/Secciones: ${links.map((link) => link.name).join(", ")}`,
      "These are the sections a visitor can browse on fernando's portfolio site.",
    ], ["website", "portfolio", "portafolio", "sections", "secciones", "navigation", "menu"]),
  );

  chunks.push(
    makeChunk("site-home", "Home section", "website", [
      "Category/Categoria: Website home / Seccion de inicio",
      ...home.navMeta.map((meta) => `${meta.label}: ${meta.value}`),
      `Headline/Titular: ${stripEmphasis(home.titleLines.join(" "))}`,
      `Description/Descripcion: ${home.description}`,
      `Intro/Introduccion: ${home.intro}`,
    ], ["home", "inicio", "headline", "intro", "website", "portfolio"]),
  );

  chunks.push(
    makeChunk("site-current-focus", "Current focus", "website", [
      "Category/Categoria: Current focus / Enfoque actual",
      `Current focus/Enfoque actual: ${home.currentFocus.statement}`,
      ...home.currentFocus.highlights.map(
        (highlight) => `${highlight.label}: ${highlight.value}`,
      ),
    ], [
      "focus",
      "enfoque",
      "current",
      "actual",
      "priorities",
      "prioridades",
      ...home.currentFocus.highlights.map((highlight) => highlight.value),
    ]),
  );

  chunks.push(
    makeChunk("site-about", "About section", "website", [
      "Category/Categoria: Website about / Seccion sobre mi",
      `Statement/Declaracion: ${stripEmphasis(about.statement)}`,
      ...about.paragraphs,
    ], ["about", "sobre", "profile", "perfil", "website", "consultant", "builder"]),
  );

  chunks.push(
    makeChunk("site-projects", "Projects section intro", "website", [
      "Category/Categoria: Website projects / Seccion de proyectos",
      `Heading/Titulo: ${stripEmphasis(projects.heading)}`,
      projects.intro,
      `Projects listed/Proyectos listados: ${projectsData
        .map((project) => project.title)
        .join(", ")}`,
    ], ["projects", "proyectos", "website", "selected work", "case study"]),
  );

  chunks.push(
    makeChunk("site-certificates", "Certificates section intro", "website", [
      "Category/Categoria: Website certificates / Seccion de certificados",
      `Heading/Titulo: ${stripEmphasis(certificates.heading)}`,
      certificates.intro,
      `Total certificates/Total de certificados: ${certificatesData.length}`,
      `Certificates listed/Certificados listados: ${certificatesData
        .map((certificate) => certificate.title)
        .join(", ")}`,
    ], ["certificates", "certificados", "credentials", "website", "gallery"]),
  );

  chunks.push(
    makeChunk("site-skills", "Skills section intro", "website", [
      "Category/Categoria: Website skills / Seccion de habilidades",
      `Heading/Titulo: ${stripEmphasis(skills.heading)}`,
      skills.intro,
      `Skills/Habilidades: ${capabilities.join("; ")}`,
      `Knowledge/Conocimientos: ${knowledgeAreas.join("; ")}`,
      `Tool groups/Grupos de herramientas: ${skillGroups.map((group) => group.title).join(", ")}`,
    ], ["skills", "habilidades", "capabilities", "stack", "website"]),
  );

  chunks.push(
    makeChunk("site-experience", "Experience section intro", "website", [
      "Category/Categoria: Website experience / Seccion de experiencia",
      `Heading/Titulo: ${stripEmphasis(experience.heading)}`,
      experience.intro,
      `Roles listed/Roles listados: ${experiencesData
        .flatMap((item) => item.roles.map((role) => `${role.title} at ${item.org} (${role.date})`))
        .join("; ")}`,
    ], ["experience", "experiencia", "career", "trayectoria", "website"]),
  );

  chunks.push(
    makeChunk("site-milestones", "Milestones and recognitions", "website", [
      "Category/Categoria: Website milestones / Logros y reconocimientos",
      `Heading/Titulo: ${stripEmphasis(milestones.heading)}`,
      ...milestonesData.map((item) => `${item.year}: ${item.title} ${item.detail}`),
    ], ["milestones", "logros", "awards", "premios", "recognitions", "proud", "title", "titulo"]),
  );

  chunks.push(
    makeChunk("site-brands", "Companies and products in the hero carousel", "website", [
      "Category/Categoria: Website brands / Empresas y productos",
      `Kicker: ${brands.kicker}`,
      ...brandsData.map((brand) => `${brand.name}: ${brand.role} (${brand.tag})`),
    ], ["companies", "empresas", "brands", "marcas", "carousel", "logos"]),
  );

  chunks.push(
    makeChunk("site-contact", "Contact section", "website", [
      "Category/Categoria: Website contact / Seccion de contacto",
      `Heading/Titulo: ${stripEmphasis(contact.heading)}`,
      contact.intro,
      `Email/Correo: ${contact.email}`,
      `LinkedIn: ${contact.linkedin}`,
      `GitHub: ${contact.github}`,
      "The portfolio also has a contact form that sends a message directly to Fernando.",
    ], [
      "contact",
      "contacto",
      "email",
      "correo",
      "linkedin",
      "github",
      "form",
      "formulario",
      "website",
    ]),
  );

  chunks.push(
    makeChunk("site-footer", "Site footer and how the portfolio is built", "website", [
      "Category/Categoria: Website footer / Pie de pagina",
      `Name/Nombre: ${footer.name}`,
      `Tagline/Lema: ${footer.tagline}`,
      `How the site is built/Como esta construido el sitio: ${footer.builtWith}`,
      "The portfolio itself is a Next.js application, and this chatbot answers using a retrieval layer built on the same content.",
    ], [
      "footer",
      "website",
      "sitio",
      "nextjs",
      "typescript",
      "tailwind",
      "built",
      "construido",
      "chatbot",
    ]),
  );

  introStats.forEach((stat, index) => {
    chunks.push(
      makeChunk(`intro-stat-${index + 1}`, `Intro stat ${index + 1}`, "about", [
        `Metric/Metrica: ${stat.value}`,
        `Meaning/Significado: ${stat.label}`,
      ], ["stats", "impact", "leadership"]),
    );
  });

  profilePillars.forEach((pillar, index) => {
    chunks.push(
      makeChunk(`pillar-${index + 1}`, pillar.title, "about", [
        `Category/Categoria: Profile pillar / Pilar de perfil`,
        `Title/Titulo: ${pillar.title}`,
        `Details/Detalles: ${pillar.items.join(" ")}`,
      ], ["about", "profile", pillar.title]),
    );
  });

  blogPostsData.forEach((post, index) => {
    chunks.push(
      makeChunk(`blog-${index + 1}`, post.title, "blog", [
        `Category/Categoria: Blog post / Publicacion`,
        `Title/Titulo: ${post.title}`,
        `Format/Formato: ${post.format}`,
        `Date/Fecha: ${post.date}`,
        `Description/Descripcion: ${post.description}`,
        `Content/Contenido: ${post.content}`,
      ], ["blog", "ideas", "comments", post.eyebrow, post.format]),
    );
  });

  projectsData.forEach((project, index) => {
    chunks.push(
      makeChunk(`project-${index + 1}`, project.title, "project", [
        `Category/Categoria: Project / Proyecto`,
        `Title/Titulo: ${project.title}`,
        `Type/Tipo: ${project.eyebrow}`,
        `Role/Rol: ${project.role}`,
        `Description/Descripcion: ${project.description}`,
        `Impact/Impacto: ${project.impact}`,
        `Spotlight/Destacado: ${project.spotlight}`,
        `Overview/Resumen: ${project.overview}`,
        `Contributions/Aportes: ${project.contributions.join(" ")}`,
        `Outcomes/Resultados: ${project.outcomes.join(" ")}`,
        `Stack: ${project.stack.join(", ")}`,
        project.liveLinks.length
          ? `Where to find it live/Donde verlo en vivo: ${project.liveLinks
              .map((link) => `${link.label} ${link.url}`)
              .join(" | ")}`
          : null,
        `Screens shown on the portfolio/Pantallas mostradas: ${project.gallery
          .map((item) => item.alt)
          .join(", ")}`,
      ], [
        "projects",
        "project",
        "proyectos",
        project.title,
        project.eyebrow,
        project.role,
        ...project.stack,
      ]),
    );
  });

  certificatesData.forEach((certificate, index) => {
    chunks.push(
      makeChunk(`certificate-${index + 1}`, certificate.title, "certificate", [
        `Category/Categoria: Certificate / Certificado`,
        `Area/Area: ${certificate.category}`,
        `Title/Titulo: ${certificate.title}`,
        `Issuer/Emisor: ${certificate.issuer}`,
        `Date/Fecha: ${certificate.date}`,
        `Description/Descripcion: ${certificate.description}`,
      ], [
        "certificates",
        "certificate",
        "certificados",
        "award",
        "course",
        certificate.category,
        certificate.title,
        certificate.issuer,
      ]),
    );
  });

  skillGroups.forEach((group, index) => {
    chunks.push(
      makeChunk(`skills-${index + 1}`, group.title, "skills", [
        `Category/Categoria: Skills / Habilidades`,
        `Group/Grupo: ${group.title}`,
        `Description/Descripcion: ${group.description}`,
        `Items: ${group.items.join(", ")}`,
      ], ["skills", "habilidades", group.title, ...group.items]),
    );
  });

  experiencesData.forEach((experience, index) => {
    chunks.push(
      makeChunk(`experience-${index + 1}`, experience.org, "experience", [
        `Category/Categoria: Experience / Experiencia`,
        `Company/Empresa: ${experience.org} (${experience.location})`,
        `About the company/Sobre la empresa: ${experience.about}`,
        `Roles: ${experience.roles.map((role) => `${role.title}, ${role.date}`).join("; ")}`,
        `Highlights/Logros: ${experience.points.map(stripTags).join(" ")}`,
        `Tags: ${experience.tags.join(", ")}`,
      ], [
        "experience",
        "experiencia",
        "career",
        experience.org,
        ...experience.roles.map((role) => role.title),
      ]),
    );
  });

  chunks.push(...chunkLongText("cv", "Fernando CV", "cv", cvText));

  return chunks;
}

export async function getKnowledgeBase() {
  if (!cachedKnowledgePromise) {
    cachedKnowledgePromise = buildKnowledgeBase();
  }

  return cachedKnowledgePromise;
}

export async function retrieveRelevantKnowledge(query: string, limit = 6) {
  const knowledge = await getKnowledgeBase();
  const queryTokens = expandTokens(tokenize(query));

  const scored = knowledge
    .map((chunk) => {
      const contentTokens = new Set([
        ...tokenize(chunk.title),
        ...tokenize(chunk.category),
        ...tokenize(chunk.content),
        ...chunk.keywords.flatMap((keyword) => tokenize(keyword)),
      ]);

      let score = 0;
      for (const token of queryTokens) {
        if (contentTokens.has(token)) {
          score += 2;
        }

        if (normalizeText(chunk.title).includes(token)) {
          score += 3;
        }
      }

      if (
        normalizeText(chunk.content).includes(normalizeText(query).slice(0, 80)) &&
        query.trim().length > 12
      ) {
        score += 4;
      }

      return { chunk, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.chunk);
}
