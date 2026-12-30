"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { animationContainer, animationItemVariants } from "@/common/constants";
import { BlogType } from "@/types/blog";
import Book from "./_components/Book";
import { COVERS } from "./_components/covers";
import Meta from "./_components/Meta";

const FOCUS =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#2457d6] focus-visible:ring-offset-4 dark:ring-offset-neutral-950";

// An article written for this site, as a book to open.
const Feature = ({ node, opening }: BlogType & { opening?: Array<string> }) => (
  <Link
    href={`/blog/${node.slug}`}
    className={`group block max-w-[26rem] rounded-2xl ${FOCUS}`}
  >
    <Book node={node} opening={opening} />
    <p className="mt-10 text-base leading-relaxed text-neutral-700 [text-wrap:pretty] dark:text-neutral-300">
      {node.brief}
    </p>
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
      <span className="rounded-full bg-[#2457d6] px-5 py-2.5 font-semibold text-white">
        Read article
      </span>
      <Meta node={node} className="text-neutral-500 dark:text-neutral-400" />
    </div>
  </Link>
);

const Post = ({ node }: BlogType) => (
  <Link
    href={`/blog/${node.slug}`}
    className={`group flex items-center gap-5 rounded-2xl md:gap-8 ${FOCUS}`}
  >
    {node.coverImage.url && (
      <Image
        src={node.coverImage.url}
        alt=""
        width={400}
        height={300}
        className="aspect-[4/3] w-28 shrink-0 rounded-2xl object-cover md:w-44"
      />
    )}
    <div>
      <h2 className="text-lg font-bold leading-snug tracking-tight decoration-2 underline-offset-4 group-hover:underline md:text-xl">
        {node.title}
      </h2>
      <Meta
        node={node}
        className="mt-2 text-neutral-500 dark:text-neutral-400"
      />
    </div>
  </Link>
);

type BlogClientProps = {
  blogs: Array<BlogType>;
  openings: Record<string, Array<string>>;
};

const BlogClient: React.FC<BlogClientProps> = ({ blogs, openings }) => (
  <MotionConfig reducedMotion="user">
    <motion.div
      className="mt-16 md:mt-24"
      initial="initial"
      animate="animate"
      variants={animationContainer}
    >
      <motion.h1
        variants={animationItemVariants}
        className="text-3xl font-bold tracking-tighter md:text-4xl"
      >
        Blog
      </motion.h1>
      <motion.p
        variants={animationItemVariants}
        className="mt-2 text-neutral-500 dark:text-neutral-400"
      >
        Notes on animation, working with AI and building for the web.
      </motion.p>

      <div className="mt-10 grid gap-x-10 gap-y-16 md:mt-14 lg:grid-cols-2">
        {blogs.map(({ node }) => {
          const isBook = Boolean(COVERS[node.slug]);
          return (
            <motion.div
              key={node.slug}
              variants={animationItemVariants}
              className={isBook ? "" : "lg:col-span-2"}
            >
              {isBook ? (
                <Feature node={node} opening={openings[node.slug]} />
              ) : (
                <Post node={node} />
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  </MotionConfig>
);

export default BlogClient;
