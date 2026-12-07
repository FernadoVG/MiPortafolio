"use client";

import React from "react";
import Image from "next/image";
import { brandsData, siteSections } from "@/lib/data";
import { goTo } from "./section-heading";

// Infinite strip of the same cards as the hero carousel (the list is rendered
// twice so the loop is seamless). Hover pauses it, a click jumps to the section.
export default function BrandsMarquee() {
  const cards = (copy: number) =>
    brandsData.map((brand) => (
      <a
        key={`${copy}-${brand.id}`}
        href={`#${brand.to}`}
        aria-hidden={copy === 1 ? true : undefined}
        tabIndex={copy === 1 ? -1 : undefined}
        onClick={(e) => {
          e.preventDefault();
          goTo(brand.to);
        }}
        className="group flex w-[160px] flex-col items-center gap-3 text-center transition-transform duration-400 hover:-translate-y-1 sm:w-[200px]"
      >
        <span
          className="plate relative grid h-24 w-full place-items-center overflow-hidden rounded-[14px] transition-shadow group-hover:shadow-[0_0_0_2px_var(--accent)] sm:h-[116px]"
          style={{ background: brand.plate, color: brand.ink ?? "#14100c" }}
        >
          {brand.image ? (
            <Image
              src={brand.image}
              alt={brand.name}
              fill
              sizes="200px"
              className={brand.fit === "contain" ? "object-contain p-5" : "object-cover"}
            />
          ) : (
            <span className="px-4 text-lg font-semibold tracking-[-0.02em]">{brand.name}</span>
          )}
        </span>
        <span className="mt-1 text-sm font-medium leading-tight">{brand.role}</span>
        <span className="mono text-[11px] leading-snug text-[var(--muted)]">({brand.tag})</span>
      </a>
    ));

  return (
    <section
      aria-label={siteSections.brands.kicker}
      className="overflow-hidden border-t border-[var(--line)] pb-16 pt-14"
    >
      <p className="section-kicker mb-9 px-[var(--gutter)]">{siteSections.brands.kicker}</p>
      <div className="marquee">
        <div className="marquee-track">
          {cards(0)}
          {cards(1)}
        </div>
      </div>
    </section>
  );
}
