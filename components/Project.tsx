"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projectsData } from "@/lib/data";

type ProjectProps = (typeof projectsData)[number] & {
  index: number;
  onOpen: () => void;
};

// Anchor id the hero carousel links to, e.g. "Qarta App" -> "project-qarta-app".
export const projectAnchor = (title: string) =>
  `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export default function Project(props: ProjectProps) {
  const {
    title,
    eyebrow,
    description,
    impact,
    role,
    stack,
    imageUrl,
    imageFit,
    liveLinks,
    index,
    onOpen,
  } = props;
  // Optional per project: the background behind a `contain` image, so a logo
  // on its own brand color blends into the card instead of floating on --plate.
  const imagePlate = "imagePlate" in props ? props.imagePlate : undefined;

  return (
    <motion.article
      id={projectAnchor(title)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
      className="scroll-mt-20 rounded-md border-t border-[var(--line)]"
    >
      <button
        type="button"
        onClick={onOpen}
        className="group grid w-full gap-8 py-14 text-left lg:grid-cols-[minmax(280px,1fr)_1.3fr] lg:gap-12"
      >
        <div className="flex flex-col">
          <p className="section-kicker mb-3">
            {String(index + 1).padStart(2, "0")} · {eyebrow}
          </p>
          <h3 className="serif text-[clamp(44px,5vw,80px)] leading-none">{title}</h3>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {liveLinks.length > 0 ? (
              <span className="tag inline-flex items-center gap-1.5 border-[var(--olive)] text-[var(--olive)]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                Live
              </span>
            ) : null}
            <span className="tag">{role}</span>
          </div>
          <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-[var(--muted-strong)]">
            {description}
          </p>
          <ul className="arrow-list mt-6 text-[15px]">
            <li>{impact}</li>
          </ul>
          <p className="mt-6 flex flex-wrap gap-1.5">
            {stack.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </p>
          <span className="btn-pill mt-8 w-fit group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)]">
            <span className="btn-dot">↗</span>View case study
          </span>
        </div>

        <div
          className="plate relative min-h-[18rem] overflow-hidden rounded-[18px] lg:min-h-[26rem]"
          style={imagePlate ? { background: imagePlate } : undefined}
        >
          <Image
            src={imageUrl}
            alt={`${title} project preview`}
            fill
            // Without this Next assumes 100vw and requests a variant sized for
            // the whole screen, for a slot that is only about half of it.
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`${
              imageFit !== "contain"
                ? "object-cover"
                : imagePlate
                  ? "object-contain p-4"
                  : "object-contain p-10"
            } transition duration-700 group-hover:scale-[1.03]`}
          />
        </div>
      </button>
    </motion.article>
  );
}
