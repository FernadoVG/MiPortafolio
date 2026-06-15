"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { projectsData } from "@/lib/data";

type ProjectRecord = (typeof projectsData)[number];

type ProjectModalProps = {
  project: ProjectRecord | null;
  onClose: () => void;
};

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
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

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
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

            <div className="grid flex-1 overflow-y-auto lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[19rem] border-b border-[rgba(39,35,29,0.12)] bg-[linear-gradient(180deg,rgba(57,77,217,0.18),rgba(0,183,126,0.12))] dark:border-[rgba(255,247,234,0.12)] lg:min-h-full lg:border-b-0 lg:border-r">
                <Image
                  src={project.imageUrl}
                  alt={`${project.title} project visual`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>

              <div className="flex flex-col gap-7 bg-[#fffaf2] p-6 text-[#171612] dark:bg-[#191b18] dark:text-[#f4eee3] sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#171612] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffaf2] dark:bg-[#fffaf2] dark:text-[#171916]">
                    {project.role}
                  </span>
                  <span className="rounded-full border border-[rgba(39,35,29,0.12)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f594f] dark:border-[rgba(255,247,234,0.12)] dark:text-[#d9d0c3]">
                    Detailed case study
                  </span>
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
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
