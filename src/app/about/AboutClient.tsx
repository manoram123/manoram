"use client";
import React from "react";
import { motion } from "framer-motion";
import { animationContainer, animationItemVariants } from "@/common/constants";
import PhotoGallery from "./PhotoGallery";
import ProfessionalExperience from "@/components/ProfessionalExperience";

import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

const AboutClient = () => {
  return (
    <div className="mt-16 md:mt-24">
      <motion.div
        className="flex flex-col gap-24"
        initial="initial"
        animate="animate"
        variants={animationContainer}
      >
        <div>
          <motion.h1
            variants={animationItemVariants}
            className="text-3xl md:text-4xl font-bold tracking-tighter"
          >
            About Me
          </motion.h1>
          <motion.p
            variants={animationItemVariants}
            className="text-neutral-500 dark:text-neutral-400 mt-2"
          >
            Hello World! I am a software developer and UI designer.
          </motion.p>
        </div>

        <PhotoGallery />

        <motion.div
          variants={animationItemVariants}
          className="grid grid-cols-4 gap-3"
        >
          <p className="col-span-4 md:col-span-1 text-neutral-500 text-lg md:text-sm">
            About
          </p>
          <div className="col-span-4 md:col-span-2 tracking-wider">
            <p className="">
              I'm a dedicated web developer, passionate about creating polished
              websites using cutting-edge technologies. During work hours, I
              focus on seamlessly blending creativity and technical precision.
              My approach reflects a commitment to excellence in both the
              digital and personal spheres.
            </p>
            <p className="mt-3">
              Off-duty, you'll find me strategically navigating video games or
              refining my discipline through music practice.
            </p>
          </div>
        </motion.div>

        <ProfessionalExperience />

        <motion.div
          variants={animationItemVariants}
          className="grid grid-cols-4 gap-3"
        >
          <p className="col-span-4 md:col-span-1 text-neutral-500 text-lg md:text-sm">
            Connect
          </p>
          <div className="col-span-4 md:col-span-2 tracking-wider flex flex-col gap-6">
            <p>
              Feel free to contact me via my social media links. I appreciate
              your outreach.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {
                [
                  { name: "Email", link: "mailto:baudelmanoram123@gmail.com", icon: <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 12h14a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4V6"></path></svg></> },
                  { name: "Github", link: "https://github.com/manoram123", icon: <><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.9 8.208 11.387.569.111.123.655.363.628 1.54-.154 3.001-.605 4.333-1.338.709-.39 1.453-.354 2.024.101.539.425 1.386.87 2.382.87.996 0 1.843-.445 2.382-.87.57-.454 1.314-.49 2.024-.101 1.333.733 2.794 1.184 4.333 1.338.24.027.196-.516.363-.628 4.77-1.487 8.208-6.087 8.208-11.387 0-6.627-5.374-12-12-12z"/></svg></> },
                  { name: "LinkedIn", link: "https://www.linkedin.com/in/manoram-baudel-6158b91b9/", icon: <><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-1.103 0-2 .897-2 2v22c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V2c0-1.103-.897-2-2-2zM9 19c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5zm6-9h-1.5v2c0 1.103-.897 2-2 2s-2-.897-2-2V9H9v-2h2V6c0-1.103.897-2 2-2s2 .897 2 2v3z"/></svg></> },
                  { name: "Instagram", link: "https://www.instagram.com/manoram_baudel/", icon: <><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M7.8 2h8.4C18.1 2 22 5.9 22 12v8c0 6.1-4.9 11-11 11H7.8c-6.1 0-11-4.9-11-11v-8C6.8 5.9 10.7 2 7.8 2zm0 2C4.1 4 2 6.1 2 10v8c0 3.9 3.2 7 7 7h8.4c3.8 0 7-3.1 7-7v-8c0-3.9-3.2-7-7-7H7.8zm6 4v3c0 .5-.5 1-1 1h-.3c-.5 0-.9-.4-1-.9l-.5-2.1-2.2.2c-.6.1-1-.4-1-1V6c0-.5.5-1 1-1h2.3c.5 0 1 .5 1 1zm-3 0V6h-1v2h1zm4 10c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"/></svg></> },
                ].map((val, idx) => (
                  <Link
                    key={idx}
                    href={val.link}
                    target="_blank"
                    className="flex items-center gap-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors border dark:border-neutral-800 px-4 py-4"
                  >
                    <span className="text-xl">{val.icon}</span>
                    <span>{val.name}</span>
                    <span className="ms-auto">
                      <FiArrowUpRight className="text-lg" />
                    </span>
                  </Link>
                ))
              }
              <Link
                href={"/social-links"}
                className="col-span-2 mt-2 flex gap-1 items-center text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 hover:dark:text-neutral-300 transition-colors"
              >
                <FiArrowUpRight className="text-lg" /> More ways to connect
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutClient;