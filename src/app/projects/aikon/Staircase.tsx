import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Step = {
  name: string;
  text: string;
  shape: React.ReactNode;
  color: string;
};

// The shapes are drawn on a 64 by 48 canvas.
const STEPS: Array<Step> = [
  {
    name: "Web",
    text: "The foundation: complete web applications, from interface to server.",
    shape: (
      <>
        <rect x={6} y={4} width={52} height={40} rx={7} fill="#fff" />
        <path d="M6 15 V11 a7 7 0 0 1 7 -7 H51 a7 7 0 0 1 7 7 V15 Z" fill="#2e0b00" />
        <rect x={12} y={21} width={17} height={17} rx={4} fill="#ffe66b" />
        <rect x={34} y={22} width={18} height={5} rx={2.5} fill="#ffc0ae" />
        <rect x={34} y={32} width={12} height={5} rx={2.5} fill="#ffc0ae" />
      </>
    ),
    color: "bg-[#ff7a59] text-[#2e0b00]",
  },
  {
    name: "Mobile",
    text: "Carried those skills over to mobile apps, for smaller screens and people on the move.",
    shape: (
      <>
        <rect x={19} y={1} width={26} height={46} rx={7} fill="#1c1145" />
        <rect x={22} y={6} width={20} height={36} rx={4} fill="#fff" />
        <circle cx={32} cy={17} r={6} fill="#ff7a59" />
        <rect x={26} y={28} width={12} height={4} rx={2} fill="#d8d0ff" />
        <rect x={26} y={35} width={8} height={4} rx={2} fill="#d8d0ff" />
      </>
    ),
    color: "bg-[#d8d0ff] text-[#1c1145]",
  },
  {
    name: "Cloud",
    text: "Went beyond the code to how software is packaged, hosted and run.",
    shape: (
      <>
        <circle cx={46} cy={15} r={11} fill="#ffe66b" />
        <path
          d="M17 44 a12 12 0 0 1 -1 -24 a15 15 0 0 1 28 -2 a13 13 0 0 1 3 26 z"
          fill="#fff"
        />
      </>
    ),
    color: "bg-[#8dbbf2] text-[#12294a]",
  },
  {
    name: "APIs",
    text: "Brought in specialist services where they beat building from scratch.",
    shape: (
      <>
        <path
          d="M14 24 L50 10 M14 24 L50 38"
          stroke="#d6e7fb"
          strokeWidth={5}
        />
        <circle cx={15} cy={24} r={11} fill="#ffe66b" />
        <circle cx={50} cy={10} r={8} fill="#ff7a59" />
        <circle cx={50} cy={38} r={8} fill="#bfe8cf" />
      </>
    ),
    color: "bg-[#3a72bf] text-white",
  },
  {
    name: "AI",
    text: "Made AI part of how products work, from understanding requests to automating tasks and surfacing what matters.",
    shape: (
      <>
        <path
          d="M26 4 Q29 22 46 25 Q29 28 26 46 Q23 28 6 25 Q23 22 26 4 Z"
          fill="#ffe66b"
        />
        <path
          d="M49 2 Q50.5 10 58 11.5 Q50.5 13 49 21 Q47.5 13 40 11.5 Q47.5 10 49 2 Z"
          fill="#ff7a59"
        />
        <circle cx={49} cy={38} r={4.5} fill="#d8d0ff" />
      </>
    ),
    color: "bg-[#1c1145] text-white",
  },
  {
    name: "Next",
    text: "Left open for whatever the next problem calls for.",
    shape: (
      <path
        d="M32 11 V37 M19 24 H45"
        stroke="#1c1145"
        strokeWidth={6}
        strokeLinecap="round"
      />
    ),
    color:
      "border-[3px] border-b-0 border-dashed border-[#1c1145] text-[#1c1145]",
  },
];

const FIRST_STEP = 104;
const RISE = 44;
const CLIMBER = 96;
const height = (index: number) => FIRST_STEP + index * RISE;

const Climber = () => (
  <svg viewBox="0 0 72 96" className="h-[75px] w-14 md:h-24 md:w-[72px]" aria-hidden="true">
    <path d="M55 46 V4" stroke="#1c1145" strokeWidth={4} strokeLinecap="round" />
    <path d="M55 4 L72 11 L55 19 Z" fill="#ff7a59" />
    <path
      d="M29 66 V91 M41 66 V91"
      stroke="#1c1145"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <path
      d="M41 46 L55 38"
      stroke="#2b5a9d"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <rect x={21} y={37} width={28} height={35} rx={12} fill="#3a72bf" />
    <path
      d="M26 45 L18 60"
      stroke="#2b5a9d"
      strokeWidth={9}
      strokeLinecap="round"
    />
    <circle cx={35} cy={23} r={13} fill="#ffc0a3" />
    <path d="M22 23 a13 13 0 0 1 26 -2 q -9 1 -13 -5 q -3 7 -13 7 z" fill="#1c1145" />
  </svg>
);

const Staircase = () => {
  const [active, setActive] = useState(4);
  const reduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden rounded-3xl bg-[#ffe66b] pt-6 text-[#1c1145] md:col-span-2 md:pt-12">
      <div className="grid grid-cols-1 gap-6 px-6 md:grid-cols-2 md:gap-12 md:px-12">
        <div>
          <h3 className="max-w-sm text-3xl font-bold leading-[1.05] tracking-tighter md:text-4xl">
            Every new tool becomes the next step
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed">
            Each stage of my work has called for something new. I learn what the
            problem needs, put it to work in a real product, and build on it.
          </p>
        </div>
        <p
          aria-live="polite"
          className="min-h-[5.5rem] max-w-sm text-lg font-semibold leading-snug md:pt-1"
        >
          {STEPS[active].text}
        </p>
      </div>

      <div
        className="relative mt-4 md:-mt-6"
        style={{ height: height(STEPS.length - 1) + CLIMBER }}
      >
        <motion.div
          className="pointer-events-none absolute -ml-7 md:-ml-9"
          initial={false}
          animate={{
            left: `${((active + 0.5) / STEPS.length) * 100}%`,
            bottom: height(active),
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 170, damping: 19 }
          }
        >
          <Climber />
        </motion.div>

        <div className="flex h-full items-end">
          {STEPS.map(({ name, shape, color }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              style={{ height: height(i) }}
              className={`flex min-w-0 flex-1 flex-col items-center gap-2 rounded-t-xl pt-3 outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white md:gap-3 md:rounded-t-2xl md:pt-4 ${color}`}
            >
              <span
                className={`text-[13px] font-bold leading-none underline-offset-4 md:text-xl md:leading-none ${
                  i === active ? "underline decoration-2" : ""
                }`}
              >
                {name}
              </span>
              <svg
                viewBox="0 0 64 48"
                className="w-10 md:w-16"
                fill="none"
                aria-hidden="true"
              >
                {shape}
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Staircase;
