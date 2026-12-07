"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { links, siteSections } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { HERO_COPY, HERO_PORTRAIT } from "@/lib/intro";
import BrandRing from "./BrandRing";
import { Emphasis } from "./section-heading";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.45);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const reduceMotion = useReducedMotion();
  const { name, navMeta, titleLines, description, portrait } = siteSections.home;
  const { email } = siteSections.contact;
  // With reduced motion everything is already in place, no choreography.
  const at = (seconds: number) => (reduceMotion ? 0 : seconds);

  return (
    <section id="home" ref={ref} className="hero">
      <nav className="absolute inset-x-0 top-0 z-10 grid grid-cols-[1fr_auto] items-start gap-6 px-[var(--gutter)] py-[22px] text-[13px] lg:grid-cols-[1.2fr_1fr_1fr_0.8fr_auto]">
        {[
          <a key="logo" href="#home" className="serif text-[28px] leading-none">
            {name}
          </a>,
          ...navMeta.map((meta) => (
            <div key={meta.label} className="hidden flex-col gap-0.5 leading-[1.3] lg:flex">
              <span className="text-[var(--muted)]">{meta.label}</span>
              <span>{meta.value}</span>
            </div>
          )),
          <ul key="links" className="hidden flex-col gap-[3px] lg:flex">
            {links
              .filter((link) => link.name !== "Home")
              .map((link) => (
                <li key={link.hash}>
                  <a
                    href={link.hash}
                    className="link-underline"
                    onClick={() => {
                      setActiveSection(link.name);
                      setTimeOfLastClick(Date.now());
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
          </ul>,
          <a key="cta" href={`mailto:${email}`} className="btn-pill">
            <span className="btn-dot">→</span>Send me an email
          </a>,
        ].map((child, i) => (
          <motion.div
            key={i}
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: at(HERO_COPY + 0.2 + i * 0.06), duration: 1, ease: EASE }}
            className={i > 0 && i < navMeta.length + 2 ? "hidden lg:block" : ""}
          >
            {child}
          </motion.div>
        ))}
      </nav>

      <BrandRing />

      {/* The portrait sits in front of the carousel, so cards pass behind it. */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] mx-auto aspect-[2/3] h-[70vh] lg:h-[88vh]"
        initial={{ opacity: 0, scale: 1.08, filter: "blur(12px) brightness(0.4)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
        transition={{ delay: at(HERO_PORTRAIT), duration: 2.2, ease: [0.33, 1, 0.68, 1] }}
      >
        <Image
          src={portrait.src}
          alt={`Portrait of ${name}`}
          fill
          priority
          sizes="(min-width: 1024px) 60vh, 50vh"
          className={`object-contain object-bottom ${portrait.cutout ? "" : "portrait-masked object-cover object-top"}`}
        />
      </motion.div>
      <div className="hero-fade" />

      <div className="absolute bottom-[6vh] left-[var(--gutter)] right-[var(--gutter)] z-[5] [text-shadow:0_2px_30px_var(--background)] lg:left-[calc(var(--gutter)+6vw)]">
        <h1 className="serif text-[clamp(48px,6.4vw,104px)] leading-[0.95] tracking-[-0.01em]">
          {titleLines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: at(HERO_COPY + i * 0.1), duration: 1.4, ease: EASE }}
              >
                <Emphasis text={line} />
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="mt-[26px] flex flex-wrap items-center gap-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: at(HERO_COPY + 0.4), duration: 1.2 }}
        >
          <a href="#projects" className="btn-pill btn-pill--light">
            <span className="btn-dot">↓</span>Explore my portfolio
          </a>
          <a href="/CV Fernando.pdf" download className="btn-pill bg-[var(--background)]/40 backdrop-blur-sm">
            <span className="btn-dot">↓</span>Download CV
          </a>
          <p className="max-w-[320px] text-[13px] leading-normal text-[var(--muted-strong)]">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}
