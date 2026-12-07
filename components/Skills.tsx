"use client";

import React from "react";
import { motion } from "framer-motion";
import { capabilities, knowledgeAreas, skillGroups, siteSections } from "@/lib/data";
import { SKILL_ICONS } from "./SkillIcons";
import { useSectionInView } from "@/lib/hooks";
import SectionHead from "./section-heading";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] },
} as const;

export default function Skills() {
  const { ref } = useSectionInView("Skills", 0.2);
  const { kicker, heading, intro } = siteSections.skills;

  const columns = [
    { title: "Skills", items: capabilities },
    { title: "Knowledge", items: knowledgeAreas },
  ];

  return (
    <section id="skills" ref={ref} className="section">
      <SectionHead index={2} kicker={kicker} heading={heading} intro={intro} />

      <div className="grid gap-10 lg:grid-cols-2">
        {columns.map((column, index) => (
          <motion.div
            key={column.title}
            {...reveal}
            transition={{ ...reveal.transition, delay: index * 0.08 }}
            className="border-t border-[var(--line)] pt-5"
          >
            <h3 className="serif mb-[18px] text-[32px]">{column.title}</h3>
            <ul className="line-list text-[15px]">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div {...reveal} className="mt-16 border-t border-[var(--line)] pt-5">
        <h3 className="serif mb-2.5 text-[32px]">Tools</h3>
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid items-center gap-2.5 border-b border-[var(--line)] py-4 md:grid-cols-[220px_1fr] md:gap-6"
          >
            <h4 className="mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
              {group.title}
            </h4>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const Icon = SKILL_ICONS[item];
                return (
                  <li key={item} className="chip inline-flex items-center gap-1.5">
                    {Icon ? <Icon aria-hidden className="h-3.5 w-3.5 shrink-0 opacity-70" /> : null}
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
