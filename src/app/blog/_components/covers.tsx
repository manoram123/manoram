"use client";
import React from "react";
import { motion, useTransform } from "framer-motion";
import { useLoop } from "./useLoop";

const YELLOW = "#ffd66b";
const NAVY = "#12294a";
const GROUND = 250;

// Each bounce is shorter and lower than the one before it.
const HOPS = [
  { from: -40, to: 170, height: 190, end: 0.46 },
  { from: 170, to: 310, height: 110, end: 0.76 },
  { from: 310, to: 440, height: 60, end: 1 },
];

const ballAt = (now: number) => {
  const i = HOPS.findIndex(({ end }) => now <= end);
  const { from, to, height, end } = HOPS[i];
  const start = i ? HOPS[i - 1].end : 0;
  const time = (now - start) / (end - start);
  return {
    x: from + (to - from) * time,
    y: GROUND - 4 * time * (1 - time) * height,
    // Close to the ground it flattens, and at speed it stretches.
    height:
      time < 0.05 || time > 0.95
        ? 0.74
        : 1 + 0.16 * Math.abs(1 - 2 * time),
  };
};

const GHOSTS = Array.from({ length: 19 }, (_, i) => ballAt((i + 1) / 20));

// A bouncing ball, drawn the way an animator plans one: every frame at once.
const BouncingBall = () => {
  const { ref, progress } = useLoop(2.6, 0.3);
  const x = useTransform(progress, (now) => ballAt(now).x);
  const y = useTransform(progress, (now) => ballAt(now).y);
  const scaleY = useTransform(progress, (now) => ballAt(now).height);
  const scaleX = useTransform(scaleY, (height) => 1 / height);
  const opacity = useTransform(progress, [0, 0.05, 0.94, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref}>
      <svg
        viewBox="0 0 400 300"
        className="block w-full overflow-visible"
        aria-hidden="true"
      >
        {GHOSTS.map(({ x, y }, i) => (
          <circle
            key={i}
            cx={x}
            cy={y - 26}
            r={25}
            fill="none"
            stroke="#fff"
            strokeOpacity={0.4}
            strokeWidth={2}
          />
        ))}
        <path
          d={`M-1000 ${GROUND + 2} H1400`}
          stroke="#fff"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <motion.g
          style={{
            x,
            y,
            scaleX,
            scaleY,
            opacity,
            originX: "0px",
            originY: "0px",
          }}
        >
          <circle cy={-27} r={27} fill={YELLOW} />
        </motion.g>
      </svg>
    </div>
  );
};

// A pair of hands on a wheel, with a prompt where the horn would be.
const Driving = () => {
  const { ref, progress } = useLoop(5, 0);
  const rotate = useTransform(
    progress,
    (now) =>
      Math.sin(now * Math.PI * 2) * 17 + Math.sin(now * Math.PI * 4) * 6
  );
  const cursor = useTransform(progress, (now) => ((now * 5) % 1 < 0.55 ? 1 : 0));

  return (
    <div ref={ref}>
      <svg viewBox="0 0 400 300" className="block w-full" aria-hidden="true">
        <motion.g
          style={{ rotate, originX: "200px", originY: "150px" }}
        >
          <path
            d="M200 150 H88 M200 150 H312 M200 150 V262"
            stroke={NAVY}
            strokeWidth={26}
          />
          <circle
            cx={200}
            cy={150}
            r={116}
            fill="none"
            stroke={NAVY}
            strokeWidth={28}
          />
          <rect x={148} y={112} width={104} height={76} rx={24} fill="#2457d6" />
          <path
            d="M172 134 L190 150 L172 166"
            fill="none"
            stroke="#fff"
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M204 166 H228"
            stroke="#fff"
            strokeWidth={9}
            strokeLinecap="round"
            style={{ opacity: cursor }}
          />
          {[-1, 1].map((side) => (
            <g
              key={side}
              transform={`translate(200 150) scale(${side} 1) rotate(-22) translate(116 0)`}
            >
              <rect x={-26} y={-32} width={52} height={64} rx={24} fill={YELLOW} />
              <path
                d="M-14 -14 H8 M-14 2 H8 M-14 18 H8"
                stroke={NAVY}
                strokeOpacity={0.35}
                strokeWidth={4}
                strokeLinecap="round"
              />
            </g>
          ))}
        </motion.g>
      </svg>
    </div>
  );
};

// The panel is the front of the book, the board its back cover.
type Cover = { Art: React.FC; panel: string; spine: string; board: string };

export const COVERS: Record<string, Cover | undefined> = {
  "what-2d-animation-is-teaching-me-about-software": {
    Art: BouncingBall,
    panel: "bg-[#2457d6] text-white",
    spine: "bg-[#1b45b0]",
    board: "bg-[#16388f]",
  },
  "ai-writes-the-code-whats-my-job-now": {
    Art: Driving,
    panel: "bg-[#dce7f6] text-[#12294a]",
    spine: "bg-[#b4c9e8]",
    board: "bg-[#8fadd8]",
  },
};
