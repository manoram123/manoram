import React from "react";
import { BsPatchCheckFill } from "react-icons/bs";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";

// Shared by every moving part of the graphics.
const MOVE =
  "transition-all duration-500 ease-out motion-reduce:transition-none";

const Feature = ({
  title,
  text,
  className,
  viewBox,
  children,
}: {
  title: string;
  text: string;
  className: string;
  viewBox: string;
  children: React.ReactNode;
}) => (
  <div
    className={`group flex flex-col justify-between gap-8 overflow-hidden rounded-3xl p-6 md:p-8 ${className}`}
  >
    <svg
      viewBox={viewBox}
      className="w-full overflow-visible"
      aria-hidden="true"
    >
      {children}
    </svg>
    <div>
      <h3 className="text-xl font-bold leading-tight tracking-tight md:text-2xl">
        {title}
      </h3>
      <p className="mt-2 text-base leading-snug">{text}</p>
    </div>
  </div>
);

const Incognito = () => (
  <Feature
    title="Post big, stay invisible"
    text="Incognito offers are public, but the company behind them isn't. Traders reveal who they are one chat at a time."
    className="bg-[#12294a] text-white md:col-span-3"
    viewBox="0 0 400 190"
  >
    <rect x={70} y={14} width={260} height={162} rx={18} fill="#fff" />
    <circle cx={108} cy={56} r={20} fill="#ff9d6e" />
    <rect x={140} y={42} width={112} height={10} rx={5} fill="#12294a" />
    <rect x={140} y={60} width={76} height={8} rx={4} fill="#9fb0c6" />
    <rect x={88} y={96} width={224} height={26} rx={8} fill="#d6e7fb" />
    <rect x={88} y={134} width={170} height={8} rx={4} fill="#9fb0c6" />
    <rect x={88} y={150} width={120} height={8} rx={4} fill="#9fb0c6" />
    {/* The cover slides away on hover to reveal the trader. */}
    <g className={`${MOVE} group-hover:translate-x-[190px] group-hover:-rotate-6`}>
      <rect x={52} y={26} width={228} height={60} rx={14} fill="#3a72bf" />
      <circle cx={136} cy={56} r={14} fill="none" stroke="#fff" strokeWidth={6} />
      <circle cx={196} cy={56} r={14} fill="none" stroke="#fff" strokeWidth={6} />
      <path
        d="M150 54 Q166 46 182 54 M110 40 H222"
        fill="none"
        stroke="#fff"
        strokeWidth={6}
        strokeLinecap="round"
      />
    </g>
  </Feature>
);

const SPEECH = [
  { text: "Hello", x: 14, y: 20, w: 124, fill: "#3a72bf", ink: "#fff", move: "group-hover:-translate-y-2" },
  { text: "Hola", x: 150, y: 58, w: 112, fill: "#ff7a59", ink: "#2e0b00", move: "group-hover:translate-y-2" },
  { text: "Привет", x: 40, y: 108, w: 148, fill: "#12294a", ink: "#fff", move: "group-hover:translate-y-2" },
  { text: "你好", x: 268, y: 104, w: 108, fill: "#fff", ink: "#12294a", move: "group-hover:-translate-y-2" },
];

const Translation = () => (
  <Feature
    title="Four languages, one conversation"
    text="Chat translates itself between English, Spanish, Russian and Mandarin, and every thread stays attached to its offer."
    className="bg-[#ffe66b] text-[#2b2400] md:col-span-3"
    viewBox="0 0 400 190"
  >
    {SPEECH.map(({ text, x, y, w, fill, ink, move }) => (
      <g key={text} className={`${MOVE} ${move}`}>
        <path
          d={`M${x + 24} ${y + 50} v20 l22 -20 z`}
          fill={fill}
        />
        <rect x={x} y={y} width={w} height={56} rx={28} fill={fill} />
        <text
          x={x + w / 2}
          y={y + 37}
          fontSize={25}
          fontWeight={700}
          textAnchor="middle"
          fill={ink}
        >
          {text}
        </text>
      </g>
    ))}
  </Feature>
);

const SmartFeed = () => (
  <Feature
    title="A feed that learns"
    text="Every “show more” and “hide” tunes which offers come first."
    className="bg-[#ff7a59] text-[#2e0b00] md:col-span-2"
    viewBox="0 0 240 170"
  >
    <g className={`${MOVE} group-hover:translate-y-[56px]`}>
      <rect x={20} y={6} width={200} height={46} rx={12} fill="#ffc0ae" />
      <rect x={34} y={24} width={92} height={10} rx={5} fill="#2e0b00" fillOpacity={0.4} />
    </g>
    <g className={`${MOVE} group-hover:translate-y-[56px]`}>
      <rect x={20} y={62} width={200} height={46} rx={12} fill="#ffc0ae" />
      <rect x={34} y={80} width={118} height={10} rx={5} fill="#2e0b00" fillOpacity={0.4} />
    </g>
    <g className={`${MOVE} group-hover:-translate-y-[112px]`}>
      <rect x={20} y={118} width={200} height={46} rx={12} fill="#fff" />
      <rect x={34} y={136} width={104} height={10} rx={5} fill="#2e0b00" />
      <path
        d="M184 142 l7 7 l13 -16"
        fill="none"
        stroke="#ff7a59"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </Feature>
);

