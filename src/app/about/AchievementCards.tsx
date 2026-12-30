import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { BsAndroid2, BsApple, BsGlobe2 } from "react-icons/bs";
import { animationContainer } from "@/common/constants";

const LINKEDIN_URL = "https://www.linkedin.com/in/manoram-baudel-6158b91b9/";

const BLUE = "#2f4bff";
const LILAC = "#d8d0ff";
const CORAL = "#ff7a59";

// Shared by every moving part of the graphics.
const MOVE =
  "transition-transform duration-500 ease-out motion-reduce:transition-none";

interface Work {
  name: string;
  duration: string;
}

const startYear = ({ duration }: Work) => Number(duration.slice(0, 4));

interface CardProps {
  href: string;
  title: string;
  linkHint: string;
  tilt: string;
  className: string;
  children: React.ReactNode;
}

const Card = ({
  href,
  title,
  linkHint,
  tilt,
  className,
  children,
}: CardProps) => {
  const external = href.startsWith("http");

  return (
    // Framer handles the entrance; the tilt and hover lift are plain CSS so a
    // quick pass of the pointer or focus can't leave a card stuck upright.
    <motion.div
      variants={{
        initial: { x: -32, opacity: 0, rotate: -10 },
        animate: { x: 0, opacity: 1, rotate: 0 },
      }}
      className="relative h-72 w-[196px] shrink-0 snap-center focus-within:z-[1] hover:z-[1] xl:w-0 xl:max-w-[240px] xl:flex-1"
    >
      <a
        href={href}
        aria-label={`${title}. ${linkHint}`}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl p-4 outline-none ring-offset-2 ring-offset-white transition-transform duration-300 hover:rotate-0 hover:scale-110 focus-visible:rotate-0 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transition-none dark:ring-offset-neutral-950 ${tilt} ${className}`}
      >
        <svg
          viewBox="0 0 156 150"
          className="min-h-0 w-full flex-1 overflow-visible"
          aria-hidden="true"
        >
          {children}
        </svg>
        <p className="mt-3 text-lg font-semibold leading-[1.15] tracking-tight">
          {title}
        </p>
      </a>
    </motion.div>
  );
};

// Bottom layer first, so each one overlaps the layer below it.
const LAYERS = [
  { opacity: 0.25, move: "group-hover:translate-y-2.5" },
  { opacity: 0.45, move: "group-hover:translate-y-1" },
  { opacity: 0.7, move: "group-hover:-translate-y-1" },
  { opacity: 1, move: "group-hover:-translate-y-2.5" },
];

const FullStackCard = () => (
  <Card
    href="/tech"
    title="Full stack, from interface to infrastructure"
    linkHint="See the tech I use"
    tilt="-rotate-[4deg]"
    className="bg-[#2f4bff] text-white"
  >
    {LAYERS.map(({ opacity, move }, i) => {
      const y = 112 - i * 25;
      return (
        <g key={opacity} className={`${MOVE} ${move}`}>
          <path
            d={`M78 ${y - 27} L142 ${y} L78 ${y + 27} L14 ${y} Z`}
            fill="#fff"
            fillOpacity={opacity}
            stroke={BLUE}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>
      );
    })}
  </Card>
);

const GROWTH = { left: 8, right: 142, bottom: 116, top: 22 };

const growthPoint = (t: number) => ({
  x: GROWTH.left + (GROWTH.right - GROWTH.left) * t,
  y: GROWTH.bottom - (GROWTH.bottom - GROWTH.top) * Math.pow(t, 1.8),
});

const GROWTH_CURVE = Array.from({ length: 41 }, (_, i) => {
  const { x, y } = growthPoint(i / 40);
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

const GrowthCard = ({ works }: { works: Work[] }) => {
  const first = startYear(works[0]);
  const last = startYear(works[works.length - 1]);

  return (
    <Card
      href={LINKEDIN_URL}
      title={`Developer to senior engineer in ${last - first} years`}
      linkHint="See my LinkedIn profile"
      tilt="rotate-2"
      className="bg-[#d8d0ff] text-[#1c1145]"
    >
      <polyline
        points={GROWTH_CURVE}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {works.map((work, i) => {
        const { x, y } = growthPoint(i / (works.length - 1));
        const current = i === works.length - 1;
        return (
          <g key={work.name}>
            {current && (
              <circle
                cx={x}
                cy={y}
                r={11}
                fill={BLUE}
                fillOpacity={0.25}
                className={`${MOVE} group-hover:scale-150`}
                style={{ transformOrigin: `${x}px ${y}px` }}
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={current ? 7 : 5}
              fill={current ? BLUE : LILAC}
              stroke="currentColor"
              strokeWidth={current ? 0 : 3}
            />
          </g>
        );
      })}
      <g fill="currentColor" fontSize={12}>
        <text x={2} y={143}>
          {first}
        </text>
        <text x={154} y={143} textAnchor="end">
          {last}
        </text>
      </g>
    </Card>
  );
};

const PlatformsCard = () => (
  <Card
    href="/projects"
    title="Shipped on web, iOS and Android"
    linkHint="See my projects"
    tilt="-rotate-2"
    className="bg-[#ff7a59] text-[#2e0b00]"
  >
    <g className={`${MOVE} group-hover:-translate-x-1`}>
      <rect x={4} y={20} width={122} height={88} rx={10} fill="#fff" />
      <path d="M4 36 H126" stroke={CORAL} strokeWidth={3} />
      <circle cx={15} cy={28} r={2.5} fill={CORAL} />
      <circle cx={23} cy={28} r={2.5} fill={CORAL} />
      <BsGlobe2 x={24} y={56} size={30} />
    </g>
    <g className={`${MOVE} group-hover:-translate-y-2`}>
      <rect
        x={70}
        y={52}
        width={42}
        height={80}
        rx={10}
        fill="#2e0b00"
        stroke={CORAL}
        strokeWidth={3}
      />
      <BsApple x={81} y={81} size={20} color="#fff" />
    </g>
    <g className={`${MOVE} group-hover:translate-y-1`}>
      <rect
        x={110}
        y={62}
        width={42}
        height={80}
        rx={10}
        fill="#2e0b00"
        stroke={CORAL}
        strokeWidth={3}
      />
      <BsAndroid2 x={121} y={92} size={20} color="#fff" />
    </g>
  </Card>
);

const TEAM_COLORS = [BLUE, CORAL, LILAC, "#ffffff"];

const TeamsCard = ({ works }: { works: Work[] }) => (
  <Card
    href={LINKEDIN_URL}
    title={`${works.length} teams since ${startYear(
      works[0]
    )}, and still building`}
    linkHint="See my LinkedIn profile"
    tilt="rotate-3"
    className="bg-neutral-900 text-white dark:bg-neutral-800"
  >
    <g
      className={`${MOVE} group-hover:rotate-45`}
      style={{ transformOrigin: "78px 75px" }}
    >
      {works.map(({ name }, i) => {
        const angle = (i / works.length) * Math.PI * 2 - Math.PI * 0.75;
        return (
          <circle
            key={name}
            cx={(78 + Math.cos(angle) * 30).toFixed(1)}
            cy={(75 + Math.sin(angle) * 30).toFixed(1)}
            r={34}
            fill={TEAM_COLORS[i % TEAM_COLORS.length]}
            fillOpacity={0.88}
          />
        );
      })}
    </g>
  </Card>
);

const AchievementCards = ({ works }: { works: Work[] }) => (
  <MotionConfig reducedMotion="user">
    {/* Swipeable row on small screens, fanned-out hand once all four fit. */}
    <motion.div
      variants={animationContainer}
      className="-mx-5 -my-8 flex snap-x gap-5 overflow-x-auto px-8 py-8 md:mx-0 xl:justify-between xl:gap-[5px] xl:overflow-visible xl:px-0"
    >
      <FullStackCard />
      <GrowthCard works={works} />
      <PlatformsCard />
      <TeamsCard works={works} />
    </motion.div>
  </MotionConfig>
);

export default AchievementCards;
