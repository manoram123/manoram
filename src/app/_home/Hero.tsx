import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { BsMortarboard } from "react-icons/bs";
import { FiArrowUpRight, FiDownload, FiMapPin } from "react-icons/fi";
import { animationItemVariants, CV_FILE } from "@/common/constants";
import ProfileImage from "@/public/images/manoram.jpg";
import { Stage, STAGES } from "./Stages";

const ORDER: Array<Stage> = ["design", "build", "ship"];
const STAGE_TIME = 2200;

const Hero = () => {
  const [stage, setStage] = useState<Stage>("design");
  const reduceMotion = useReducedMotion();
  const timers = useRef<Array<number>>([]);

  const stopIntro = () => timers.current.forEach(window.clearTimeout);

  const choose = (next: Stage) => {
    stopIntro();
    setStage(next);
  };

  // Plays from design to ship once, unless the visitor picks a stage first.
  useEffect(() => {
    if (reduceMotion) {
      setStage("ship");
      return;
    }
    timers.current = [
      window.setTimeout(() => setStage("build"), STAGE_TIME),
      window.setTimeout(() => setStage("ship"), STAGE_TIME * 2),
    ];
    return stopIntro;
  }, [reduceMotion]);

  const word = (name: Stage) => (
    <button
      type="button"
      aria-pressed={stage === name}
      onClick={() => choose(name)}
      className={`relative isolate -mx-[0.04em] rounded-lg px-[0.08em] tracking-tighter outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-[#2457d6] ${
        stage === name ? "text-white" : ""
      }`}
    >
      {/* An underline that fills up behind the active word. */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 -z-10 rounded-lg transition-[height] duration-300 ease-out motion-reduce:transition-none ${
          stage === name
            ? "h-full bg-[#2457d6]"
            : "h-[0.06em] bg-neutral-300 dark:bg-neutral-700"
        }`}
      />
      {name}
    </button>
  );

  const { title, text, panel, activeTab, artifact } = STAGES[stage];

  return (
    <>
      <div className="mx-auto mt-14 w-full px-5 md:mt-20 md:w-3/5 md:px-0">
        <motion.div
          variants={animationItemVariants}
          className="flex items-center gap-4"
        >
          <Image
            className="h-16 w-16 rounded-full object-cover"
            width={160}
            height={160}
            priority
            src={ProfileImage}
            alt="Manoram Baudel"
          />
          <div>
            <p className="text-lg font-bold tracking-tight">Manoram Baudel</p>
            <p className="text-neutral-500 dark:text-neutral-400">
              Senior Full Stack Engineer
            </p>
          </div>
        </motion.div>

        <motion.h1
          variants={animationItemVariants}
          className="mt-8 max-w-4xl text-[2.6rem] font-bold leading-[1.12] tracking-tighter xl:text-[4.2rem] xl:leading-[1.08]"
        >
          I {word("design")}, {word("build")} and {word("ship")} digital
          products.
        </motion.h1>

        <motion.div
          variants={animationItemVariants}
          className="mt-8 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-8"
        >
          <div className="max-w-xl">
            <p className="text-lg leading-relaxed text-neutral-500 dark:text-neutral-400">
              Since 2021 I&apos;ve worked on web, mobile and AI products with
              four teams, from the first screen to the infrastructure behind it.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-neutral-500 dark:text-neutral-400">
              <p className="flex items-center gap-2">
                <FiMapPin />
                <span>Kathmandu, Nepal</span>
              </p>
              <p className="flex items-center gap-2">
                <BsMortarboard />
                <span>Coventry University, London</span>
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3 xl:max-w-[21rem]">
            <Link
              href="/projects"
              className="rounded-full bg-neutral-900 px-5 py-3 font-semibold text-white outline-none transition-colors hover:bg-neutral-700 focus-visible:ring-2 focus-visible:ring-[#2457d6] focus-visible:ring-offset-2 dark:bg-white dark:text-neutral-900 dark:ring-offset-neutral-950 dark:hover:bg-neutral-300"
            >
              See my work
            </Link>
            <a
              href={CV_FILE}
              download
              className="flex items-center gap-2 rounded-full bg-neutral-100 px-5 py-3 font-semibold outline-none transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-[#2457d6] focus-visible:ring-offset-2 dark:bg-neutral-800 dark:ring-offset-neutral-950 dark:hover:bg-neutral-700"
            >
              <FiDownload aria-hidden="true" /> Download CV
            </a>
            <Link
              href="/social-links"
              className="flex items-center gap-1 rounded-full px-3 py-3 text-neutral-500 transition-colors hover:text-neutral-700 dark:text-neutral-400 hover:dark:text-neutral-300"
            >
              <FiArrowUpRight className="text-lg" /> More ways to connect
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.section
        variants={animationItemVariants}
        className="mx-auto mt-12 w-full px-5 md:w-3/5 md:px-0"
      >
        <div
          className={`grid grid-cols-1 gap-8 rounded-3xl p-5 pt-6 transition-colors duration-500 motion-reduce:transition-none md:p-8 xl:grid-cols-2 xl:gap-10 xl:p-10 ${panel}`}
        >
          <div className="flex flex-col justify-between gap-6">
            <div className="flex gap-2">
              {ORDER.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={stage === name}
                  onClick={() => choose(name)}
                  className={`rounded-full border-2 px-4 py-1.5 font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                    stage === name
                      ? activeTab
                      : "border-current hover:bg-[#8fb0e8]/25"
                  }`}
                >
                  {STAGES[name].name}
                </button>
              ))}
            </div>
            <div className="min-h-[9.5rem] xl:min-h-[13rem]">
              <h2 className="max-w-md text-3xl font-bold leading-[1.05] tracking-tighter [text-wrap:balance] xl:text-[2.6rem]">
                {title}
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed">{text}</p>
            </div>
          </div>
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mx-auto h-[400px] w-full max-w-[400px] xl:mr-0 xl:h-[466px]"
          >
            {artifact}
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default Hero;
