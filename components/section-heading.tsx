"use client";

import React from "react";
import { motion } from "framer-motion";

// Renders "*word*" as italic serif, the way headings are written in lib/data.ts.
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, index) =>
        index % 2 === 1 ? <em key={index}>{part}</em> : <React.Fragment key={index}>{part}</React.Fragment>,
      )}
    </>
  );
}

type SectionHeadProps = {
  index: number;
  kicker: string;
  heading?: string;
  intro?: string;
};

// "( 02 ) HOW I BUILD" kicker, large serif heading and an optional intro.
export default function SectionHead({ index, kicker, heading, intro }: SectionHeadProps) {
  return (
    <motion.div
      className="mb-14"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <p className="section-kicker mb-5">
        ( {String(index).padStart(2, "0")} ) {kicker}
      </p>
      {heading ? (
        <h2 className="h2">
          <Emphasis text={heading} />
        </h2>
      ) : null}
      {intro ? (
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">{intro}</p>
      ) : null}
    </motion.div>
  );
}

// Scrolls to an anchor and briefly highlights it.
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}
