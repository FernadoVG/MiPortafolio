"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certificatesData, siteSections } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { FiDownload, FiPlus } from "react-icons/fi";
import SectionHead from "./section-heading";

const INITIAL_VISIBLE = 6;

// Awards-style rows. Opening one previews its PDF in an <iframe>, so every
// file in public/certificates must be a PDF.
export default function Certificates() {
  const { ref } = useSectionInView("Certificates", 0.15);
  const [showAll, setShowAll] = useState(false);
  const [openUrl, setOpenUrl] = useState<string | null>(null);
  const { kicker, heading, intro } = siteSections.certificates;

  const visible = showAll ? certificatesData : certificatesData.slice(0, INITIAL_VISIBLE);
  const hiddenCount = certificatesData.length - INITIAL_VISIBLE;

  return (
    <section id="certificates" ref={ref} className="section">
      <SectionHead index={6} kicker={kicker} heading={heading} intro={intro} />

      <ul className="border-b border-[var(--line)]">
        {visible.map((certificate) => {
          const isOpen = openUrl === certificate.fileUrl;
          return (
            <li key={certificate.fileUrl} className="border-t border-[var(--line)]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenUrl(isOpen ? null : certificate.fileUrl)}
                className="group grid w-full gap-1.5 py-5 text-left md:grid-cols-[120px_1fr_auto] md:items-start md:gap-6"
              >
                <span className="mono pt-1 text-xs text-[var(--accent)]">{certificate.date}</span>
                <span>
                  <span className="block text-[17px] font-medium leading-snug">{certificate.title}</span>
                  <span className="mono mt-1 block text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    {certificate.issuer} · {certificate.category}
                  </span>
                </span>
                <span
                  className={`hidden h-8 w-8 place-items-center rounded-full border border-[var(--line)] transition-transform duration-300 group-hover:bg-[var(--foreground)] group-hover:text-[var(--background)] md:grid ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <FiPlus className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-8 md:grid-cols-[120px_1fr] md:gap-6">
                      <span />
                      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
                        <div className="flex flex-col gap-6">
                          <p className="text-[15px] leading-relaxed text-[var(--muted-strong)]">
                            {certificate.description}
                          </p>
                          <a href={certificate.fileUrl} download className="btn-pill w-fit">
                            <span className="btn-dot">
                              <FiDownload className="h-3 w-3" />
                            </span>
                            Download PDF
                          </a>
                        </div>
                        <div className="plate h-80 overflow-hidden rounded-[14px]">
                          <iframe
                            title={certificate.title}
                            src={`${certificate.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                            className="h-full w-full"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setShowAll((previous) => !previous)}
          className="btn-pill mt-10"
        >
          <span className="btn-dot">{showAll ? "−" : "+"}</span>
          {showAll ? "Show fewer" : `Show all ${certificatesData.length} credentials`}
        </button>
      )}
    </section>
  );
}
