import React, { useEffect } from "react";
import {
  animate,
  easeIn,
  easeInOut,
  easeOut,
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { IconType } from "react-icons";

const NAVY = "#12294a";
const YELLOW = "#ffd66b";
const CRACKER = "#bcd6f7";
const GROUND = 220;

// The meal, in seconds: crouch, leap, snap, land, finish it off, chew, gulp,
// celebrate. Every keyframe below is a moment on this clock.
const SNAP = 0.68;
const LAND = 0.86;
const CRUNCH = 1.36;
const CHEWS = [1.54, 1.72, 1.9, 2.08, 2.26];
const GULP = 2.5;
const FULL = 2.8;
const MEAL = 3.7;

const mouth = (cx: number, half: number, y: number, lip: number, jaw: number) =>
  `M${cx - half} ${y} C${cx - half * 0.7} ${lip} ${cx + half * 0.7} ${lip} ${
    cx + half
  } ${y} C${cx + half * 0.9} ${jaw} ${cx - half * 0.9} ${jaw} ${
    cx - half
  } ${y} Z`;
const SMILE = mouth(100, 42, 106, 121, 125);
const SMALL_O = mouth(100, 20, 114, 102, 130);
const WIDE = mouth(100, 48, 104, 84, 172);
const CLAMP = mouth(100, 44, 113, 113, 117);
const GRIN = mouth(100, 42, 102, 110, 152);
const TIGHT = mouth(100, 15, 115, 113, 117);
const CHEW_LEFT = mouth(90, 21, 114, 108, 124);
const CHEW_RIGHT = mouth(110, 21, 114, 108, 124);

// The cracker breaks along a jagged line: the first bite takes the bottom, the
// second takes the rest.
const BITE = "0 31 8 25 16 33 24 26 32 33 40 25 48 32 56 26";

type Frames<T> = Array<[time: number, value: T]>;
type Ease = typeof easeInOut;

const useFrames = <T,>(
  clock: MotionValue<number>,
  frames: Frames<T>,
  ease: Ease | Array<Ease> = easeInOut
) =>
  useTransform(
    clock,
    frames.map(([time]) => time),
    frames.map(([, value]) => value),
    { ease }
  );

// Spreads each chew's value over the rhythm of the chewing.
const chewing = <T,>(left: T, right: T): Frames<T> =>
  CHEWS.map((time, i) => [time, i % 2 ? right : left]);

type Crumb = { at: number; x: number; y: number; vx: number; vy: number };

const burst = (at: number, y: number, count: number, power: number) =>
  Array.from({ length: count }, (_, i): Crumb => {
    const side = i % 2 ? 1 : -1;
    const spread = (i + 1) / count;
    return {
      at,
      x: 100 + side * (14 + spread * 24),
      y,
      vx: side * power * (0.35 + spread * 0.75),
      vy: -power * (1.5 - spread * 0.7 + (i % 3) * 0.22),
    };
  });

const CRUMBS = [
  ...burst(SNAP, 92, 12, 130),
  ...burst(CRUNCH, 116, 12, 120),
  ...CHEWS.flatMap((time) => burst(time, 116, 4, 70)),
];

// Thrown out by a bite, then falls, lands and fades.
const CrumbPiece = ({
  clock,
  crumb,
  index,
}: {
  clock: MotionValue<number>;
  crumb: Crumb;
  index: number;
}) => {
  const size = 5 + ((index * 7) % 5);
  const flight = (now: number) => {
    const { at, y, vy } = crumb;
    // Solves the fall for the moment the crumb reaches the ground.
    const landing = (-vy + Math.sqrt(vy * vy + 2 * 720 * (GROUND - y))) / 720;
    return Math.min(Math.max(now - at, 0), landing);
  };
  const x = useTransform(clock, (now) => crumb.x + crumb.vx * flight(now));
  const y = useTransform(clock, (now) => {
    const time = flight(now);
    return crumb.y + crumb.vy * time + 360 * time * time;
  });
  const rotate = useTransform(clock, (now) => flight(now) * crumb.vx * 6);
  const opacity = useTransform(clock, (now) => {
    const age = now - crumb.at;
    return age <= 0 ? 0 : Math.min(1, Math.max(0, (1.15 - age) * 5));
  });

  return (
    <motion.path
      d={`M${-size} ${size * 0.6} L${size * 0.2} ${-size} L${size} ${
        size * 0.7
      } Z`}
      fill={index % 5 === 3 ? NAVY : CRACKER}
      style={{ x, y, rotate, opacity, originX: "0px", originY: "0px" }}
    />
  );
};

// Leaps for a cracker with the tool's icon on it, eats it, and shows it off in
// its belly.
const Monster = ({
  name,
  icon: Icon,
  className,
}: {
  name: string;
  icon: IconType;
  className?: string;
}) => {
  const reduced = useReducedMotion();
  const clock = useMotionValue(0);

  useEffect(() => {
    if (reduced) {
      clock.set(MEAL);
      return;
    }
    clock.set(0);
    const meal = animate(clock, MEAL, { duration: MEAL, ease: "linear" });
    return () => meal.stop();
  }, [name, reduced, clock]);

  // Whole body: jumps leave the ground, squash and stretch keep the feet on it.
  const jump = useFrames(
    clock,
    [
      [0.46, 0],
      [SNAP, -26],
      [LAND, 0],
      [FULL + 0.16, 0],
      [FULL + 0.32, -14],
      [FULL + 0.48, 0],
    ],
    [easeOut, easeIn, easeInOut, easeOut, easeIn]
  );
  const scaleY = useFrames(clock, [
    [0, 1],
    [0.14, 1.05],
    [0.42, 0.8],
    [0.56, 1.16],
    [SNAP, 1.08],
    [SNAP + 0.05, 0.98],
    [LAND - 0.02, 1.06],
    [LAND + 0.08, 0.76],
    [LAND + 0.22, 1.07],
    [LAND + 0.34, 1],
    [CRUNCH - 0.08, 1.1],
    [CRUNCH + 0.05, 0.87],
    [CHEWS[0], 1.02],
    [1.63, 0.95],
    [CHEWS[1], 1.02],
    [1.81, 0.95],
    [CHEWS[2], 1.02],
    [1.99, 0.95],
    [CHEWS[3], 1.02],
    [2.17, 0.95],
    [CHEWS[4], 1.02],
    [GULP - 0.06, 0.94],
    [GULP + 0.14, 1.12],
    [FULL, 0.86],
    [FULL + 0.16, 0.88],
    [FULL + 0.28, 1.08],
    [FULL + 0.46, 1.03],
    [FULL + 0.55, 0.87],
    [FULL + 0.68, 1.04],
    [MEAL, 1],
  ]);
  // Volume is kept: whatever it loses in height it gains in width.
  const scaleX = useTransform(scaleY, (height) => 1 + (1 - height) * 0.75);
  const lean = useFrames(clock, [
    [0, 0],
    [0.2, 7],
    [0.42, 9],
    [SNAP, 0],
    [SNAP + 0.08, -8],
    [LAND + 0.1, -3],
    [LAND + 0.3, 0],
    [CRUNCH - 0.08, -4],
    [CRUNCH + 0.06, 2],
    ...chewing(-4, 4),
    [GULP, 0],
    [FULL + 0.2, 0],
    [FULL + 0.32, -5],
    [FULL + 0.55, 5],
    [MEAL, 0],
  ]);
  const shadow = useTransform(jump, [-26, 0], [0.6, 1]);

  // Arms: swing back to jump, reach, flop on landing, then cheer.
  const arms = useFrames(clock, [
    [0, 0],
    [0.16, 55],
    [0.42, -22],
    [0.6, 128],
    [SNAP, 138],
    [LAND, 96],
    [LAND + 0.12, -14],
    [LAND + 0.3, 10],
    [CRUNCH - 0.08, 44],
    [CRUNCH + 0.05, 4],
    ...chewing(16, 6),
    [GULP + 0.14, -10],
    [FULL + 0.16, -14],
    [FULL + 0.32, 130],
    [FULL + 0.44, 108],
    [FULL + 0.56, 128],
    [MEAL, 0],
  ]);
  const armsMirrored = useTransform(arms, (angle) => -angle);

  const mouthShape = useFrames(clock, [
    [0, SMILE],
    [0.16, SMALL_O],
    [0.42, SMALL_O],
    [0.58, WIDE],
    [SNAP - 0.03, WIDE],
    [SNAP + 0.02, CLAMP],
    [CRUNCH - 0.26, CLAMP],
    [CRUNCH - 0.12, WIDE],
    [CRUNCH - 0.04, WIDE],
    [CRUNCH + 0.01, CLAMP],
    ...chewing(CHEW_LEFT, CHEW_RIGHT),
    [GULP - 0.06, TIGHT],
    [FULL, TIGHT],
    [FULL + 0.2, GRIN],
    [FULL + 0.62, GRIN],
    [MEAL, SMILE],
  ]);
  // The fangs hang from the lip, and tuck away while the mouth is small.
  const fangY = useFrames(clock, [
    [0, 0],
    [0.58, -23],
    [SNAP - 0.03, -23],
    [SNAP + 0.02, -5],
    [CRUNCH - 0.26, -5],
    [CRUNCH - 0.12, -23],
    [CRUNCH - 0.04, -23],
    [CRUNCH + 0.01, -5],
    [FULL + 0.2, -10],
    [FULL + 0.62, -10],
    [MEAL, 0],
  ]);
  const fangSize = useFrames(clock, [
    [0, 1],
    [0.1, 0],
    [0.44, 0],
    [0.56, 1.3],
    [CRUNCH + 0.06, 1.3],
    [CRUNCH + 0.14, 0],
    [FULL + 0.06, 0],
    [FULL + 0.2, 1],
  ]);

  // Food moves from cheek to cheek.
  const cheekLeft = useFrames(clock, [
    [CRUNCH, 0],
    [CRUNCH + 0.08, 0.9],
    ...chewing(1.15, 0.45),
    [GULP - 0.06, 0.95],
    [GULP + 0.08, 0],
  ]);
  const cheekRight = useFrames(clock, [
    [CRUNCH, 0],
    [CRUNCH + 0.08, 0.9],
    ...chewing(0.45, 1.15),
    [GULP - 0.06, 0.95],
    [GULP + 0.08, 0],
  ]);

  // Eyes: follow the cracker, squeeze shut on each bite, then beam.
  const eyes = useFrames(clock, [
    [0, 1],
    [0.12, 1.18],
    [SNAP - 0.04, 1.18],
    [SNAP + 0.03, 0.12],
    [LAND + 0.06, 0.12],
    [LAND + 0.2, 1.1],
    [CRUNCH - 0.05, 1.1],
    [CRUNCH + 0.02, 0.12],
    [CRUNCH + 0.12, 0.12],
    [CHEWS[0] + 0.08, 0.72],
    [GULP - 0.06, 0.72],
    [GULP + 0.08, 1.25],
    [FULL + 0.04, 1.1],
    [FULL + 0.12, 0],
    [MEAL - 0.22, 0],
    [MEAL - 0.1, 1],
  ]);
  const beaming = useFrames(clock, [
    [FULL + 0.09, 0],
    [FULL + 0.12, 1],
    [MEAL - 0.22, 1],
    [MEAL - 0.18, 0],
  ]);
  const lookX = useFrames(clock, [
    [0, 0],
    [0.12, 7],
    [0.42, 6],
    [SNAP, 0],
    [CRUNCH + 0.12, 0],
    ...chewing(-4, 4),
    [GULP, 0],
  ]);
  const lookY = useFrames(clock, [
    [0, 0],
    [0.12, -8],
    [0.5, -8],
    [SNAP, 7],
    [CRUNCH, 7],
    [CHEWS[0], -2],
    [GULP, -3],
    [GULP + 0.2, 8],
    [FULL + 0.1, 8],
    [MEAL - 0.2, 0],
  ]);

  // The cracker tumbles in from the right, then rides along in its teeth.
  const crackerX = useFrames(
    clock,
    [
      [0.12, 138],
      [SNAP, 72],
    ],
    easeOut
  );
  const crackerY = useFrames(
    clock,
    [
      [0.12, -190],
      [SNAP, 83],
      [CRUNCH - 0.12, 83],
      [CRUNCH - 0.02, 106],
    ],
    easeIn
  );
  const crackerTurn = useFrames(
    clock,
    [
      [0.12, 300],
      [SNAP, 0],
      [LAND + 0.08, 7],
      [LAND + 0.24, -5],
      [LAND + 0.36, 0],
    ],
    easeOut
  );
  const bottomHalf = useTransform(clock, (now) => (now < SNAP ? 1 : 0));
  const topHalf = useTransform(clock, (now) => (now < CRUNCH ? 1 : 0));

  // The swallow travels down as a lump and lands in the belly.
  const lumpY = useFrames(
    clock,
    [
      [GULP, 126],
      [FULL, 176],
    ],
    easeIn
  );
  const lump = useFrames(clock, [
    [GULP - 0.04, 0],
    [GULP + 0.06, 1],
    [FULL - 0.04, 1.1],
    [FULL + 0.04, 0],
  ]);
  const belly = useFrames(clock, [
    [FULL - 0.06, 1],
    [FULL + 0.06, 1.28],
    [FULL + 0.2, 0.94],
    [FULL + 0.34, 1.06],
    [FULL + 0.5, 1],
  ]);
  const meal = useFrames(clock, [
    [FULL - 0.02, 0],
    [FULL + 0.1, 1.35],
    [FULL + 0.24, 0.9],
    [FULL + 0.38, 1],
  ]);

  const feet = { originX: "100px", originY: `${GROUND}px` };
  const cracker = [
    { id: "cracker-bottom", points: `${BITE} 56 56 0 56`, opacity: bottomHalf },
    { id: "cracker-top", points: `${BITE} 56 0 0 0`, opacity: topHalf },
  ];

  return (
    <svg
      viewBox="14 12 172 212"
      aria-hidden="true"
      className={`overflow-visible ${className ?? ""}`}
    >
      <defs>
        {cracker.map(({ id, points }) => (
          <clipPath key={id} id={id}>
            <polygon points={points} />
          </clipPath>
        ))}
      </defs>

      <motion.ellipse
        cx="100"
        cy={GROUND + 2}
        rx="66"
        ry="7"
        fill={NAVY}
        fillOpacity="0.3"
        style={{ scale: shadow, originX: "100px", originY: `${GROUND}px` }}
      />

      <motion.g style={{ y: jump }}>
        <rect x="52" y="194" width="40" height="28" rx="14" fill={YELLOW} />
        <rect x="108" y="194" width="40" height="28" rx="14" fill={YELLOW} />

        <motion.g style={{ scaleX, scaleY, rotate: lean, ...feet }}>
          {/* Breathing, so it never stands frozen */}
          <motion.g
            style={feet}
            animate={reduced ? undefined : { scaleY: [1, 1.018, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M54 58 Q42 34 52 14 Q72 24 80 46 Z" fill="#fff" />
            <path d="M146 58 Q158 34 148 14 Q128 24 120 46 Z" fill="#fff" />

            <motion.path
              d="M40 134 L24 164"
              stroke={YELLOW}
              strokeWidth="20"
              strokeLinecap="round"
              style={{ rotate: arms, originX: "40px", originY: "134px" }}
            />
            <motion.path
              d="M160 134 L176 164"
              stroke={YELLOW}
              strokeWidth="20"
              strokeLinecap="round"
              style={{
                rotate: armsMirrored,
                originX: "160px",
                originY: "134px",
              }}
            />

            <motion.circle
              cx="46"
              cy="118"
              r="27"
              fill={YELLOW}
              style={{ scale: cheekLeft, originX: "46px", originY: "118px" }}
            />
            <motion.circle
              cx="154"
              cy="118"
              r="27"
              fill={YELLOW}
              style={{ scale: cheekRight, originX: "154px", originY: "118px" }}
            />
            <rect x="30" y="34" width="140" height="180" rx="68" fill={YELLOW} />

            <motion.circle
              cx="100"
              cy="178"
              r="27"
              fill="#fff"
              style={{ scale: belly, originX: "100px", originY: "178px" }}
            />
            <motion.circle
              r="17"
              fill="#f2b93f"
              style={{
                x: 100,
                y: lumpY,
                scale: lump,
                originX: "0px",
                originY: "0px",
              }}
            />
            <motion.g
              style={{ scale: meal, originX: "100px", originY: "178px" }}
            >
              <Icon x="83" y="161" size="34" color={NAVY} />
            </motion.g>

            <motion.g
              style={{ scaleY: eyes, originX: "100px", originY: "70px" }}
            >
              <motion.g
                style={{ originX: "100px", originY: "70px" }}
                animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1] }}
                transition={{
                  duration: 4.7,
                  times: [0, 0.95, 0.975, 1],
                  repeat: Infinity,
                }}
              >
                <circle cx="70" cy="70" r="17" fill="#fff" />
                <circle cx="130" cy="70" r="17" fill="#fff" />
                <motion.g style={{ x: lookX, y: lookY }}>
                  <circle cx="72" cy="70" r="8" fill={NAVY} />
                  <circle cx="128" cy="70" r="8" fill={NAVY} />
                </motion.g>
              </motion.g>
            </motion.g>
            <motion.path
              d="M56 76 Q70 56 84 76 M116 76 Q130 56 144 76"
              fill="none"
              stroke={NAVY}
              strokeWidth="6"
              strokeLinecap="round"
              style={{ opacity: beaming }}
            />

            <motion.path
              d={mouthShape}
              fill={NAVY}
              stroke={NAVY}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <motion.g style={{ y: fangY }}>
              {[80, 120].map((x) => (
                <motion.path
                  key={x}
                  d={`M${x - 7} 115 L${x + 7} 115 L${x} 129 Z`}
                  fill="#fff"
                  style={{
                    scale: fangSize,
                    originX: `${x}px`,
                    originY: "115px",
                  }}
                />
              ))}
            </motion.g>

            <motion.g
              style={{
                x: crackerX,
                y: crackerY,
                rotate: crackerTurn,
                originX: "28px",
                originY: "28px",
              }}
            >
              {cracker.map(({ id, opacity }) => (
                <motion.g
                  key={id}
                  clipPath={`url(#${id})`}
                  style={{ opacity }}
                >
                  <rect width="56" height="56" rx="13" fill={CRACKER} />
                  <Icon x="11" y="11" size="34" color={NAVY} />
                </motion.g>
              ))}
            </motion.g>
          </motion.g>
        </motion.g>
      </motion.g>

      {CRUMBS.map((crumb, i) => (
        <CrumbPiece key={i} clock={clock} crumb={crumb} index={i} />
      ))}
    </svg>
  );
};

export default Monster;
