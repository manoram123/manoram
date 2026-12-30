"use client";
import { FiChevronRight } from "react-icons/fi";
import { motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { animationContainer, animationItemVariants } from "@/common/constants";
import { BlogType } from "@/types/blog";
import { ProjectType } from "@/types/project";
import HoverImage from "@/components/HoverImage";
import Hero from "./_home/Hero";
import SelectedWork from "./_home/SelectedWork";
import Strengths from "./_home/Strengths";

type HomeProps = {
  blogs?: Array<BlogType>;
  projects: Array<ProjectType>;
};

// The same container as the navbar, so their edges line up.
const CONTAINER = "mx-auto w-full px-5 md:w-3/5 md:px-0";
const HEADING =
  "mb-6 text-2xl font-bold tracking-tighter md:mb-8 md:text-4xl";

const HomeClient: React.FC<HomeProps> = ({ blogs, projects }) => {
  return (
    <main className="">
      <MotionConfig reducedMotion="user">
        <motion.div
          initial="initial"
          animate="animate"
          variants={animationContainer}
        >
          <Hero />

          <section className={`${CONTAINER} mt-20 md:mt-28`}>
            <h2 className={HEADING}>Selected work</h2>
            <SelectedWork projects={projects} />
          </section>

          <section className={`${CONTAINER} mt-20 md:mt-28`}>
            <h2 className={HEADING}>What I bring to a team</h2>
            <Strengths />
          </section>

          <div className={`${CONTAINER} mt-20 md:mt-28`}>
            <motion.div variants={animationItemVariants}>
              {blogs && blogs.length > 0 ? (
                <div className="flex flex-col gap-12">
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Recent Posts
                  </p>
                  <div className="flex flex-col gap-8">
                    {blogs.map((blog) => {
                      return <HoverImage key={blog.node.slug} blog={blog} />;
                    })}
                    <div className="flex">
                      <Link
                        href={"/blog"}
                        className="flex gap-1 hover:gap-2 items-center text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 hover:dark:text-neutral-300 transition-all"
                      >
                        View All
                        <FiChevronRight className="text-lg" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-neutral-400 dark:text-neutral-600 italic">
                  No Recent Posts
                </p>
              )}
            </motion.div>
          </div>
        </motion.div>
      </MotionConfig>
    </main>
  );
};

export default HomeClient;
