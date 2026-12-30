import React from "react";
import { motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { AIKON } from "./mockups";

export type Scene = "stock" | "incognito" | "invite" | "nudge";

export type Demo = {
  scene: Scene;
  prompt: string;
  ask?: string;
  reply: string;
  card: { title: string; detail: string; action: string };
};

const CORAL = "#ff7a59";
const MINT = "#bfe8cf";

const MESSAGE = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};

// The back of a phone with a wide camera bar.
const Handset = ({
  x,
  y,
  tilt,
  body,
  bar,
}: {
  x: number;
  y: number;
  tilt: number;
  body: string;
  bar: string;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt} 29 60)`}>
    <rect width={58} height={122} rx={13} fill={body} />
    <rect x={4} y={5} width={50} height={29} rx={11} fill={bar} />
    {[
      [14, 13],
      [14, 26],
      [27, 19.5],
    ].map(([cx, cy]) => (
      <g key={`${cx}-${cy}`}>
        <circle cx={cx} cy={cy} r={5.6} fill={AIKON.deep} />
        <circle cx={cx} cy={cy} r={2} fill="#7fb4ee" />
      </g>
    ))}
    <circle cx={45} cy={13} r={2.4} fill="#fff" />
    <circle cx={29} cy={70} r={7} fill={bar} />
  </g>
);

const SCENES: Record<Scene, { background: string; art: React.ReactNode }> = {
  stock: {
    background: AIKON.lemon,
    art: (
      <>
        <Handset x={34} y={30} tilt={-14} body="#3a4f78" bar="#506794" />
        <Handset x={148} y={30} tilt={14} body="#f3f5f8" bar="#d7dde6" />
        <Handset x={91} y={14} tilt={0} body="#f0743e" bar="#ff9668" />
      </>
    ),
  },
  incognito: {
    background: AIKON.deep,
    art: (
      <>
        <path d="M62 112 a58 40 0 0 1 116 0 z" fill={AIKON.blue} />
        <circle cx={120} cy={56} r={28} fill="#ffc0a3" />
        <path d="M92 34 L99 9 Q120 16 141 9 L148 34 Z" fill={AIKON.lilac} />
        <path d="M93 28 H147 L149 36 H91 Z" fill={CORAL} />
        <rect x={74} y={33} width={92} height={9} rx={4.5} fill={AIKON.lilac} />
        <rect x={95} y={49} width={22} height={15} rx={7} fill={AIKON.deep} />
        <rect x={123} y={49} width={22} height={15} rx={7} fill={AIKON.deep} />
        <path d="M115 54 H125" stroke={AIKON.deep} strokeWidth={4} />
      </>
    ),
  },
  invite: {
    background: CORAL,
    art: (
      <>
        <rect x={66} y={36} width={108} height={72} rx={10} fill="#d9e6f5" />
        <rect x={76} y={10} width={88} height={74} rx={9} fill="#fff" />
        <circle cx={108} cy={34} r={13} fill={AIKON.blue} />
        <circle cx={130} cy={34} r={13} fill={AIKON.lemon} />
        <path
          d="M66 52 L120 86 L174 52 V98 a10 10 0 0 1 -10 10 H76 a10 10 0 0 1 -10 -10 Z"
          fill={AIKON.sky}
        />
        <path
          d="M69 105 L108 78 M171 105 L132 78"
          stroke="#a9c8ee"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </>
    ),
  },
  nudge: {
    background: MINT,
    art: (
      <>
        <g transform="rotate(-10 104 60)">
          <rect x={72} y={14} width={62} height={126} rx={9} fill="#3a4f78" />
          {[29, 46, 63].map((cy) => (
            <g key={cy}>
              <circle cx={87} cy={cy} r={6.5} fill={AIKON.deep} />
              <circle cx={87} cy={cy} r={2.2} fill="#7fb4ee" />
            </g>
          ))}
          <circle cx={103} cy={29} r={3.5} fill="#fff" />
        </g>
        <g transform="rotate(12 160 52)">
          <path
            d="M160 22 a21 21 0 0 1 21 21 v17 l7 10 h-56 l7 -10 v-17 a21 21 0 0 1 21 -21 z"
            fill={CORAL}
          />
          <circle cx={160} cy={20} r={5} fill={CORAL} />
          <path d="M151 74 a9 9 0 0 0 18 0 z" fill={AIKON.deep} />
        </g>
        <path
          d="M200 28 l9 -7 M204 45 h12"
          stroke={AIKON.deep}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </>
    ),
  },
};

// The robot's expression follows the conversation.
const FACES: Record<Scene, React.ReactNode> = {
  stock: (
    <>
      <circle cx={42} cy={52} r={6} fill={AIKON.lemon} />
      <circle cx={70} cy={52} r={6} fill={AIKON.lemon} />
    </>
  ),
  incognito: (
    <path
      d="M35 51 H49 M63 51 H77"
      stroke={AIKON.lemon}
      strokeWidth={5}
      strokeLinecap="round"
    />
  ),
  invite: (
    <path
      d="M35 54 q7 -10 14 0 M63 54 q7 -10 14 0"
      stroke={AIKON.lemon}
      strokeWidth={5}
      strokeLinecap="round"
      fill="none"
    />
  ),
  nudge: (
    <>
      <circle cx={42} cy={51} r={8.5} fill={AIKON.lemon} />
      <circle cx={70} cy={51} r={8.5} fill={AIKON.lemon} />
      <circle cx={44} cy={49} r={3} fill={AIKON.deep} />
      <circle cx={72} cy={49} r={3} fill={AIKON.deep} />
    </>
  ),
};

export const RobotHead = ({ scene }: { scene: Scene }) => (
  <>
    <path d="M56 8 V24" stroke="#fff" strokeWidth={5} />
    <circle cx={56} cy={8} r={7} fill={CORAL} />
    <rect x={4} y={42} width={14} height={24} rx={7} fill={AIKON.sky} />
    <rect x={94} y={42} width={14} height={24} rx={7} fill={AIKON.sky} />
    <rect x={12} y={21} width={88} height={80} rx={26} fill="#fff" />
    <rect x={23} y={33} width={66} height={37} rx={18} fill={AIKON.deep} />
    {FACES[scene]}
  </>
);

const Robot = ({ scene }: { scene: Scene }) => (
  <svg viewBox="0 0 112 88" className="w-[104px]" aria-hidden="true">
    <RobotHead scene={scene} />
  </svg>
);

const StatusBar = () => (
  <div className="flex h-11 items-center justify-between px-6 pt-1 text-xs font-semibold text-white">
    <span>9:41</span>
    <svg viewBox="0 0 44 12" className="w-11" fill="#fff">
      <rect y={7} width={3} height={5} rx={1} />
      <rect x={4.5} y={4} width={3} height={8} rx={1} />
      <rect x={9} y={1} width={3} height={11} rx={1} />
      <rect
        x={19.5}
        y={1}
        width={20}
        height={10}
        rx={3}
        fill="none"
        stroke="#fff"
      />
      <rect x={21.5} y={3} width={13} height={6} rx={1.5} />
      <rect x={41} y={4} width={2} height={4} rx={1} />
    </svg>
  </div>
);

const AiPhone = ({ demo }: { demo: Demo }) => {
  const { scene, ask, reply, card } = demo;
  const { background, art } = SCENES[scene];

  return (
    <div className="relative mx-auto w-[276px] sm:w-[304px]">
      {/* Side buttons */}
      <span className="absolute -left-[3px] top-[118px] h-12 w-1.5 rounded-l bg-[#2a3242]" />
      <span className="absolute -left-[3px] top-[178px] h-12 w-1.5 rounded-l bg-[#2a3242]" />
      <span className="absolute -right-[3px] top-[146px] h-16 w-1.5 rounded-r bg-[#2a3242]" />

      <div className="relative rounded-[50px] bg-[#0b0f16] p-[7px] shadow-[0_14px_24px_-10px_rgba(28,17,69,0.45)]">
        <div
          className="relative flex h-[620px] flex-col overflow-hidden rounded-[43px]"
          style={{ background: AIKON.blue, color: AIKON.ink }}
        >
          <span className="absolute left-1/2 top-2.5 h-6 w-[78px] -translate-x-1/2 rounded-full bg-[#0b0f16]" />
          <StatusBar />

          <div className="flex h-[84px] items-end justify-between pl-5 pr-4 text-white">
            <p className="pb-5 text-2xl font-bold tracking-tight">Aikon AI</p>
            <motion.div
              key={scene}
              initial={{ y: 26 }}
              animate={{ y: 6 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              <Robot scene={scene} />
            </motion.div>
          </div>

          <div className="relative flex flex-1 flex-col rounded-t-[26px] bg-white px-3.5 pb-2 pt-4">
            <div aria-live="polite" className="flex-1 text-[13px] leading-snug">
              <motion.div
                key={scene}
                className="flex flex-col gap-2.5"
                initial="initial"
                animate="animate"
                variants={{
                  animate: { transition: { staggerChildren: 0.3 } },
                }}
              >
                {ask && (
                  <motion.p
                    variants={MESSAGE}
                    className="ml-10 self-end rounded-[18px] rounded-br-[5px] px-3.5 py-2 font-medium text-white"
                    style={{ background: AIKON.deep }}
                  >
                    {ask}
                  </motion.p>
                )}
                <motion.p
                  variants={MESSAGE}
                  className="mr-6 self-start rounded-[18px] rounded-bl-[5px] px-3.5 py-2"
                  style={{ background: AIKON.mist }}
                >
                  {reply}
                </motion.p>
                <motion.div
                  variants={MESSAGE}
                  className="overflow-hidden rounded-[22px]"
                  style={{ background: AIKON.mist }}
                >
                  <svg
                    viewBox="0 -14 240 122"
                    className="block w-full"
                    style={{ background }}
                    aria-hidden="true"
                  >
                    {art}
                  </svg>
                  <div className="p-3.5">
                    <p className="text-[15px] font-bold leading-tight tracking-tight">
                      {card.title}
                    </p>
                    <p className="mt-1" style={{ color: AIKON.mute }}>
                      {card.detail}
                    </p>
                    <p
                      className="mt-3 rounded-full py-2 text-center font-semibold text-white"
                      style={{ background: AIKON.blue }}
                    >
                      {card.action}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div
              className="flex items-center justify-between rounded-full py-1.5 pl-4 pr-1.5 text-[13px]"
              style={{ background: AIKON.mist, color: AIKON.mute }}
            >
              Ask anything
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-white"
                style={{ background: AIKON.blue }}
              >
                <FiArrowUp aria-hidden="true" className="text-base" />
              </span>
            </div>
            <span className="mx-auto mt-2 h-1 w-24 rounded-full bg-[#0b0f16]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiPhone;
