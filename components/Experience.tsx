"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { brandsData, experiencesData, siteSections } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHead from "./section-heading";

export default function Experience() {
  const { ref } = useSectionInView("Experience", 0.15);
  const { kicker, heading, intro } = siteSections.experience;

  return (
    <section id="experience" ref={ref} className="section">
      <SectionHead index={4} kicker={kicker} heading={heading} intro={intro} />

      <div className="flex flex-col">
        {experiencesData.map((item, index) => {
          // Reuse the carousel's plate colors so the company reads the same everywhere.
          const brand = brandsData.find((b) => b.to === item.id);
          return (
            <motion.article
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid scroll-mt-20 gap-7 rounded-md border-t border-[var(--line)] py-14 lg:grid-cols-[minmax(280px,1fr)_1.5fr] lg:gap-12"
            >
              <div>
                <div className="flex items-center gap-5">
                  <span
                    className="plate relative grid h-[76px] w-[112px] flex-none place-items-center overflow-hidden rounded-2xl px-3 text-center text-[15px] font-semibold leading-tight tracking-[-0.02em] sm:h-[100px] sm:w-[150px] sm:text-lg"
                    style={{ background: brand?.plate, color: brand?.ink ?? "#14100c" }}
                  >
                    {brand?.image ? (
                      <Image
                        src={brand.image}
                        alt={`${item.org} logo`}
                        fill
                        sizes="150px"
                        className={brand.fit === "contain" ? "object-contain p-2" : "object-cover"}
                      />
                    ) : (
                      item.org
                    )}
                  </span>
                  <div>
                    <p className="section-kicker mb-1.5">
                      {String(index + 1).padStart(2, "0")} · {item.location}
                    </p>
                    <h3 className="serif text-[clamp(36px,4vw,64px)] leading-none">{item.org}</h3>
                  </div>
                </div>
                <p className="mt-5 max-w-[44ch] text-base leading-normal text-[var(--muted)]">
                  {item.about}
                </p>
                <ul className="mt-6">
                  {item.roles.map((role) => (
                    <li
                      key={role.title}
                      className="flex justify-between gap-4 border-t border-[var(--line)] py-2 text-sm"
                    >
                      <span>{role.title}</span>
                      <span className="mono whitespace-nowrap pt-0.5 text-[11px] text-[var(--muted)]">
                        {role.date}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </p>
              </div>
              <ul className="arrow-list">
                {item.points.map((point) => (
                  // Points are authored in lib/data.ts and only use <b> highlights.
                  <li key={point} dangerouslySetInnerHTML={{ __html: point }} />
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
