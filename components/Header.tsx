"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { links, siteSections } from "@/lib/data";
import { useActiveSectionContext } from "@/context/active-section-context";

// The hero carries its own navigation. Once it scrolls away, this compact bar
// slides in and tracks the section in view.
export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.header
          className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -64, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex w-full max-w-4xl items-center gap-2 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--background)_82%,transparent)] py-2 pl-5 pr-2 backdrop-blur-xl sm:gap-4">
            <a href="#home" className="serif shrink-0 text-xl leading-none">
              {siteSections.home.name.split(" ")[0]}
            </a>
            <nav className="no-scrollbar min-w-0 flex-1 overflow-x-auto">
              <ul className="flex min-w-max items-center justify-end gap-1 text-[13px]">
                {links
                  .filter((link) => link.name !== "Home")
                  .map((link) => {
                    const isActive = activeSection === link.name;
                    return (
                      <li key={link.hash}>
                        <a
                          href={link.hash}
                          className={`block rounded-full px-3 py-1.5 ${
                            isActive
                              ? "bg-[var(--foreground)] text-[var(--background)]"
                              : "text-[var(--muted-strong)] hover:text-[var(--foreground)]"
                          }`}
                          onClick={() => {
                            setActiveSection(link.name);
                            setTimeOfLastClick(Date.now());
                          }}
                        >
                          {link.name}
                        </a>
                      </li>
                    );
                  })}
              </ul>
            </nav>
          </div>
        </motion.header>
      ) : null}
    </AnimatePresence>
  );
}
