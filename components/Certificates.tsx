"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { certificatesData, siteSections } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { FiDownload } from "react-icons/fi";

const INITIAL_VISIBLE = 6;

export default function Certificates() {
  const { ref } = useSectionInView("Certificates", 0.2);
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificatesData
    : certificatesData.slice(0, INITIAL_VISIBLE);
  const hiddenCount = certificatesData.length - INITIAL_VISIBLE;

  return (
    <section
      id="certificates"
      ref={ref}
      className="scroll-mt-28 py-18 sm:py-24"
    >
      <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div className="space-y-4">
          <p className="section-kicker">{siteSections.certificates.kicker}</p>
          <SectionHeading>{siteSections.certificates.heading}</SectionHeading>
        </div>
        <p className="max-w-2xl text-lg leading-8 text-[var(--muted)]">
          {siteSections.certificates.intro}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleCertificates.map((certificate, index) => (
          <motion.article
            key={certificate.fileUrl}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: (index % INITIAL_VISIBLE) * 0.06 }}
            className="surface-card group flex h-full flex-col overflow-hidden rounded-[2rem]"
          >
            <div className="relative h-72 border-b border-[var(--line)] bg-[var(--card-strong)]">
              <iframe
                title={certificate.title}
                src={`${certificate.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                className="pointer-events-none h-full w-full"
              />

              <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[rgba(17,17,17,0.62)] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {certificate.category}
              </span>

              <a
                href={certificate.fileUrl}
                download
                aria-label={`Download ${certificate.title}`}
                className="absolute inset-0"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[rgba(17,17,17,0.72)] to-transparent px-5 pb-5 pt-10 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                    PDF preview
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Click anywhere to download
                  </p>
                </div>
                <span className="rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
                  <FiDownload className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                <span>{certificate.issuer}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--muted)]/60" />
                <span>{certificate.date}</span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                {certificate.title}
              </h3>

              <p className="mt-4 flex-1 text-base leading-7 text-[var(--muted)]">
                {certificate.description}
              </p>

              <a
                href={certificate.fileUrl}
                download
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] hover:scale-[1.02] hover:opacity-90"
              >
                <FiDownload className="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((previous) => !previous)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] hover:scale-[1.02] hover:opacity-90"
          >
            {showAll ? "Show fewer" : `Show all ${certificatesData.length} certificates`}
          </button>
        </div>
      )}
    </section>
  );
}
