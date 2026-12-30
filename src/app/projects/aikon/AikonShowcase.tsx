"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { FiArrowUpRight, FiChevronLeft, FiGlobe } from "react-icons/fi";
import { animationContainer, animationItemVariants } from "@/common/constants";
import { PROJECTS } from "@/common/projects";
import AiDemo from "./AiDemo";
import MyWork from "./MyWork";
import Solutions from "./Solutions";
import { FeatureGrid, MessageToOffer } from "./features";
import {
  ChatPhone,
  FeedPhone,
  MessagesBrowser,
  OffersBrowser,
} from "./mockups";

const LINKS = [
  { name: "Web app", href: "https://web.aikon.app", icon: <FiGlobe /> },
  {
    name: "App Store",
    href: "https://apps.apple.com/us/app/aikon/id6541762807",
    icon: <FaApple />,
  },
  {
    name: "Google Play",
    href: "https://play.google.com/store/apps/details?id=app.aikon.business",
    icon: <FaGooglePlay />,
  },
];

const FACTS = [
  ["Role", "Full Stack Engineer"],
  ["Company", "OAN Solutions LLC"],
  ["Platforms", "Web, iOS, Android"],
  ["Traders", "4,000+ registered"],
];

// The same tags the Projects list shows for Aikon.
const TAGS = PROJECTS.find(({ slug }) => slug === "aikon")?.node?.tags;

// Matches the text column on the other pages.
const COLUMN = "px-5 md:px-0 md:w-3/5 mx-auto";
// Gives the visuals more room than the text.
const WIDE = "px-3 md:px-0 md:w-[86%] max-w-[1200px] mx-auto w-full";
const PANEL = "rounded-3xl p-6 md:p-12";
const SHADOW = "drop-shadow-[0_18px_30px_rgba(10,25,50,0.28)]";
const LIFT =
  "transition-transform duration-500 ease-out motion-reduce:transition-none";

const Heading = ({ title, text }: { title: string; text: string }) => (
  <div className={`${COLUMN} mb-8 md:mb-10`}>
    <h2 className="text-2xl font-bold tracking-tighter md:text-3xl">{title}</h2>
    <p className="mt-3 text-base leading-relaxed text-neutral-500 dark:text-neutral-400">
      {text}
    </p>
  </div>
);

