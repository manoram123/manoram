import React from "react";
import { RobotHead } from "../projects/aikon/AiPhone";

const MOVE =
  "transition-all duration-500 ease-out motion-reduce:transition-none";

const Strength = ({
  title,
  text,
  className,
  children,
}: {
  title: string;
  text: string;
  className: string;
  children: React.ReactNode;
}) => (
  <div
    className={`group flex flex-col justify-between gap-6 overflow-hidden rounded-3xl p-6 ${className}`}
  >
    <svg
      viewBox="0 0 280 200"
      className="w-full max-w-[320px] overflow-visible xl:max-w-none"
      aria-hidden="true"
    >
      {children}
    </svg>
    <div>
      <h3 className="text-2xl font-bold leading-tight tracking-tight [text-wrap:balance]">
        {title}
      </h3>
      <p className="mt-2 text-base leading-relaxed">{text}</p>
    </div>
  </div>
);

// A small control panel. On hover the cursor flips the switch.
const Interfaces = () => (
  <Strength
    title="Interfaces that feel effortless"
    text="I design what I build, so the details survive all the way from the first sketch to the finished screen."
    className="bg-[#bfe8cf] text-[#0d2e1b]"
  >
    <rect x={20} y={10} width={150} height={74} rx={37} fill="#0d2e1b" />
    <circle
      cx={57}
      cy={47}
      r={28}
      fill="#fff"
      className={`${MOVE} group-hover:translate-x-[76px] group-hover:fill-[#ffe66b]`}
    />
    <circle cx={225} cy={47} r={37} fill="#ff7a59" />
    <path
      d="M209 48 l11 11 l21 -23"
      stroke="#fff"
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <rect x={20} y={104} width={242} height={82} rx={24} fill="#fff" />
    <path
      d="M46 145 H236"
      stroke="#bfe8cf"
      strokeWidth={12}
      strokeLinecap="round"
    />
    <path d="M46 145 H140" stroke="#3a72bf" strokeWidth={12} strokeLinecap="round" />
    <circle cx={140} cy={145} r={17} fill="#3a72bf" />
    <path
      d="M152 150 L152 194 L163 184 L172 202 L182 197 L173 180 L188 178 Z"
      fill="#0d2e1b"
      stroke="#fff"
      strokeWidth={4}
      strokeLinejoin="round"
      className={`${MOVE} group-hover:-translate-x-4 group-hover:-translate-y-[96px]`}
    />
  </Strength>
);

const Intelligence = () => (
  <Strength
    title="AI that does real work"
    text="Agents, MCP and smart search, connected to the product so they can get things done for people."
    className="bg-[#1c1145] text-white"
  >
    <g className={`${MOVE} group-hover:-translate-y-2`}>
      <svg x={18} y={22} width={176} height={159} viewBox="0 0 112 101">
        <RobotHead scene="invite" />
      </svg>
    </g>
    {[
      { y: 14, fill: "#ffe66b", move: "group-hover:translate-x-2" },
      { y: 78, fill: "#d8d0ff", move: "group-hover:-translate-x-2" },
      { y: 142, fill: "#ff7a59", move: "group-hover:translate-x-2" },
    ].map(({ y, fill, move }) => (
      <g key={y} className={`${MOVE} ${move}`}>
        <rect x={210} y={y} width={52} height={48} rx={15} fill={fill} />
        <path
          d={`M224 ${y + 25} l8 8 l16 -17`}
          stroke="#1c1145"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    ))}
  </Strength>
);

const Systems = () => (
  <Strength
    title="Systems that hold up"
    text="APIs, containers and cloud hosting that keep web and mobile apps running from the same foundation."
    className="bg-[#8dbbf2] text-[#12294a]"
  >
    {[
      { y: 10, light: "#ffe66b", move: "group-hover:-translate-y-1.5" },
      { y: 74, light: "#ff7a59", move: "" },
      { y: 138, light: "#bfe8cf", move: "group-hover:translate-y-1.5" },
    ].map(({ y, light, move }) => (
      <g key={y} className={`${MOVE} ${move}`}>
        <rect x={20} y={y} width={242} height={54} rx={16} fill="#12294a" />
        <circle cx={48} cy={y + 27} r={9} fill={light} />
        <circle cx={74} cy={y + 27} r={9} fill={light} fillOpacity={0.45} />
        <path
          d={`M176 ${y + 27} H238`}
          stroke="#fff"
          strokeOpacity={0.25}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <rect
          x={171}
          y={y + 22}
          width={72}
          height={10}
          rx={5}
          fill={light}
          className={`${MOVE} scale-x-[0.4] group-hover:scale-x-100`}
          style={{ transformOrigin: `171px ${y + 27}px` }}
        />
      </g>
    ))}
  </Strength>
);

const Strengths = () => (
  <div className="grid grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-5">
    <Interfaces />
    <Intelligence />
    <Systems />
  </div>
);

export default Strengths;
