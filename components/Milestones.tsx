"use client";

import React from "react";
import { motion } from "framer-motion";
import { milestonesData, siteSections } from "@/lib/data";
import SectionHead from "./section-heading";

export default function Milestones() {
  const { kicker, heading } = siteSections.milestones;

  return (
    <section id="milestones" className="section">
      <SectionHead index={5} kicker={kicker} heading={heading} />
      <ul>
        {milestonesData.map((item) => (
          <motion.li
            key={item.id}
            id={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid scroll-mt-20 gap-1.5 rounded-md border-t border-[var(--line)] py-5 text-[17px] leading-normal last:border-b md:grid-cols-[120px_1fr] md:gap-6"
          >
            <span className="mono pt-1 text-xs text-[var(--accent)]">{item.year}</span>
            <span className="text-[var(--muted-strong)]">
              <b className="font-medium text-[var(--foreground)]">{item.title}</b> {item.detail}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
