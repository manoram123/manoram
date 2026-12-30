import React, { useState } from "react";
import { BsStars } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";
import {
  SiAlgolia,
  SiDigitalocean,
  SiDocker,
  SiMeta,
} from "react-icons/si";
import { AgentDiagram, AgentRequests } from "./AgentTools";
import SearchDemo from "./SearchDemo";
import Staircase from "./Staircase";
import Tech from "./Tech";

const MOVE =
  "transition-transform duration-700 ease-out motion-reduce:transition-none";

const Search = () => (
  <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#ff7a59] p-6 text-[#2e0b00] md:col-span-2 md:grid-cols-2 md:gap-12 md:p-12">
    <div>
      <h3 className="text-3xl font-bold leading-[1.05] tracking-tighter md:text-4xl">
        Search that forgives a typo
      </h3>
      <p className="mb-6 mt-4 max-w-md text-base leading-relaxed">
        Built Aikon&apos;s search with Algolia, so traders reach the right offer
        in a few keystrokes, even when they type in a hurry. Try the sample and
        misspell something.
      </p>
      <Tech items={[["Algolia", SiAlgolia]]} />
    </div>
    <SearchDemo />
  </div>
);

const Agent = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#1c1145] p-6 text-white md:col-span-2 md:grid-cols-2 md:gap-12 md:p-12">
      <div>
        <h3 className="text-3xl font-bold leading-[1.05] tracking-tighter md:text-4xl">
          An AI agent with real tools
        </h3>
        <p className="mb-6 mt-4 max-w-md text-base leading-relaxed text-[#d8d0ff]">
          Built the AI integrations and used the Model Context Protocol (MCP) to
          connect AI with the platform. A trader asks in plain language, and the
          agent picks the right tool for the job.
        </p>
        <AgentRequests active={active} onSelect={setActive} />
        <div className="mt-4">
          <Tech
            items={[
              ["AI agent", BsStars],
              ["MCP", FiShare2],
            ]}
          />
        </div>
      </div>
      <AgentDiagram active={active} />
    </div>
  );
};

// WhatsApp and Aikon as two halves of a plug, which connect on hover.
const Messaging = () => (
  <div className="group flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#bfe8cf] p-6 text-[#0d2e1b] md:p-8">
    <svg
      viewBox="0 0 440 240"
      className="w-full overflow-visible"
      aria-hidden="true"
    >
      <g className={`${MOVE} group-hover:translate-x-[19px]`}>
        <path
          d="M-60 200 C 0 200 -10 120 50 120"
          stroke="#0d2e1b"
          strokeWidth={14}
          fill="none"
        />
        <rect x={186} y={84} width={36} height={16} rx={5} fill="#0d2e1b" />
        <rect x={186} y={140} width={36} height={16} rx={5} fill="#0d2e1b" />
        <rect x={40} y={50} width={150} height={140} rx={38} fill="#1f9d57" />
        <FaWhatsapp x={77} y={82} size={76} color="#fff" />
      </g>
      <g className={`${MOVE} group-hover:-translate-x-[19px]`}>
        <path
          d="M500 40 C 440 40 450 120 390 120"
          stroke="#0d2e1b"
          strokeWidth={14}
          fill="none"
        />
        <rect x={250} y={50} width={150} height={140} rx={38} fill="#3a72bf" />
        <rect x={250} y={80} width={22} height={24} rx={5} fill="#12294a" />
        <rect x={250} y={136} width={22} height={24} rx={5} fill="#12294a" />
        <image href="/aikon.png" x={291} y={79} width={82} height={82} />
      </g>
    </svg>
    <div>
      <h3 className="text-2xl font-bold leading-tight tracking-tight">
        WhatsApp, wired into the platform
      </h3>
      <p className="mb-5 mt-2 text-base leading-relaxed">
        Connected Aikon to WhatsApp through Meta&apos;s Cloud API, so an offer
        can go from a chat straight to the platform.
      </p>
      <Tech
        items={[
          ["Meta Cloud API", SiMeta],
          ["WhatsApp", FaWhatsapp],
        ]}
      />
    </div>
  </div>
);

const Container = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={86} height={44} rx={5} fill={fill} />
    {[14, 28, 42, 56, 70].map((rib) => (
      <rect
        key={rib}
        x={rib}
        y={8}
        width={4}
        height={28}
        rx={2}
        fill="#12294a"
        fillOpacity={0.35}
      />
    ))}
  </g>
);

const WAVE =
  "q 22 -18 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0 t 44 0";

// Containers for Docker, carried across the ocean for DigitalOcean.
const Infrastructure = () => (
  <div className="group flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#3a72bf] p-6 text-white md:p-8">
    <svg
      viewBox="0 0 440 240"
      className="w-full overflow-visible"
      aria-hidden="true"
    >
      <circle cx={356} cy={52} r={30} fill="#ffe66b" />
      <g className={`${MOVE} group-hover:translate-x-4`}>
        {/* The last container drops into place on hover. */}
        <g className={`${MOVE} group-hover:translate-y-[26px]`}>
          <path d="M205 -60 V6" stroke="#12294a" strokeWidth={4} />
          <Container x={162} y={4} fill="#d8d0ff" />
        </g>
        <Container x={117} y={76} fill="#ff7a59" />
        <Container x={207} y={76} fill="#bfe8cf" />
        <Container x={72} y={122} fill="#ffe66b" />
        <Container x={162} y={122} fill="#d8d0ff" />
        <Container x={252} y={122} fill="#ff7a59" />
        <path d="M34 168 H400 L366 226 H78 Z" fill="#fff" />
        <path d="M344 168 V128 h38 v40 z" fill="#fff" />
        <rect x={354} y={138} width={18} height={12} rx={3} fill="#12294a" />
      </g>
      <path
        d={`M-70 210 ${WAVE} V320 H-70 Z`}
        fill="#8dbbf2"
        className={`${MOVE} group-hover:-translate-x-5`}
      />
      <path
        d={`M-92 228 ${WAVE} V320 H-92 Z`}
        fill="#d6e7fb"
        className={`${MOVE} group-hover:translate-x-5`}
      />
    </svg>
    <div className="relative -mx-6 -mb-6 bg-[#d6e7fb] px-6 pb-6 pt-2 text-[#12294a] md:-mx-8 md:-mb-8 md:px-8 md:pb-8">
      <h3 className="text-2xl font-bold leading-tight tracking-tight">
        Packed in Docker, shipped on DigitalOcean
      </h3>
      <p className="mb-5 mt-2 text-base leading-relaxed">
        Containerised Aikon&apos;s services with Docker and hosted them on
        DigitalOcean, so they behave the same way wherever they&apos;re deployed.
      </p>
      <Tech
        items={[
          ["Docker", SiDocker],
          ["DigitalOcean", SiDigitalocean],
        ]}
      />
    </div>
  </div>
);

const Solutions = () => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
    <Search />
    <Agent />
    <Messaging />
    <Infrastructure />
    <Staircase />
  </div>
);

export default Solutions;
