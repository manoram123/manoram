"use client";
import React from "react";
import {
  cubicBezier,
  easeInOut,
  easeOut,
  easeIn,
  motion,
  MotionValue,
  useTransform,
} from "framer-motion";
import { FiPause, FiPlay } from "react-icons/fi";
import { useLoop } from "./useLoop";

const YELLOW = "#ffd66b";
const NAVY = "#12294a";
const PALE = "#dce7f6";

type Scene = { progress: MotionValue<number>; lively: boolean };

const Pair = ({
  labels,
  stacked,
  children,
}: {
  labels: [string, string];
  stacked?: boolean;
  children: (lively: boolean) => React.ReactNode;
}) => (
  <div className={`grid gap-6 ${stacked ? "" : "grid-cols-2"}`}>
    {labels.map((label, i) => (
      <div key={label}>
        {children(i === 1)}
        <p className={`mt-2 font-semibold ${stacked ? "" : "text-center"}`}>
          {label}
        </p>
      </div>
    ))}
  </div>
);

const FRAMES = Array.from({ length: 11 }, (_, i) => i / 10);
const TRACK = { start: 36, length: 568 };

const Spacing = ({ progress, lively }: Scene) => {
  const pace = (time: number) => (lively ? easeInOut(easeInOut(time)) : time);
  const x = useTransform(progress, (now) => {
    // Across, a short rest, then back again.
    const time =
      now < 0.4 ? now / 0.4 : now < 0.5 ? 1 : now < 0.9 ? (0.9 - now) / 0.4 : 0;
    return TRACK.start + pace(time) * TRACK.length;
  });

  return (
    <svg viewBox="0 0 640 72" className="block w-full" aria-hidden="true">
      {FRAMES.map((frame) => (
        <circle
          key={frame}
          cx={TRACK.start + pace(frame) * TRACK.length}
          cy={36}
          r={26}
          fill="none"
          stroke="#fff"
          strokeOpacity={0.35}
          strokeWidth={2}
        />
      ))}
      <motion.circle cy={36} r={28} fill={YELLOW} style={{ x }} />
    </svg>
  );
};

const TOUCH = 0.16;

const Bounce = ({ progress, lively }: Scene) => {
  const air = (now: number) => Math.max(0, (now - TOUCH) / (1 - TOUCH));
  const y = useTransform(progress, (now) => {
    const time = air(now);
    return 224 - 4 * time * (1 - time) * 142;
  });
  const scaleY = useTransform(progress, (now) => {
    if (!lively) return 1;
    if (now < TOUCH) return 1 - 0.42 * Math.sin((now / TOUCH) * Math.PI);
    // Longest at full speed, round again at the top.
    const time = air(now);
    return 1 + 0.24 * Math.abs(1 - 2 * time) * Math.min(1, time * 8, (1 - time) * 8);
  });
  const scaleX = useTransform(scaleY, (height) => 1 / height);
  const shadow = useTransform(y, [82, 224], [0.55, 1]);

  return (
    <svg viewBox="0 0 280 244" className="block w-full" aria-hidden="true">
      <motion.ellipse
        cx={140}
        cy={228}
        rx={46}
        ry={8}
        fill={NAVY}
        style={{ scale: shadow, originX: "140px", originY: "228px" }}
      />
      <motion.g
        style={{ x: 140, y, scaleX, scaleY, originX: "0px", originY: "0px" }}
      >
        <circle cy={-36} r={36} fill={YELLOW} />
      </motion.g>
    </svg>
  );
};

const LEAP = 0.42;
const LANDING = 0.7;