const AikonShowcase = () => {
  const router = useRouter();

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28"
        initial="initial"
        animate="animate"
        variants={animationContainer}
      >
        <div className={COLUMN}>
          <motion.p
            variants={animationItemVariants}
            className="flex items-center gap-2 text-base"
          >
            2024 - Present
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              &#x2022;
            </span>
            <Link
              href="https://aikon.app"
              target="_blank"
              className="flex items-center gap-1 text-sm text-neutral-500 transition-colors hover:text-neutral-700 dark:hover:text-neutral-300"
            >
              <FiArrowUpRight className="text-lg" />
              Visit Project
            </Link>
          </motion.p>
          <motion.h1
            variants={animationItemVariants}
            className="mt-3 text-3xl font-bold tracking-tighter md:text-4xl"
          >
            Aikon Platform
          </motion.h1>
          <motion.p
            variants={animationItemVariants}
            className="mt-5 text-lg leading-relaxed text-neutral-500 dark:text-neutral-400"
          >
            Aikon is where electronics wholesalers find their next deal. They
            post what they&apos;re buying or selling, meet traders from around
            the world and take it from there, with an AI agent helping along the
            way.
          </motion.p>
          <motion.div
            variants={animationItemVariants}
            className="mt-6 flex flex-wrap gap-3"
          >
            {LINKS.map(({ name, href, icon }) => (
              <Link
                key={name}
                href={href}
                target="_blank"
                className="flex items-center gap-2 rounded-md border px-4 py-2.5 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
              >
                {icon}
                {name}
              </Link>
            ))}
          </motion.div>
        </div>

        <motion.div variants={animationItemVariants} className={WIDE}>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#3a72bf] md:aspect-[16/10]">
            {/* Echoes the speech bubble in the Aikon logo. */}
            <svg
              viewBox="0 0 400 400"
              className="absolute -right-[12%] -top-[22%] w-[90%] md:w-[62%]"
              aria-hidden="true"
            >
              <path
                d="M200 20 A180 180 0 1 0 300 350 L380 392 V200 A180 180 0 0 0 200 20 Z M200 66 A134 134 0 1 1 200 334 A134 134 0 1 1 200 66 Z"
                fill="#5b8fd6"
                fillRule="evenodd"
              />
            </svg>
            <OffersBrowser
              className={`absolute left-[7%] top-[7%] w-[150%] md:left-[5%] md:top-[9%] md:w-[80%] ${SHADOW}`}
            />
            <ChatPhone
              className={`absolute -bottom-[16%] left-[5%] w-[43%] md:-bottom-[14%] md:left-auto md:right-[27%] md:w-[19%] ${SHADOW} ${LIFT} group-hover:-translate-y-4`}
            />
            <FeedPhone
              className={`absolute -bottom-[5%] right-[5%] w-[47%] md:-bottom-[5%] md:right-[3.5%] md:w-[22%] ${SHADOW} ${LIFT} group-hover:-translate-y-2`}
            />
          </div>
          <dl className="mx-auto mt-8 grid grid-cols-2 gap-x-4 gap-y-6 px-2 md:w-[70%] md:grid-cols-4 md:px-0">
            {FACTS.map(([term, value]) => (
              <div key={term}>
                <dt className="text-neutral-500 dark:text-neutral-400">
                  {term}
                </dt>
                <dd className="mt-1 text-base">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <section className={WIDE}>
          <div className={`${PANEL} bg-[#d8d0ff] text-[#1c1145]`}>
            <AiDemo />
          </div>
        </section>

        <section>
          <Heading
            title="From a messy message to a clean offer"
            text="Wholesalers live in WhatsApp. They can send Aikon an offer the way they'd type it to a friend, and it's published as a structured listing that others can filter and find."
          />
          <div className={WIDE}>
            <div className={`${PANEL} bg-[#bfe8cf]`}>
              <MessageToOffer />
            </div>
          </div>
        </section>

        <section>
          <Heading
            title="Built for how traders really work"
            text="Wholesale runs on discretion, speed and trust, often across several languages at once. These are the parts of Aikon that take care of that."
          />
          <div className={WIDE}>
            <FeatureGrid />
          </div>
        </section>

        <section>
          <Heading
            title="All of Aikon, in a browser tab"
            text="I developed the web version of Aikon. It gives traders at a desk the room to follow several deals side by side, with every conversation tied to the offer it's about."
          />
          <div className={WIDE}>
            <div className="overflow-hidden rounded-3xl bg-[#ffe66b] pl-6 pt-6 md:px-16 md:pt-16">
              <MessagesBrowser
                className={`w-[190%] max-w-none md:w-full ${SHADOW} -mb-[19%] md:-mb-[10%]`}
              />
            </div>
          </div>
        </section>

        <section className={WIDE}>
          <div className={`${PANEL} bg-[#12294a] text-white`}>
            <h2 className="max-w-xl text-3xl font-bold leading-[1.05] tracking-tighter md:text-5xl">
              What I build at Aikon
            </h2>
            <div className="mt-8 md:mt-4">
              <MyWork />
            </div>
          </div>
        </section>

        <section>
          <Heading
            title="The engineering behind it"
            text="The solutions I worked out for some of Aikon's biggest technical challenges, from search and AI to messaging and infrastructure."
          />
          <div className={WIDE}>
            <Solutions />
          </div>
        </section>

        <div className={`${COLUMN} w-full`}>
          <p className="mb-6">Tags</p>
          <div className="flex flex-wrap gap-3">
            {TAGS?.map(({ name }) => (
              <div
                key={name}
                className="rounded-lg bg-neutral-200 px-3 py-2 capitalize text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
              >
                <span>{name}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => router.back()}
            className="mt-24 flex items-center gap-1 text-neutral-500 transition-all hover:gap-2 hover:text-neutral-700 dark:text-neutral-300"
          >
            <FiChevronLeft className="text-lg" />
            Go Back
          </button>
        </div>
      </motion.div>
    </MotionConfig>
  );
};

export default AikonShowcase;