const BARS = [5, 9, 3, 7, 3, 11, 5, 3, 9, 5, 7, 3, 9, 3, 5, 11, 3, 7];

const DeviceChecks = () => {
  let x = 28;
  return (
    <Feature
      title="Check the device first"
      text="Built-in tools validate a device's IMEI before any stock changes hands."
      className="bg-[#bfe8cf] text-[#0d2e1b] md:col-span-2"
      viewBox="0 0 240 170"
    >
      <rect x={10} y={14} width={220} height={142} rx={16} fill="#fff" />
      {BARS.map((width, i) => {
        const left = x;
        x += width + 4.4;
        return (
          <rect
            key={i}
            x={left}
            y={34}
            width={width}
            height={82}
            fill="#0d2e1b"
          />
        );
      })}
      <text
        x={120}
        y={140}
        fontSize={13}
        fontWeight={600}
        textAnchor="middle"
        fill="#0d2e1b"
      >
        IMEI 35 000000 000000 0
      </text>
      <rect
        x={0}
        y={42}
        width={240}
        height={6}
        rx={3}
        fill="#ff7a59"
        className={`${MOVE} group-hover:translate-y-[62px]`}
      />
    </Feature>
  );
};

// A decorative pattern shaped like a QR code. It doesn't scan.
const QR_CELLS = Array.from({ length: 81 }, (_, i) => i).filter((i) => {
  const row = Math.floor(i / 9);
  const col = i % 9;
  const corner =
    (row < 3 && col < 3) || (row < 3 && col > 5) || (row > 5 && col < 3);
  return !corner && (row * 7 + col * 5 + row * col) % 3 !== 0;
});

const Trust = () => (
  <Feature
    title="Know who you're dealing with"
    text="Verified badges, trader endorsements and a QR code that opens a company's profile."
    className="bg-[#d6e7fb] text-[#12294a] md:col-span-2"
    viewBox="0 0 240 170"
  >
    <g
      className={`${MOVE} group-hover:-rotate-6`}
      style={{ transformOrigin: "120px 85px" }}
    >
      <rect x={42} y={6} width={156} height={156} rx={20} fill="#fff" />
      {QR_CELLS.map((i) => (
        <rect
          key={i}
          x={57 + (i % 9) * 14}
          y={21 + Math.floor(i / 9) * 14}
          width={12}
          height={12}
          rx={3}
          fill="#12294a"
        />
      ))}
      {[
        [57, 21],
        [141, 21],
        [57, 105],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <rect
            x={cx + 3}
            y={cy + 3}
            width={34}
            height={34}
            rx={8}
            fill="none"
            stroke="#12294a"
            strokeWidth={6}
          />
          <rect x={cx + 14} y={cy + 14} width={12} height={12} rx={3} fill="#12294a" />
        </g>
      ))}
    </g>
    <g
      className={`${MOVE} group-hover:scale-110`}
      style={{ transformOrigin: "196px 138px" }}
    >
      <circle cx={196} cy={138} r={27} fill="#d6e7fb" />
      <BsPatchCheckFill x={173} y={115} size={46} color="#3a72bf" />
    </g>
  </Feature>
);

export const FeatureGrid = () => (
  <div className="grid gap-4 md:grid-cols-6 md:gap-5">
    <Incognito />
    <Translation />
    <SmartFeed />
    <DeviceChecks />
    <Trust />
  </div>
);

// Each colour marks the same detail in the message and in the finished offer.
const MARK = {
  product: "bg-[#c5dcf8]",
  quantity: "bg-[#ffe66b]",
  spec: "bg-[#d8d0ff]",
  place: "bg-[#ffc9ba]",
};

const Mark = ({
  kind,
  children,
}: {
  kind: keyof typeof MARK;
  children: React.ReactNode;
}) => (
  <span className={`rounded-md box-decoration-clone px-1.5 py-0.5 text-[#12294a] ${MARK[kind]}`}>
    {children}
  </span>
);

export const MessageToOffer = () => (
  <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
    <div className="w-full rounded-3xl rounded-bl-md bg-white p-6 text-lg leading-loose text-[#12294a] shadow-sm md:w-[42%]">
      <Mark kind="product">iPhone 15 Pro Max 256gb</Mark>{" "}
      <Mark kind="spec">sealed</Mark> <Mark kind="quantity">500pcs</Mark>{" "}
      <Mark kind="spec">US spec</Mark> <Mark kind="place">HK stock</Mark>, dm
      best price
    </div>
    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#12294a] text-2xl text-white">
      <FiArrowRight aria-hidden="true" className="hidden md:block" />
      <FiArrowDown aria-hidden="true" className="md:hidden" />
    </span>
    <dl className="grid w-full grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 rounded-3xl bg-white p-6 text-base text-[#12294a] shadow-sm md:w-[42%]">
      <dt>Product</dt>
      <dd className="font-semibold">
        <Mark kind="product">iPhone 15 Pro Max 256GB</Mark>
      </dd>
      <dt>Quantity</dt>
      <dd className="font-semibold">
        <Mark kind="quantity">500 units</Mark>
      </dd>
      <dt>Condition</dt>
      <dd className="font-semibold">
        <Mark kind="spec">Sealed, US spec</Mark>
      </dd>
      <dt>Location</dt>
      <dd className="font-semibold">
        <Mark kind="place">Hong Kong</Mark>
      </dd>
    </dl>
  </div>
);
