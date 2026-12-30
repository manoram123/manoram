import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BlogType } from "@/types/blog";
import { COVERS } from "../blog/_components/covers";
import Meta from "../blog/_components/Meta";

// For posts without moving art of their own.
const PLAIN = "bg-[#1f3f74] text-white";

// Rows turn the colour of their panel, and pale ones need dark text.
const ACTIVE_INK: Record<string, string | undefined> = {
  "ai-writes-the-code-whats-my-job-now": "xl:text-[#12294a]",
};

// The posts, and beside them a panel that follows the one pointed at.
const RecentPosts = ({ blogs }: { blogs: Array<BlogType> }) => {
  const [active, setActive] = useState(0);
  const { node } = blogs[active];
  const Art = COVERS[node.slug]?.Art;

  return (
    <div className="grid gap-3 xl:grid-cols-2 xl:gap-5">
      <ul className="flex flex-col gap-3 xl:gap-5">
        {blogs.map(({ node }, i) => {
          const panel = COVERS[node.slug]?.panel ?? PLAIN;
          return (
            <li key={node.slug} className="flex-1">
              <Link
                href={`/blog/${node.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="relative flex h-full items-center gap-4 overflow-hidden rounded-3xl bg-neutral-100 p-4 outline-none focus-visible:ring-2 focus-visible:ring-[#2457d6] focus-visible:ring-offset-4 dark:bg-[#171717] dark:ring-offset-neutral-950 md:p-5 xl:px-7 xl:py-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 hidden origin-right transition-transform duration-300 ease-out motion-reduce:transition-none xl:block ${panel} ${
                    i === active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                {node.coverImage.url && (
                  <Image
                    src={node.coverImage.url}
                    alt=""
                    width={400}
                    height={300}
                    className="relative aspect-[4/3] w-24 shrink-0 rounded-2xl object-cover md:w-32 xl:hidden"
                  />
                )}
                <div
                  className={`relative transition-colors duration-300 ${
                    i === active ? ACTIVE_INK[node.slug] ?? "xl:text-white" : ""
                  }`}
                >
                  <h3 className="text-lg font-bold leading-tight tracking-tight [text-wrap:balance] md:text-xl">
                    {node.title}
                  </h3>
                  <Meta node={node} className="mt-2 opacity-80" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        className={`hidden min-h-[26rem] overflow-hidden rounded-3xl transition-colors duration-300 xl:block ${
          COVERS[node.slug]?.panel ?? PLAIN
        }`}
      >
        <motion.div
          key={node.slug}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex h-full flex-col justify-between gap-6 p-7"
        >
          {Art ? (
            <Art />
          ) : (
            node.coverImage.url && (
              <Image
                src={node.coverImage.url}
                alt=""
                width={800}
                height={500}
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            )
          )}
          <p className="line-clamp-3 text-base font-medium leading-relaxed">
            {node.brief}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RecentPosts;
