import "server-only";

import {
  blogPostsData,
  certificatesData,
  experiencesData,
  introStats,
  profilePillars,
  projectsData,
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
  contact: ["contacto", "email", "correo", "linkedin", "github"],
  startup: ["emprendimiento", "founder", "ucrapool", "ucarpool"],
  ai: ["artificial", "inteligencia"],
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
      "Fernando Vergara is a computer engineer based in Peru.",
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
        `Role/Rol: ${project.role}`,
        `Description/Descripcion: ${project.description}`,
        `Impact/Impacto: ${project.impact}`,
        `Overview/Resumen: ${project.overview}`,
        `Contributions/Aportes: ${project.contributions.join(" ")}`,
        `Outcomes/Resultados: ${project.outcomes.join(" ")}`,
        `Stack: ${project.stack.join(", ")}`,
      ], ["projects", "project", "proyectos", project.title, project.role, ...project.stack]),
    );
  });

  certificatesData.forEach((certificate, index) => {
    chunks.push(
      makeChunk(`certificate-${index + 1}`, certificate.title, "certificate", [
        `Category/Categoria: Certificate / Certificado`,
        `Title/Titulo: ${certificate.title}`,
        `Issuer/Emisor: ${certificate.issuer}`,
        `Date/Fecha: ${certificate.date}`,
        `Description/Descripcion: ${certificate.description}`,
      ], ["certificates", "certificate", "certificados", "award", "course", certificate.title]),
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
      makeChunk(`experience-${index + 1}`, experience.title, "experience", [
        `Category/Categoria: Experience / Experiencia`,
        `Title/Titulo: ${experience.title}`,
        `Location/Ubicacion: ${experience.location}`,
        `Date/Fecha: ${experience.date}`,
        `Description/Descripcion: ${experience.description}`,
      ], ["experience", "experiencia", "career", experience.title, experience.location]),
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