const Anticipation = ({ progress, lively }: Scene) => {
  const y = useTransform(
    progress,
    [LEAP, (LEAP + LANDING) / 2, LANDING],
    [224, 112, 224],
    { ease: [easeOut, easeIn] }
  );
  const pose = useTransform(
    progress,
    [0, 0.12, 0.34, LEAP, 0.5, 0.56, 0.68, LANDING + 0.05, 0.84, 0.92],
    [1, 1, 0.66, 0.7, 1.2, 1, 1.12, 0.72, 1.06, 1],
    { ease: easeInOut }
  );
  const scaleY = useTransform(pose, (height) => (lively ? height : 1));
  const scaleX = useTransform(scaleY, (height) => 1 / height);
  const look = useTransform(
    progress,
    [0.08, 0.18, 0.6, 0.72],
    lively ? [0, -7, -7, 0] : [0, 0, 0, 0]
  );
  const shadow = useTransform(y, [112, 224], [0.55, 1]);

  return (
    <svg viewBox="0 0 280 244" className="block w-full" aria-hidden="true">
      <motion.ellipse
        cx={140}
        cy={228}
        rx={52}
        ry={8}
        fill={NAVY}
        style={{ scale: shadow, originX: "140px", originY: "228px" }}
      />
      <motion.g
        style={{ x: 140, y, scaleX, scaleY, originX: "0px", originY: "0px" }}
      >
        <rect x={-42} y={-84} width={84} height={84} rx={20} fill={YELLOW} />
        <circle cx={-17} cy={-52} r={12} fill="#fff" />
        <circle cx={17} cy={-52} r={12} fill="#fff" />
        <motion.g style={{ y: look }}>
          <circle cx={-17} cy={-50} r={5.5} fill={NAVY} />
          <circle cx={17} cy={-50} r={5.5} fill={NAVY} />
        </motion.g>
      </motion.g>
    </svg>
  );
};

const settle = cubicBezier(0.16, 1, 0.3, 1);
const constant = (time: number) => time;

