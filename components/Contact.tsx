"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { siteSections } from "@/lib/data";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./SubmitBtn";
import toast from "react-hot-toast";
import { Emphasis } from "./section-heading";

const fieldClass =
  "w-full border-0 border-b border-[var(--line)] bg-transparent py-4 text-base text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]";

export default function Contact() {
  const { ref } = useSectionInView("Contact", 0.3);
  const { kicker, heading, cta, intro, email, linkedin, github } = siteSections.contact;

  return (
    <section id="contact" ref={ref} className="section">
      <p className="section-kicker">( 07 ) {kicker}</p>
      <motion.a
        href={`mailto:${email}`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        className="serif group mt-[18px] inline-block border-b border-[var(--line)] text-[clamp(44px,9vw,150px)] leading-none hover:text-[var(--accent)]"
      >
        {cta}{" "}
        <span className="inline-block align-middle font-[family-name:var(--font-sans)] text-[0.5em] transition-transform duration-400 group-hover:-translate-y-2 group-hover:translate-x-2">
          ↗
        </span>
      </motion.a>

      <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="serif text-[clamp(32px,3.4vw,52px)] leading-[1.05]">
            <Emphasis text={heading} />
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--muted-strong)]">{intro}</p>
        </div>

        <form
          className="flex flex-col gap-2"
          action={async (formData) => {
            const { error } = await sendEmail(formData);

            if (error) {
              toast.error(error);
              return;
            }

            toast.success("Email sent successfully!");
          }}
        >
          <input
            className={fieldClass}
            name="senderEmail"
            type="email"
            required
            maxLength={500}
            placeholder="Your email"
          />
          <textarea
            className={`${fieldClass} min-h-[9rem] resize-none`}
            name="message"
            placeholder="Tell me what you're building or where you need support."
            required
            maxLength={5000}
          />
          <div className="mt-6">
            <SubmitBtn />
          </div>
        </form>
      </div>

      <div className="mt-16 flex flex-wrap gap-7 text-sm">
        <a href={`mailto:${email}`} className="link-underline">
          {email}
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">
          LinkedIn
        </a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="link-underline">
          GitHub
        </a>
        <a href="/CV Fernando.pdf" download className="link-underline">
          Download CV
        </a>
      </div>
    </section>
  );
}
