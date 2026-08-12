"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiExternalLink, FiX } from "react-icons/fi";
import { FaAppStoreIos, FaGooglePlay } from "react-icons/fa";
import { projectsData } from "@/lib/data";

type ProjectRecord = (typeof projectsData)[number];

const LIVE_LINK_ICON = {
  web: FiExternalLink,
  appStore: FaAppStoreIos,
  googlePlay: FaGooglePlay,
} as const;

type ProjectModalProps = {
  project: ProjectRecord | null;
  onClose: () => void;
};

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  const gallery = useMemo(
    () =>
      project?.gallery?.length
        ? project.gallery
        : project
          ? [{ imageUrl: project.imageUrl, alt: `${project.title} project visual` }]
          : [],
    [project],
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const selectedImage = gallery[selectedImageIndex] ?? gallery[0];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key={project.title}
          className="fixed inset-0 z-[80] px-4 py-4 sm:px-6 sm:py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close project details"
            className="absolute inset-0 bg-[rgba(16,17,20,0.66)] backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-[2.2rem] border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] text-[#171612] shadow-[0_24px_80px_rgba(18,16,12,0.26)] dark:border-[rgba(255,247,234,0.12)] dark:bg-[#191b18] dark:text-[#f4eee3]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(39,35,29,0.12)] bg-[#fffaf2] px-5 py-4 dark:border-[rgba(255,247,234,0.12)] dark:bg-[#191b18] sm:px-7">
              <div>
                <p className="section-kicker">{project.eyebrow}</p>
                <h3 className="editorial-title mt-2 text-2xl font-bold tracking-[-0.05em] text-[#171612] dark:text-[#f4eee3] sm:text-3xl">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] text-[#171612] hover:scale-[1.03] hover:bg-[var(--accent-soft)] dark:border-[rgba(255,247,234,0.12)] dark:bg-[#20231e] dark:text-[#f4eee3]"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* grid-cols-1 + min-w-0: grid children default to min-width:auto, so
                the thumbnail strip would push the whole column past the viewport
                on mobile instead of scrolling inside itself. */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[1.1fr_0.9fr]">
              {/* No min-height here on purpose: the inner preview already claims
                  19rem, so repeating it left the thumbnail strip with zero room
                  and it spilled over the text column on mobile. */}
              <div className="flex min-w-0 flex-col border-b border-[rgba(39,35,29,0.12)] bg-[linear-gradient(180deg,rgba(57,77,217,0.18),rgba(0,183,126,0.12))] dark:border-[rgba(255,247,234,0.12)] lg:min-h-full lg:border-b-0 lg:border-r">
                <div className="relative min-h-[19rem] flex-1">
                  {selectedImage ? (
                    <button
                      type="button"
                      onClick={() => setIsImageExpanded(true)}
                      className="absolute inset-0"
                      aria-label={`Open full image for ${project.title}`}
                    >
                      <Image
                        src={selectedImage.imageUrl}
                        alt={selectedImage.alt}
                        fill
                        // Always contain here: the point of the detail view is
                        // seeing the whole screen, not a cropped fragment of it.
                        className="object-contain p-4"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                    </button>
                  ) : null}
                </div>

                {gallery.length > 1 ? (
                  <div className="border-t border-[rgba(39,35,29,0.12)] bg-[rgba(255,250,242,0.78)] p-4 dark:border-[rgba(255,247,234,0.12)] dark:bg-[rgba(25,27,24,0.92)]">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f594f] dark:text-[#d9d0c3]">
                        Project gallery
                      </p>
                      <p className="text-xs text-[#7a746b] dark:text-[#b9b0a3]">
                        {selectedImageIndex + 1} / {gallery.length}
                      </p>
                    </div>

                    <div className="flex gap-3 overflow-x-auto pb-1">
                      {gallery.map((item, index) => {
                        const isActive = index === selectedImageIndex;

                        return (
                          <button
                            key={`${project.title}-gallery-${index}`}
                            type="button"
                            onClick={() => {
                              setSelectedImageIndex(index);
                              setIsImageExpanded(true);
                            }}
                            className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-[1rem] border ${
                              isActive
                                ? "border-[#171612] ring-2 ring-[#171612]/15 dark:border-[#fffaf2] dark:ring-[#fffaf2]/15"
                                : "border-[rgba(39,35,29,0.12)] dark:border-[rgba(255,247,234,0.12)]"
                            }`}
                            aria-label={`View image ${index + 1} of ${project.title}`}
                          >
                            <Image
                              src={item.imageUrl}
                              alt={item.alt}
                              fill
                              className="object-cover"
                              sizes="112px"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="flex min-w-0 flex-col gap-7 bg-[#fffaf2] p-6 text-[#171612] dark:bg-[#191b18] dark:text-[#f4eee3] sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#171612] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffaf2] dark:bg-[#fffaf2] dark:text-[#171916]">
                    {project.role}
                  </span>
                  <span className="rounded-full border border-[rgba(39,35,29,0.12)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f594f] dark:border-[rgba(255,247,234,0.12)] dark:text-[#d9d0c3]">
                    Detailed case study
                  </span>

                  {project.liveLinks.map((link) => {
                    const Icon = LIVE_LINK_ICON[link.kind];

                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:opacity-90"
                      >
                        <Icon className="h-4 w-4" />
                        {link.label}
                        <FiArrowUpRight className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>

                <p className="text-lg leading-8 text-[#171612] dark:text-[#f4eee3]">
                  {project.spotlight}
                </p>

                <div className="rounded-[1.6rem] border border-[rgba(39,35,29,0.12)] bg-[rgba(255,255,255,0.78)] p-5 dark:border-[rgba(255,247,234,0.12)] dark:bg-[rgba(255,255,255,0.03)]">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#171612] dark:text-[#f4eee3]">
                    Overview
                  </p>
                  <p className="mt-3 text-base leading-7 text-[#5f594f] dark:text-[#b9b0a3]">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#171612] dark:text-[#f4eee3]">
                    What I worked on
                  </p>
                  <ul className="mt-4 space-y-3 text-base leading-7 text-[#5f594f] dark:text-[#b9b0a3]">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#171612] dark:text-[#f4eee3]">
                    Outcomes and value
                  </p>
                  <ul className="mt-4 space-y-3 text-base leading-7 text-[#5f594f] dark:text-[#b9b0a3]">
                    {project.outcomes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <FiArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 text-[var(--olive)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#171612] dark:text-[#f4eee3]">
                    Stack
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
                    {project.stack.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f594f] dark:border-[rgba(255,247,234,0.12)] dark:bg-[#20231e] dark:text-[#d9d0c3]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {isImageExpanded && selectedImage ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-[90] flex items-center justify-center bg-[rgba(10,10,12,0.88)] p-4 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => setIsImageExpanded(false)}
                  className="absolute inset-0"
                  aria-label="Close full image preview"
                />

                <div className="relative z-[91] flex max-h-full w-full max-w-6xl flex-col items-end gap-4">
                  <button
                    type="button"
                    onClick={() => setIsImageExpanded(false)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:scale-[1.03]"
                    aria-label="Close full image"
                  >
                    <FiX className="h-5 w-5" />
                  </button>

                  <div className="relative h-[min(78vh,56rem)] w-full overflow-hidden rounded-[1.8rem] border border-white/12 bg-[rgba(255,255,255,0.04)]">
                    <Image
                      src={selectedImage.imageUrl}
                      alt={selectedImage.alt}
                      fill
                      className="object-contain"
                      sizes="100vw"
                    />
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
