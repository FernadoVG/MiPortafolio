"use client";

import React from "react";
import { motion } from "framer-motion";
import { introStats, siteSections } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { Emphasis } from "./section-heading";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] },
} as const;

export default function About() {
  const { ref } = useSectionInView("About", 0.3);
  const { kicker, statement, paragraphs } = siteSections.about;

  return (
    <section ref={ref} id="about" className="section">
      <p className="section-kicker">( 01 ) {kicker}</p>
      <motion.p
        {...reveal}
        className="serif mt-[18px] max-w-[24ch] text-[clamp(30px,4vw,60px)] leading-[1.08]"
      >
        <Emphasis text={statement} />
      </motion.p>

      <motion.div
        {...reveal}
        className="mt-16 grid gap-10 border-t border-[var(--line)] pt-10 lg:grid-cols-[1fr_1.4fr]"
      >
        <div className="space-y-5 text-[15px] leading-relaxed text-[var(--muted-strong)]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {introStats.map((stat) => (
            <div key={stat.value}>
              <p className="serif text-[clamp(44px,5vw,72px)] leading-none">{stat.value}</p>
              <p className="mt-3 text-[13px] leading-normal text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
