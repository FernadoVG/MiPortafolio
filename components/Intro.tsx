"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { introStats, siteSections } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

const TONE_CLASS = {
  default: "",
  accent: "text-[var(--accent)]",
  olive: "text-[var(--olive)]",
} as const;

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.45);
  const { kicker, badges, headline, intro, currentFocus } = siteSections.home;

  return (
    <section
      id="home"
      ref={ref}
      className="relative scroll-mt-28 pb-18 pt-10 sm:pb-24 sm:pt-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-7"
        >
          <p className="section-kicker">{kicker}</p>

          <div className="space-y-5">
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-[var(--line)] px-4 py-2"
                >
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="editorial-title max-w-4xl text-5xl font-bold leading-[0.94] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
              {headline.map((segment) => (
                <span key={segment.text} className={TONE_CLASS[segment.tone]}>
                  {segment.text}
                </span>
              ))}
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              {intro}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--background)]"
            >
              View selected work
              <BsArrowRight className="text-base" />
            </Link>

            <a
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card-strong)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--foreground)]"
              href="/CV Fernando.pdf"
              download
            >
              Download CV
              <HiDownload className="text-base" />
            </a>

            {/* Kept in their own row so they sit side by side on mobile instead
                of stacking as two lonely circles under the buttons. */}
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              <a
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card-strong)] text-xl text-[var(--foreground)] hover:scale-105"
                href={siteSections.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <BsLinkedin />
              </a>

              <a
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card-strong)] text-2xl text-[var(--foreground)] hover:scale-105"
                href={siteSections.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithubSquare />
              </a>
            </div>
          </div>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {introStats.map((stat) => (
              <div
                key={stat.label}
                className="surface-card rounded-[1.75rem] p-5"
              >
                <p className="editorial-title text-3xl font-bold text-[var(--foreground)]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08 }}
          className="relative"
        >
          <div className="grain surface-card relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
            <div className="grid gap-5 sm:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[21rem] overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(47,79,69,0.2),rgba(217,93,57,0.08))]">
                <Image
                  src="/foto-fer.jpg"
                  alt="Fernando portrait"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                  priority
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-[1.6rem] border border-[var(--line)] bg-[rgba(255,255,255,0.35)] p-5 dark:bg-[rgba(255,255,255,0.03)]">
                <div>
                  <p className="section-kicker">{currentFocus.kicker}</p>
                  <p className="mt-3 text-xl font-semibold leading-8">
                    {currentFocus.statement}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[var(--line)] pt-4">
                  {currentFocus.highlights.map((highlight) => (
                    <div
                      key={highlight.label}
                      className="flex items-center justify-between gap-3 text-sm text-[var(--muted)]"
                    >
                      <span>{highlight.label}</span>
                      <span className="font-semibold text-[var(--foreground)]">
                        {highlight.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
