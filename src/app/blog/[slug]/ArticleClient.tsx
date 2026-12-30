"use client";
import React from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FiChevronLeft } from "react-icons/fi";
import { animationContainer, animationItemVariants } from "@/common/constants";
import { BlogType } from "@/types/blog";
import { COVERS } from "../_components/covers";
import Meta from "../_components/Meta";

type ArticleClientProps = { blog: BlogType; children: React.ReactNode };

const ArticleClient: React.FC<ArticleClientProps> = ({ blog, children }) => {
  const { node } = blog;
  const cover = COVERS[node.slug];

  return (
    <MotionConfig reducedMotion="user">
      <motion.article
        className="mt-16 md:mt-24"
        initial="initial"
        animate="animate"
        variants={animationContainer}
      >
        <motion.header variants={animationItemVariants}>
          <h1 className="max-w-[46rem] text-4xl font-bold leading-[1.06] tracking-tighter [text-wrap:balance] md:text-5xl">
            {node.title}
          </h1>
          <Meta
            node={node}
            className="mt-5 text-neutral-500 dark:text-neutral-400"
          />
        </motion.header>

        {cover && (
          <motion.div
            variants={animationItemVariants}
            className={`mt-10 overflow-hidden rounded-3xl p-6 md:p-8 ${cover.panel}`}
          >
            <div className="mx-auto max-w-[26rem]">
              <cover.Art />
            </div>
          </motion.div>
        )}

        <motion.div
          variants={animationItemVariants}
          className="mt-10 text-neutral-700 dark:text-neutral-300 [&_h2]:text-neutral-900 [&_h3]:text-neutral-900 dark:[&_h2]:text-neutral-100 dark:[&_h3]:text-neutral-100"
        >
          {children}
        </motion.div>

        <motion.footer variants={animationItemVariants} className="mt-14">
          <ul className="flex flex-wrap gap-3">
            {node.tags.map(({ name }) => (
              <li
                key={name}
                className="rounded-lg bg-neutral-200 px-3 py-2 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
              >
                {name}
              </li>
            ))}
          </ul>
          <Link
            href="/blog"
            className="mt-12 inline-flex items-center gap-1 text-neutral-500 transition-all hover:gap-2 hover:text-neutral-700 dark:text-neutral-300"
          >
            <FiChevronLeft aria-hidden="true" className="text-lg" />
            All posts
          </Link>
        </motion.footer>
      </motion.article>
    </MotionConfig>
  );
};

export default ArticleClient;