const LABEL = { fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em" };

// The same message arriving at a constant speed, or slowing into place.
const Toast = ({ progress, lively }: Scene) => {
  const y = useTransform(progress, [0.12, 0.36, 0.76, 0.88], [-76, 28, 28, -76], {
    ease: lively ? [settle, constant, easeIn] : constant,
  });

  return (
    <svg viewBox="0 0 280 160" className="block w-full" aria-hidden="true">
      <rect width={280} height={160} rx={24} fill={PALE} />
      <motion.g style={{ x: 24, y }}>
        <rect width={232} height={68} rx={20} fill={NAVY} />
        <circle cx={38} cy={34} r={17} fill={YELLOW} />
        <path
          d="M30 34.5l6 6 10-12"
          fill="none"
          stroke={NAVY}
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={70} y={43} fill="#fff" style={LABEL}>
          File saved
        </text>
      </motion.g>
    </svg>
  );
};

const PRESS = 0.24;
const RELEASE = 0.36;
const SAVED = 0.52;

// The same tap on a button that ignores it, and on one that gives way.
const Press = ({ progress, lively }: Scene) => {
  const give = useTransform(
    progress,
    [PRESS, 0.3, RELEASE, 0.43, 0.49, 0.55],
    [1, 0.78, 0.78, 1.12, 0.97, 1],
    { ease: easeInOut }
  );
  const scaleY = useTransform(give, (height) => (lively ? height : 1));
  const scaleX = useTransform(scaleY, (height) => 1 / Math.sqrt(height));
  const finger = useTransform(
    progress,
    [0.12, PRESS, RELEASE, 0.46],
    [0, 1, 1, 0]
  );
  const reach = useTransform(
    progress,
    [0.12, PRESS, RELEASE, 0.46],
    [1.7, 1, 1, 1.7],
    { ease: easeInOut }
  );
  const before = useTransform(progress, (now) => (now < SAVED ? 1 : 0));
  const after = useTransform(before, (shown) => 1 - shown);

  return (
    <svg viewBox="0 0 280 160" className="block w-full" aria-hidden="true">
      <motion.g
        style={{
          x: 140,
          y: 80,
          scaleX,
          scaleY,
          originX: "0px",
          originY: "0px",
        }}
      >
        <rect x={-96} y={-40} width={192} height={80} rx={26} fill={YELLOW} />
        <g fill={NAVY} textAnchor="middle" style={{ ...LABEL, fontSize: 32 }}>
          <motion.text y={11} style={{ opacity: before }}>
            Save
          </motion.text>
          <motion.text y={11} style={{ opacity: after }}>
            Saved
          </motion.text>
        </g>
      </motion.g>
      <motion.circle
        cx={218}
        cy={106}
        r={24}
        fill="#fff"
        stroke={NAVY}
        strokeWidth={4}
        style={{
          opacity: finger,
          scale: reach,
          originX: "218px",
          originY: "106px",
        }}
      />
    </svg>
  );
};

const ROW = 72;
const GONE = 0.42;

const Row = ({ text, fill }: { text: string; fill: string }) => (
  <>
    <rect width={256} height={60} rx={18} fill={fill} />
    <text x={22} y={39} fill={NAVY} style={LABEL}>
      {text}
    </text>
  </>
);

// The same item leaving a list, all at once or in steps the eye can follow.
const Remove = ({ progress, lively }: Scene) => {
  const x = useTransform(
    progress,
    [0.22, 0.34, 0.48, 0.9, 0.901],
    lively ? [12, -4, 300, 300, 12] : [12, 12, 12, 12, 12],
    { ease: [easeInOut, easeIn, constant, constant] }
  );
  const opacity = useTransform(progress, (now) => {
    if (now > 0.92) return (now - 0.92) / 0.08;
    return !lively && now > GONE ? 0 : 1;
  });
  const y = useTransform(progress, (now) => {
    if (now > 0.84) return ROW * easeInOut(Math.min(1, (now - 0.84) / 0.08));
    if (!lively) return now > GONE ? 0 : ROW;
    return ROW * (1 - settle(Math.min(1, Math.max(0, (now - 0.46) / 0.16))));
  });

  return (
    <svg viewBox="0 0 280 204" className="block w-full" aria-hidden="true">
      <g transform="translate(12 0)">
        <Row text="Research" fill={PALE} />
      </g>
      <motion.g style={{ x, y: ROW, opacity }}>
        <Row text="Old idea" fill={YELLOW} />
      </motion.g>
      <g transform={`translate(12 ${ROW})`}>
        <motion.g style={{ y }}>
          <Row text="Prototype" fill={PALE} />
        </motion.g>
      </g>
    </svg>
  );
};

const DEMOS = {
  toast: {
    Scene: Toast,
    seconds: 2.6,
    still: 0.5,
    labels: ["Constant speed", "Eased"] as [string, string],
    stacked: false,
    description:
      "Two messages drop into view in the same time. One moves at a constant speed, and the other slows into place.",
  },
  press: {
    Scene: Press,
    seconds: 2.6,
    still: 0.33,
    labels: ["No response", "Gives way"] as [string, string],
    stacked: false,
    description:
      "Two save buttons are tapped. One stays rigid, and the other squashes under the finger and springs back.",
  },
  remove: {
    Scene: Remove,
    seconds: 3.4,
    still: 0.34,
    labels: ["No warning", "Anticipation"] as [string, string],
    stacked: false,
    description:
      "An item is removed from two lists. In one it vanishes, and in the other it pulls back, slides away and the gap closes.",
  },
  spacing: {
    Scene: Spacing,
    seconds: 3.2,
    still: 0.14,
    labels: ["Even spacing", "Eased spacing"] as [string, string],
    stacked: true,
    description:
      "Two balls cross the screen in the same time, one at a constant speed and one that eases in and out.",
  },
  bounce: {
    Scene: Bounce,
    seconds: 1.05,
    still: 0.08,
    labels: ["Stiff", "Squash and stretch"] as [string, string],
    stacked: false,
    description:
      "Two balls bounce at the same speed. One keeps its shape, and the other squashes on landing and stretches as it falls.",
  },
  anticipation: {
    Scene: Anticipation,
    seconds: 2.4,
    still: 0.38,
    labels: ["No warning", "Anticipation"] as [string, string],
    stacked: false,
    description:
      "Two boxes jump. One leaves the ground without warning, and the other looks up and crouches first.",
  },
};

const Demo = ({ name }: { name: string }) => {
  const demo = DEMOS[name as keyof typeof DEMOS] as
    | (typeof DEMOS)[keyof typeof DEMOS]
    | undefined;
  const { ref, progress, playing, toggle } = useLoop(
    demo?.seconds ?? 1,
    demo?.still ?? 0
  );
  if (!demo) return null;
  const { Scene, labels, stacked, description } = demo;

  return (
    <div
      ref={ref}
      role="group"
      aria-label={description}
      className="my-8 rounded-3xl bg-[#1f3f74] p-5 text-white md:my-10 md:p-8"
    >
      <Pair labels={labels} stacked={stacked}>
        {(lively) => <Scene progress={progress} lively={lively} />}
      </Pair>
      <button
        type="button"
        onClick={toggle}
        className="mt-6 flex items-center gap-2 rounded-full border-2 border-white px-4 py-1.5 font-semibold outline-none transition-colors hover:bg-white hover:text-[#1f3f74] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f3f74]"
      >
        {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
};

export default Demo;
