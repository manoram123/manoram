import React from "react";
import { motion } from "framer-motion";
import TimeToTalk, { Sky } from "./TimeToTalk";

export type Stage = "design" | "build" | "ship";

const INK = "#12294a";
const SELECT = "#2457d6";

const Handle = ({ x, y }: { x: number; y: number }) => (
  <rect
    x={x - 4.5}
    y={y - 4.5}
    width={9}
    height={9}
    fill="#fff"
    stroke={SELECT}
    strokeWidth={2}
  />
);

const PALETTE = ["#a9c8ee", "#ffd66b", "#e8a987", "#6f8fc0", "#12294a"];

// The design file for TimeToTalk: its sky at three times of day, its type and
// its colours.
const DesignBoard = () => (
  <div
    role="img"
    aria-label="Designs for a small app: its sky in the morning, evening and night, with its type and colours"
    className="flex h-full flex-col gap-3"
  >
    <div className="relative">
      <div className="overflow-hidden rounded-3xl">
        <Sky time={10 * 60} />
      </div>
      {/* The sun, selected and being moved into place. */}
      <svg
        viewBox="0 0 360 200"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <rect
          x={101}
          y={19}
          width={54}
          height={54}
          fill="none"
          stroke={SELECT}
          strokeWidth={2}
        />
        <Handle x={101} y={19} />
        <Handle x={155} y={19} />
        <Handle x={101} y={73} />
        <Handle x={155} y={73} />
        <path
          d="M134 50 V80 L142 73 L148 86 L155 83 L149 70 L160 69 Z"
          fill={INK}
          stroke="#fff"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="grid grid-cols-2 gap-3">
      {[17.5 * 60, 22 * 60].map((time) => (
        <div key={time} className="overflow-hidden rounded-2xl">
          <Sky time={time} />
        </div>
      ))}
    </div>
    <div className="flex flex-1 items-center justify-between rounded-3xl bg-white px-4 text-[#12294a] md:px-5">
      <p className="whitespace-nowrap text-2xl font-bold tracking-tight">10:00 AM</p>
      <div className="flex -space-x-2">
        {PALETTE.map((color) => (
          <span
            key={color}
            className="h-8 w-8 rounded-full border-[3px] border-white md:h-10 md:w-10"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  </div>
);

// A shortened version of the widget's real code.
const CODE = `// Nepal is UTC+5:45
const OFFSET = 345;

export function TimeToTalk() {
  const [time, setTime] = useNow(OFFSET);
  const hour = time / 60;
  const good = hour >= 9 && hour < 21;

  return (
    <Card>
      <Sky time={time} />
      <TimeSlider onChange={setTime} />
      <Status good={good} />
      <EmailButton />
    </Card>
  );
}`.split("\n");

const TOKEN =
  /(\/\/.*|\b(?:const|export|function|return)\b|<\/?[A-Z]\w*|\/>|\b\d+\b)/;

const tokenColor = (token: string) => {
  if (token.startsWith("//")) return "text-[#8fa3c0]";
  if (/^(const|export|function|return)$/.test(token)) return "text-[#8db4ff]";
  if (/^(<|\/>)/.test(token)) return "text-[#9ad8e6]";
  if (/^\d+$/.test(token)) return "text-[#ffd66b]";
  return "";
};

const Editor = () => (
  <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-[#0c1a30] text-white">
    <p className="border-b border-white/10 px-4 py-3.5 text-sm font-semibold md:px-6">
      TimeToTalk.tsx
    </p>
    <pre
      aria-label="Code for the same app"
      className="flex-1 overflow-hidden px-4 py-4 font-mono text-[10px] leading-[1.7] md:px-6 md:text-[12px] md:leading-[1.5] xl:text-[11px] xl:leading-[1.7] min-[1440px]:text-[12px]"
    >
      {CODE.map((line, i) => (
        <motion.span
          key={i}
          className="block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.035, duration: 0.1 }}
        >
          {line
            ? line.split(TOKEN).map((token, j) => (
                <span key={j} className={tokenColor(token)}>
                  {token}
                </span>
              ))
            : " "}
        </motion.span>
      ))}
    </pre>
  </div>
);

export const STAGES: Record<
  Stage,
  {
    name: string;
    title: string;
    text: string;
    panel: string;
    activeTab: string;
    artifact: React.ReactNode;
  }
> = {
  design: {
    name: "Design",
    title: "It starts with the person using it",
    text: "I work out the layout, the flow and the small details first, so there's a clear picture of what's worth building.",
    panel: "bg-[#dce7f6] text-[#12294a]",
    activeTab: "border-[#12294a] bg-[#12294a] text-white",
    artifact: <DesignBoard />,
  },
  build: {
    name: "Build",
    title: "Then I engineer all of it",
    text: "Interface, APIs and infrastructure. Because I designed it too, nothing gets lost in a handover.",
    panel: "bg-[#1f3f74] text-white",
    activeTab: "border-white bg-white text-[#12294a]",
    artifact: <Editor />,
  },
  ship: {
    name: "Ship",
    title: "And put it in people's hands",
    text: "This one works, so try it. Drag the slider to find a good time for us to talk.",
    panel: "bg-[#2457d6] text-white",
    activeTab: "border-white bg-white text-[#12294a]",
    artifact: <TimeToTalk />,
  },
};
