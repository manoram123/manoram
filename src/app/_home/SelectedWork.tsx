import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { ProjectType } from "@/types/project";
import Placeholder from "@/public/images/placeholder.jpg";
import { FeedPhone, OffersBrowser } from "../projects/aikon/mockups";

const SHADOW = "drop-shadow-[0_18px_30px_rgba(10,25,50,0.28)]";
const LIFT =
  "transition-transform duration-500 ease-out motion-reduce:transition-none";

const SelectedWork = ({ projects }: { projects: Array<ProjectType> }) => (
  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
    <Link
      href="/projects/aikon"
      className="group relative flex h-[560px] flex-col overflow-hidden rounded-3xl bg-[#3a72bf] p-6 text-white outline-none ring-offset-2 ring-offset-white focus-visible:ring-4 focus-visible:ring-[#3a72bf] dark:ring-offset-neutral-950 md:p-8 lg:col-span-2 xl:h-[480px] xl:p-10"
    >
      <div className="relative z-[1] xl:w-[42%]">
        <h3 className="text-3xl font-bold leading-[1.05] tracking-tighter xl:text-[2.6rem]">
          Aikon Platform
        </h3>
        <p className="mt-4 text-base leading-relaxed">
          An AI-powered platform where electronics wholesalers trade worldwide.
          I built its web app and work on the APIs, search, AI and
          infrastructure behind it.
        </p>
        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-[#12294a]">
          Read the case study
          <FiArrowRight
            aria-hidden="true"
            className={`${LIFT} group-hover:translate-x-1`}
          />
        </span>
      </div>
      <OffersBrowser
        className={`absolute left-6 top-[300px] w-[160%] xl:left-[50%] xl:top-[14%] xl:w-[82%] ${SHADOW} ${LIFT} group-hover:-translate-x-2`}
      />
      <FeedPhone
        className={`absolute -bottom-[34%] right-6 w-[44%] md:w-[34%] xl:-bottom-[18%] xl:right-[5%] xl:w-[24%] ${SHADOW} ${LIFT} group-hover:-translate-y-4`}
      />
    </Link>

    {projects.map(({ name, slug, node }) => (
      <Link
        key={slug}
        href={`/projects/${slug}`}
        className="group overflow-hidden rounded-3xl bg-neutral-100 outline-none ring-offset-2 ring-offset-white focus-visible:ring-4 focus-visible:ring-[#3a72bf] dark:bg-neutral-900 dark:ring-offset-neutral-950"
      >
        <div className="aspect-[16/10] overflow-hidden">
          <Image
            src={node?.coverImage?.url || Placeholder}
            alt=""
            width={900}
            height={560}
            className={`h-full w-full object-cover ${LIFT} group-hover:scale-105`}
          />
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold leading-tight tracking-tight">
            {/* "EStore: E-Commerce..." is shown as "EStore". */}
            {name.split(":")[0]}
          </h3>
          <p className="mt-2 line-clamp-2 text-base leading-relaxed text-neutral-500 dark:text-neutral-400">
            {node?.brief}
          </p>
        </div>
      </Link>
    ))}
  </div>
);

export default SelectedWork;
