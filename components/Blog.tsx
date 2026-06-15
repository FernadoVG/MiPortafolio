"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { blogPostsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Blog() {
  const { ref } = useSectionInView("Blog", 0.2);

  return (
    <section ref={ref} id="blog" className="scroll-mt-28 py-18 sm:py-24">
      <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div className="space-y-4">
          <p className="section-kicker">Blog</p>
          <SectionHeading>Ideas, reflections, and things I want to say clearly.</SectionHeading>
        </div>
        <p className="max-w-2xl text-lg leading-8 text-[var(--muted)]">
          This space is ready for longer reflections, quick opinions, visual
          notes, or text-only posts. You can keep adding entries and the layout
          will continue to adapt naturally.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {blogPostsData.map((post, index) => {
          const featured = !!post.imageUrl && index % 3 === 1;

          return (
            <motion.article
              key={`${post.title}-${post.date}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06 }}
              className={`surface-card flex h-full flex-col overflow-hidden rounded-[2rem] ${
                featured ? "md:col-span-2 xl:col-span-2" : ""
              }`}
            >
              {post.imageUrl ? (
                <div className="relative min-h-[15rem] border-b border-[var(--line)] bg-[linear-gradient(180deg,rgba(57,77,217,0.12),rgba(0,183,126,0.08))]">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes={featured ? "(max-width: 1280px) 100vw, 66vw" : "(max-width: 1280px) 100vw, 33vw"}
                  />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  <span>{post.eyebrow}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--muted)]/60" />
                  <span>{post.format}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--muted)]/60" />
                  <span>{post.date}</span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-[2rem]">
                  {post.title}
                </h3>

                <p className="mt-4 text-base leading-7 text-[var(--foreground)]/82">
                  {post.description}
                </p>

                <p className="mt-5 flex-1 text-base leading-8 text-[var(--muted)]">
                  {post.content}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
