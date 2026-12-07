"use client";

import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { siteSections } from "@/lib/data";
import { PRELOADER_DONE, PRELOADER_EXIT } from "@/lib/intro";

export default function Preloader() {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [left, right] = siteSections.home.monogram;

  useEffect(() => {
    document.body.classList.add("is-loading");
    const counter = animate(0, 100, {
      duration: reduceMotion ? 0.2 : 1.4,
      ease: [0.45, 0, 0.55, 1],
      onUpdate: (value) => setCount(Math.round(value)),
    });
    const timer = window.setTimeout(
      () => {
        setDone(true);
        document.body.classList.remove("is-loading");
      },
      reduceMotion ? 300 : PRELOADER_DONE * 1000,
    );

    return () => {
      counter.stop();
      window.clearTimeout(timer);
      document.body.classList.remove("is-loading");
    };
  }, [reduceMotion]);

  if (done) return null;

  return (
    <motion.div
      className="preloader"
      aria-hidden
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ delay: PRELOADER_EXIT + 0.2, duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
    >
      <motion.div
        className="flex items-center gap-1 text-[15px] font-medium tracking-[0.04em] text-[#bdbdbd]"
        animate={{ opacity: 0 }}
        transition={{ delay: PRELOADER_EXIT, duration: 0.4 }}
      >
        <motion.span
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {left}
        </motion.span>
        <motion.svg
          className="pre-slash"
          viewBox="0 0 120 120"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <path d="M8 112 L58 70 L58 58 L112 8 L112 26 L66 66 L66 78 L8 128 Z" />
        </motion.svg>
        <motion.span
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {right}
        </motion.span>
      </motion.div>
      <motion.div
        className="mono absolute bottom-[var(--gutter)] right-[var(--gutter)] text-xs text-[#7d766d]"
        animate={{ opacity: 0 }}
        transition={{ delay: PRELOADER_EXIT, duration: 0.4 }}
      >
        {count}%
      </motion.div>
    </motion.div>
  );
}
