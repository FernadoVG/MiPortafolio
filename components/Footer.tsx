import React from "react";
import { siteSections } from "@/lib/data";

export default function Footer() {
  const { name, tagline, builtWith } = siteSections.footer;

  return (
    <footer className="border-t border-[var(--line)] px-[var(--gutter)] pb-28 pt-8 text-[13px] text-[var(--muted)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="serif text-2xl text-[var(--foreground)]">{name}</p>
          <p>{tagline}</p>
        </div>
        <div className="max-w-md sm:text-right">
          <p>{builtWith}</p>
          <p className="mt-1">© {new Date().getFullYear()} {name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
