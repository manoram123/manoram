"use client";
import React, { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { IconType } from "react-icons";
import { BiLogoPostgresql } from "react-icons/bi";
import { BsGithub, BsStars } from "react-icons/bs";
import { FaFigma, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiAlgolia,
  SiDigitalocean,
  SiDocker,
  SiMeta,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  TbBrandDjango,
  TbBrandNextjs,
  TbBrandReactNative,
  TbPlugConnected,
} from "react-icons/tb";
import { animationContainer, animationItemVariants } from "@/common/constants";
import Monster from "./Monster";

type Tool = { name: string; icon: IconType; use: string };

const GROUPS: Array<{ name: string; summary: string; tools: Array<Tool> }> = [
  {
    name: "Interfaces",
    summary: "Web apps and sites, from the first layout to the finished screen.",
    tools: [
      {
        name: "React",
        icon: FaReact,
        use: "Interactive interfaces made of reusable parts, so a product can grow without getting harder to change.",
      },
      {
        name: "Next.js",
        icon: TbBrandNextjs,
        use: "Full web applications with fast page loads, search-friendly pages and server code in one place.",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        use: "Code that catches mistakes before it runs and stays clear as the codebase grows.",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        use: "Consistent, responsive styling that's quick to build and easy to adjust.",
      },
      {
        name: "Figma",
        icon: FaFigma,
        use: "Layouts, flows and details worked out before any code is written.",
      },
    ],
  },
  {
    name: "Mobile",
    summary: "Apps for iOS and Android.",
    tools: [
      {
        name: "React Native",
        icon: TbBrandReactNative,
        use: "Native apps for iOS and Android from a single codebase.",
      },
    ],
  },
  {
    name: "AI",
    summary: "Connecting AI to live products, so it can get things done.",
    tools: [
      {
        name: "AI integrations",
        icon: BsStars,
        use: "AI built into the product itself, to understand requests, automate tasks and surface what matters.",
      },
      {
        name: "MCP",
        icon: TbPlugConnected,
        use: "The Model Context Protocol, a standard way to give AI agents safe access to real tools and data.",
      },
    ],
  },
  {
    name: "APIs and data",
    summary: "The servers, databases, search and messaging behind a product.",
    tools: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        use: "APIs and backend services that serve web and mobile apps alike.",
      },
      {
        name: "Django",
        icon: TbBrandDjango,
        use: "Python backends with authentication, admin and data handling built in.",
      },
      {
        name: "PostgreSQL",
        icon: BiLogoPostgresql,
        use: "Relational data that has to stay accurate and quick to query.",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        use: "Flexible, document-based data for products whose structure is still changing.",
      },
      {
        name: "Algolia",
        icon: SiAlgolia,
        use: "Instant search that handles typos, filters and ranking.",
      },
      {
        name: "Meta Cloud APIs",
        icon: SiMeta,
        use: "WhatsApp messaging connected directly to a product's own workflows.",
      },
    ],
  },
  {
    name: "Infrastructure",
    summary: "Packaging, hosting and releasing the work.",
    tools: [
      {
        name: "Docker",
        icon: SiDocker,
        use: "Services packaged so they run the same way on every machine.",
      },
      {
        name: "DigitalOcean",
        icon: SiDigitalocean,
        use: "Cloud servers for hosting and running applications in production.",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        use: "Quick, repeatable releases for web apps, with a preview of every change.",
      },
      {
        name: "GitHub",
        icon: BsGithub,
        use: "Version control, code review and a clear history of every change.",
      },
    ],
  },
];

const TechClient = () => {
  const [selected, setSelected] = useState(GROUPS[0].tools[0]);

  return (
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
          Technologies
        </motion.h1>
        <motion.p
          variants={animationItemVariants}
          className="mt-2 text-neutral-500 dark:text-neutral-400"
        >
          The tools I work with. Pick one to feed the monster.
        </motion.p>

        <motion.div
          variants={animationItemVariants}
          className="mt-10 grid grid-cols-1 gap-10 md:mt-14 xl:grid-cols-[1fr_340px] xl:gap-12"
        >
          {/* Stays in view, above the list on small screens and beside it on
              large ones. */}
          <div className="sticky top-14 z-[1] -mx-5 self-start bg-white px-5 py-3 dark:bg-neutral-950 md:mx-0 md:px-0 xl:top-20 xl:order-2 xl:py-0">
            <div
              aria-live="polite"
              className="flex min-h-[10.25rem] items-center gap-4 overflow-hidden rounded-2xl bg-[#2457d6] p-5 text-white md:min-h-[12rem] xl:min-h-[33rem] xl:flex-col xl:items-start xl:justify-between xl:rounded-3xl xl:p-8"
            >
              <Monster
                name={selected.name}
                icon={selected.icon}
                className="w-[88px] shrink-0 self-end md:w-28 xl:mt-8 xl:w-[200px] xl:self-center"
              />
              <div className="xl:min-h-[10.5rem]">
                <p className="text-xl font-bold tracking-tight md:text-2xl xl:text-3xl">
                  {selected.name}
                </p>
                <p className="mt-1 leading-relaxed xl:mt-3 xl:text-base xl:leading-relaxed">
                  {selected.use}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-9">
            {GROUPS.map(({ name, summary, tools }) => (
              <section key={name}>
                <h2 className="text-lg font-bold tracking-tight">{name}</h2>
                <p className="mb-3 text-neutral-500 dark:text-neutral-400">
                  {summary}
                </p>
                <ul className="grid grid-cols-2 gap-1">
                  {tools.map((tool) => {
                    const active = tool.name === selected.name;
                    return (
                      <li key={tool.name}>
                        <button
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelected(tool)}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-3 text-left text-[15px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#2457d6] focus-visible:ring-offset-2 dark:ring-offset-neutral-950 md:gap-3 md:px-3 md:text-base ${
                            active
                              ? "bg-[#2457d6] text-white"
                              : "text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
                          }`}
                        >
                          <tool.icon
                            aria-hidden="true"
                            className="shrink-0 text-2xl"
                          />
                          {tool.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
};

export default TechClient;
