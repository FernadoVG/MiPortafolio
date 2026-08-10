import React from "react";
import { siteSections } from "@/lib/data";

export default function Footer() {
  const { name, tagline, builtWith } = siteSections.footer;

  return (
    <footer className="mx-auto w-full max-w-7xl px-4 pb-10 pt-4 text-[var(--muted)] sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="editorial-title text-lg font-bold text-[var(--foreground)]">
            {name}
          </p>
          <p>{tagline}</p>
        </div>
        <p className="max-w-md text-sm leading-6">{builtWith}</p>
      </div>
    </footer>
  );
}
