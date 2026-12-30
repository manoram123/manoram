import React from "react";
import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { FiBell, FiEyeOff, FiList, FiUsers } from "react-icons/fi";
import { RobotHead, Scene } from "./AiPhone";

type Tool = {
  name: string;
  icon: IconType;
  scene: Scene;
  request: string;
  result: string;
};

const TOOLS: Array<Tool> = [
  {
    name: "Offers",
    icon: FiList,
    scene: "stock",
    request: "Find sealed iPhones in the EU",
    result: "Searches live offers and brings back the closest match.",
  },
  {
    name: "Alerts",
    icon: FiBell,
    scene: "nudge",
    request: "Tell me when Galaxy stock lands",
    result: "Sets an alert and speaks up when a matching offer is posted.",
  },
  {
    name: "Contacts",
    icon: FiUsers,
    scene: "invite",
    request: "Invite Polaris Games",
    result: "Prepares the invite and waits for the trader's go-ahead.",
  },
  {
    name: "Privacy",
    icon: FiEyeOff,
    scene: "incognito",
    request: "Hide my company name",
    result: "Switches the offer to incognito.",
  },
];

const WIRE = "#4a3a86";
const LEMON = "#ffe66b";

export const AgentRequests = ({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (index: number) => void;
}) => (
  <div>
    <div className="flex flex-col items-start gap-2">
      {TOOLS.map(({ request }, i) => (
        <button
          key={request}
          type="button"
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
          className={`rounded-2xl rounded-bl-md px-4 py-2.5 text-left font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white ${
            i === active
              ? "bg-[#ffe66b] text-[#1c1145]"
              : "bg-[#35276b] text-white hover:bg-[#4a3a86]"
          }`}
        >
          {request}
        </button>
      ))}
    </div>
    <p aria-live="polite" className="mt-5 min-h-[3rem] text-base text-[#d8d0ff]">
      {TOOLS[active].result}
    </p>
  </div>
);

export const AgentDiagram = ({ active }: { active: number }) => (
  <svg
    viewBox="0 0 480 420"
    className="w-full"
    role="img"
    aria-label={`The Aikon AI agent uses MCP to reach the ${TOOLS[active].name} tool`}
  >
    {TOOLS.map(({ name }, i) => (
      <path
        key={name}
        d={`M250 210 C 300 210 280 ${50 + i * 107} 338 ${50 + i * 107}`}
        stroke={WIRE}
        strokeWidth={6}
        fill="none"
      />
    ))}
    <path d="M110 210 H200" stroke={WIRE} strokeWidth={6} />

    {/* The request travels from the agent, through MCP, to one tool. */}
    <motion.path
      key={active}
      d={`M110 210 H250 C 300 210 280 ${50 + active * 107} 338 ${
        50 + active * 107
      }`}
      stroke={LEMON}
      strokeWidth={6}
      strokeLinecap="round"
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    />

    <svg x={0} y={152} width={124} height={112} viewBox="0 0 112 101">
      <RobotHead scene={TOOLS[active].scene} />
    </svg>

    <rect x={172} y={165} width={92} height={90} rx={26} fill="#d8d0ff" />
    <text
      x={218}
      y={219}
      fontSize={26}
      fontWeight={800}
      textAnchor="middle"
      fill="#1c1145"
    >
      MCP
    </text>

    {TOOLS.map(({ name, icon: Icon }, i) => {
      const y = 12 + i * 107;
      const selected = i === active;
      return (
        <g key={name}>
          <rect
            x={334}
            y={y}
            width={142}
            height={76}
            rx={20}
            fill={selected ? LEMON : "#35276b"}
            className="transition-colors duration-500 motion-reduce:transition-none"
          />
          <Icon
            x={347}
            y={y + 27}
            size={22}
            color={selected ? "#1c1145" : "#d8d0ff"}
          />
          <text
            x={377}
            y={y + 45}
            fontSize={19}
            fontWeight={700}
            fill={selected ? "#1c1145" : "#fff"}
          >
            {name}
          </text>
        </g>
      );
    })}
  </svg>
);
