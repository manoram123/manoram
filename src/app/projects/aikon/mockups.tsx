import React, { useId } from "react";
import { IconType } from "react-icons";
import { BsQrCode, BsShieldCheck, BsStars } from "react-icons/bs";
import {
  FiArchive,
  FiBell,
  FiBookmark,
  FiBox,
  FiCheck,
  FiFilter,
  FiHome,
  FiList,
  FiMenu,
  FiMessageCircle,
  FiMinusCircle,
  FiSearch,
  FiShare2,
  FiSmartphone,
  FiTarget,
  FiUsers,
} from "react-icons/fi";

// Aikon's own interface colours: blue for selling, orange for buying.
export const AIKON = {
  blue: "#3a72bf",
  deep: "#12294a",
  ink: "#1c2b42",
  mute: "#66758a",
  line: "#d9e3ef",
  mist: "#eef3f9",
  sky: "#d6e7fb",
  orange: "#b8650b",
  peach: "#fdf1e0",
  lemon: "#ffe66b",
  lilac: "#d8d0ff",
};

export type Offer = {
  side: "Buying" | "Selling";
  title: string;
  trader: string;
  company: string;
  size: string;
  location: string;
  lines: [string, string];
  tone: string;
};

// Every trader and offer here is made up.
export const OFFERS: Array<Offer> = [
  {
    side: "Selling",
    title: "WTS iPhone 17 Pro 256GB",
    trader: "Lena Vos",
    company: "Tidewater Mobile BV",
    size: "$10M - $25M",
    location: "Netherlands",
    lines: ["EU spec, sealed, 620 pcs", "Ready to ship from Rotterdam"],
    tone: "#ff9d6e",
  },
  {
    side: "Buying",
    title: "WTB Galaxy S25 Ultra",
    trader: "Omar Said",
    company: "Dune Gate Trading",
    size: "$25M - $75M",
    location: "UAE",
    lines: ["Any colour, 1,000+ pcs", "Grade A or better, weekly"],
    tone: "#8fc7a6",
  },
  {
    side: "Selling",
    title: "WTS MacBook Air M4",
    trader: "Mei Tan",
    company: "Harbour Nine Ltd",
    size: "$5M - $10M",
    location: "Hong Kong",
    lines: ["13-inch, 320 pcs, A grade", "Manifest on request"],
    tone: "#b9a6f5",
  },
  {
    side: "Buying",
    title: "WTB PlayStation 5 Slim",
    trader: "Jan Kowal",
    company: "Polaris Games Sp.",
    size: "$1M - $5M",
    location: "Poland",
    lines: ["EU plug, sealed, 300 pcs", "Repeat order every month"],
    tone: "#f3c64e",
  },
  {
    side: "Selling",
    title: "WTS AirPods Pro 3",
    trader: "Ravi Nair",
    company: "Merlion Wave Pte",
    size: "$10M - $25M",
    location: "Singapore",
    lines: ["3,000 pcs, tiered pricing", "Sealed cartons only"],
    tone: "#7fb4ee",
  },
  {
    side: "Buying",
    title: "WTB iPhone 15 128GB",
    trader: "Ana Reyes",
    company: "Costa Cell Inc",
    size: "$5M - $10M",
    location: "United States",
    lines: ["Used, A/B grade, unlocked", "2,000 pcs to Miami"],
    tone: "#f29bb2",
  },
];

const Label = ({
  x,
  y,
  size = 10,
  fill = AIKON.ink,
  weight = 500,
  anchor,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: "middle" | "end";
  children: React.ReactNode;
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={fill}
    fontWeight={weight}
    textAnchor={anchor}
  >
    {children}
  </text>
);

const Avatar = ({
  x,
  y,
  r,
  tone,
  name,
}: {
  x: number;
  y: number;
  r: number;
  tone: string;
  name: string;
}) => (
  <>
    <circle cx={x} cy={y} r={r} fill={tone} />
    <Label
      x={x}
      y={y + r * 0.34}
      size={r * 0.92}
      weight={700}
      anchor="middle"
      fill={AIKON.deep}
    >
      {name
        .split(" ")
        .map((part) => part[0])
        .join("")}
    </Label>
  </>
);

const OFFER_HEIGHT = 178;

const OfferCard = ({
  offer,
  x,
  y,
  width,
}: {
  offer: Offer;
  x: number;
  y: number;
  width: number;
}) => {
  const selling = offer.side === "Selling";
  const accent = selling ? AIKON.blue : AIKON.orange;

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={width}
        height={OFFER_HEIGHT}
        rx={12}
        fill="#fff"
        stroke={AIKON.line}
      />
      <Label x={13} y={22} size={13} weight={700}>
        {offer.title}
      </Label>
      <Avatar x={25} y={45} r={12} tone={offer.tone} name={offer.trader} />
      <Label x={44} y={42} weight={600}>
        {offer.trader}
      </Label>
      <Label x={44} y={55} fill={AIKON.mute}>
        {offer.company}
      </Label>
      <rect
        x={13}
        y={65}
        width={48}
        height={17}
        rx={8.5}
        fill="none"
        stroke={accent}
      />
      <Label x={37} y={77} size={9.5} fill={accent} anchor="middle">
        {offer.side}
      </Label>
      <Label x={68} y={77} fill={accent}>
        Company size: {offer.size}
      </Label>
      <rect
        x={9}
        y={90}
        width={width - 18}
        height={23}
        rx={6}
        fill={selling ? AIKON.mist : AIKON.peach}
      />
      <Label x={17} y={105} fill={AIKON.mute}>
        Stock location:
      </Label>
      <Label x={92} y={105} weight={700}>
        {offer.location}
      </Label>
      {offer.lines.map((line, i) => (
        <Label key={line} x={13} y={130 + i * 14} fill={AIKON.mute}>
          {line}
        </Label>
      ))}
      <FiCheck x={13} y={155} size={11} color={AIKON.ink} />
      <Label x={28} y={164} size={9}>
        Show more similar
      </Label>
      <FiMinusCircle x={120} y={155} size={11} color={AIKON.ink} />
      <Label x={135} y={164} size={9}>
        Hide
      </Label>
      <FiBookmark x={width - 24} y={155} size={11} color={AIKON.ink} />
    </g>
  );
};

const PHONE_TABS: Array<[string, IconType]> = [
  ["Home", FiHome],
  ["Feed", FiList],
  ["Aikon AI", BsStars],
  ["Chat", FiMessageCircle],
  ["Menu", FiMenu],
];

const Phone = ({
  label,
  tab,
  className,
  children,
}: {
  label: string;
  tab: string;
  className?: string;
  children: React.ReactNode;
}) => {
  const clip = `phone-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 300 620"
      role="img"
      aria-label={label}
      className={className}
    >
      <defs>
        <clipPath id={clip}>
          <rect x={9} y={9} width={282} height={602} rx={37} />
        </clipPath>
      </defs>
      <rect width={300} height={620} rx={46} fill="#0b0f16" />
      <g clipPath={`url(#${clip})`}>
        <rect x={9} y={9} width={282} height={602} fill="#fff" />
        <Label x={42} y={37} size={12} weight={700}>
          9:41
        </Label>
        <rect x={236} y={28} width={20} height={10} rx={3} fill={AIKON.ink} />
        {children}
        <rect x={9} y={544} width={282} height={67} fill="#fff" />
        <path d="M9 544 H291" stroke={AIKON.line} />
        {PHONE_TABS.map(([name, Icon], i) => {
          const x = 41 + i * 54.5;
          const active = name === tab;
          return (
            <g key={name}>
              {active && (
                <rect
                  x={x - 20}
                  y={552}
                  width={40}
                  height={21}
                  rx={10.5}
                  fill={AIKON.sky}
                />
              )}
              <Icon
                x={x - 7}
                y={555}
                size={14}
                color={active ? AIKON.blue : AIKON.ink}
              />
              <Label x={x} y={586} size={8.5} anchor="middle">
                {name}
              </Label>
            </g>
          );
        })}
        <rect x={105} y={600} width={90} height={4} rx={2} fill="#0b0f16" />
      </g>
      <rect x={108} y={19} width={84} height={24} rx={12} fill="#0b0f16" />
    </svg>
  );
};

export const FeedPhone = ({ className }: { className?: string }) => (
  <Phone
    label="Aikon mobile app showing the live offers feed"
    tab="Feed"
    className={className}
  >
    <rect x={20} y={58} width={82} height={23} rx={11.5} fill={AIKON.blue} />
    <Label x={61} y={73} fill="#fff" anchor="middle" weight={600}>
      Submit Offer
    </Label>
    <FiSearch x={202} y={62} size={15} color={AIKON.ink} />
    <BsQrCode x={231} y={62} size={14} color={AIKON.ink} />
    <FiBell x={259} y={62} size={15} color={AIKON.ink} />
    <path d="M9 92 H291" stroke={AIKON.line} />
    <rect x={20} y={102} width={58} height={20} rx={10} fill={AIKON.ink} />
    <Label x={41} y={115.5} size={9.5} fill="#fff" anchor="middle">
      Filter
    </Label>
    <FiFilter x={59} y={107} size={10} color="#fff" />
    {OFFERS.slice(0, 3).map((offer, i) => (
      <OfferCard
        key={offer.title}
        offer={offer}
        x={18}
        y={131 + i * (OFFER_HEIGHT + 10)}
        width={264}
      />
    ))}
  </Phone>
);

const Bubble = ({
  y,
  mine,
  width,
  text,
  note,
}: {
  y: number;
  mine?: boolean;
  width: number;
  text: string;
  note?: string;
}) => {
  const x = mine ? 279 - width : 21;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={note ? 44 : 29}
        rx={13}
        fill={mine ? AIKON.blue : AIKON.mist}
      />
      <Label x={x + 12} y={y + 18} size={10.5} fill={mine ? "#fff" : AIKON.ink}>
        {text}
      </Label>
      {note && (
        <Label
          x={x + 12}
          y={y + 33}
          size={9}
          fill={mine ? "#dbe9fb" : AIKON.mute}
        >
          {note}
        </Label>
      )}
    </g>
  );
};

export const ChatPhone = ({ className }: { className?: string }) => (
  <Phone
    label="Aikon mobile app showing a translated chat attached to an offer"
    tab="Chat"
    className={className}
  >
    <Avatar x={36} y={71} r={15} tone={OFFERS[0].tone} name="Lena Vos" />
    <Label x={60} y={68} size={12} weight={700}>
      Lena Vos
    </Label>
    <Label x={60} y={82} fill={AIKON.mute}>
      Tidewater Mobile BV
    </Label>
    <path d="M9 98 H291" stroke={AIKON.line} />
    <rect x={18} y={108} width={264} height={46} rx={10} fill={AIKON.sky} />
    <FiBox x={29} y={123} size={16} color={AIKON.blue} />
    <Label x={55} y={127} size={11} weight={700}>
      WTS iPhone 17 Pro 256GB
    </Label>
    <Label x={55} y={142} fill={AIKON.mute}>
      620 pcs, Netherlands
    </Label>
    <Bubble
      y={174}
      mine
      width={168}
      text="Is the full lot still available?"
    />
    <Bubble
      y={213}
      width={186}
      text="Yes, all 620 units are sealed."
      note="Translated from Spanish"
    />
    <Bubble y={267} mine width={176} text="Can you ship 300 to Warsaw?" />
    <Bubble
      y={306}
      width={194}
      text="Sure. Ready to leave on Friday."
      note="Translated from Spanish"
    />
    <Bubble y={360} mine width={126} text="Great, let's do it." />
    <rect
      x={18}
      y={500}
      width={264}
      height={32}
      rx={16}
      fill="#fff"
      stroke={AIKON.line}
    />
    <Label x={34} y={520} size={10.5} fill={AIKON.mute}>
      Message Lena
    </Label>
    <circle cx={265} cy={516} r={11} fill={AIKON.blue} />
    <path d="M261 516 H269 M266 512.5 L269.5 516 L266 519.5" stroke="#fff" fill="none" strokeWidth={1.5} />
  </Phone>
);

const WEB_NAV: Array<[string, IconType]> = [
  ["Home", FiHome],
  ["Offers", FiList],
  ["Alerts", FiTarget],
  ["Messages", FiMessageCircle],
  ["Aikon AI", BsStars],
  ["Contacts", FiUsers],
  ["My Offers", FiBox],
  ["Saved Offers", FiArchive],
  ["Affiliations", FiShare2],
  ["Notifications", FiBell],
];

const Browser = ({
  label,
  page,
  className,
  children,
}: {
  label: string;
  page: string;
  className?: string;
  children: React.ReactNode;
}) => {
  const clip = `browser-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 1120 700"
      role="img"
      aria-label={label}
      className={className}
    >
      <defs>
        <clipPath id={clip}>
          <rect width={1120} height={700} rx={18} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width={1120} height={700} fill={AIKON.mist} />
        <rect width={1120} height={46} fill="#fff" />
        {["#ff7a59", "#ffd15c", "#7fcf9a"].map((fill, i) => (
          <circle key={fill} cx={26 + i * 19} cy={23} r={6} fill={fill} />
        ))}
        <rect x={400} y={11} width={320} height={24} rx={12} fill={AIKON.mist} />
        <Label x={560} y={27} size={12} anchor="middle" fill={AIKON.mute}>
          web.aikon.app
        </Label>
        <image href="/aikon.png" x={24} y={64} width={44} height={44} />
        {WEB_NAV.map(([name, Icon], i) => {
          const y = 128 + i * 43;
          const active = name === page;
          return (
            <g key={name}>
              {active && (
                <rect
                  x={16}
                  y={y}
                  width={170}
                  height={36}
                  rx={18}
                  fill={AIKON.sky}
                />
              )}
              <Icon
                x={30}
                y={y + 10}
                size={16}
                color={active ? AIKON.blue : AIKON.mute}
              />
              <Label
                x={58}
                y={y + 23}
                size={14}
                weight={active ? 700 : 500}
                fill={active ? AIKON.blue : AIKON.ink}
              >
                {name}
              </Label>
            </g>
          );
        })}
        <rect x={16} y={574} width={170} height={38} rx={19} fill={AIKON.blue} />
        <FiSmartphone x={34} y={585} size={16} color="#fff" />
        <Label x={60} y={598} size={14} weight={600} fill="#fff">
          Download App
        </Label>
        {children}
      </g>
    </svg>
  );
};

const FILTERS: Array<[string, number]> = [
  ["All offers", 88],
  ["Buying", 72],
  ["Selling", 72],
  ["New Phones", 100],
  ["Laptops", 78],
  ["Gaming Consoles", 130],
];

export const OffersBrowser = ({ className }: { className?: string }) => {
  let x = 210;
  return (
    <Browser
      label="Aikon web app showing buying and selling offers in a grid"
      page="Offers"
      className={className}
    >
      {FILTERS.map(([name, width], i) => {
        const left = x;
        x += width + 8;
        return (
          <g key={name}>
            <rect
              x={left}
              y={66}
              width={width}
              height={32}
              rx={16}
              fill={i === 0 ? AIKON.deep : "#fff"}
              stroke={i === 0 ? AIKON.deep : AIKON.line}
            />
            <Label
              x={left + width / 2}
              y={86}
              size={12}
              anchor="middle"
              fill={i === 0 ? "#fff" : AIKON.ink}
            >
              {name}
            </Label>
          </g>
        );
      })}
      <rect x={968} y={66} width={128} height={32} rx={16} fill={AIKON.blue} />
      <Label x={1032} y={86} size={12} weight={600} anchor="middle" fill="#fff">
        Submit Offer
      </Label>
      {[...OFFERS, ...OFFERS.slice(2, 5)].map((offer, i) => (
        <OfferCard
          key={i}
          offer={offer}
          x={210 + (i % 3) * 298}
          y={116 + Math.floor(i / 3) * (OFFER_HEIGHT + 14)}
          width={286}
        />
      ))}
    </Browser>
  );
};

const THREADS: Array<[Offer, string, string]> = [
  [OFFERS[0], "Ready to leave on Friday.", "2m"],
  [OFFERS[1], "Can you do 1,200 a week?", "18m"],
  [OFFERS[2], "Sending the manifest now.", "1h"],
  [OFFERS[4], "What is your best tier price?", "3h"],
  [OFFERS[5], "All units are unlocked.", "5h"],
];

const WebBubble = ({
  y,
  mine,
  width,
  text,
  note,
}: {
  y: number;
  mine?: boolean;
  width: number;
  text: string;
  note?: string;
}) => {
  const x = mine ? 1072 - width : 562;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={note ? 58 : 40}
        rx={18}
        fill={mine ? AIKON.blue : AIKON.mist}
      />
      <Label x={x + 18} y={y + 25} size={14} fill={mine ? "#fff" : AIKON.ink}>
        {text}
      </Label>
      {note && (
        <Label x={x + 18} y={y + 44} size={11.5} fill={AIKON.mute}>
          {note}
        </Label>
      )}
    </g>
  );
};

export const MessagesBrowser = ({ className }: { className?: string }) => (
  <Browser
    label="Aikon web app showing conversations, each attached to an offer"
    page="Messages"
    className={className}
  >
    <rect
      x={210}
      y={64}
      width={314}
      height={616}
      rx={16}
      fill="#fff"
      stroke={AIKON.line}
    />
    <Label x={232} y={98} size={18} weight={700}>
      Messages
    </Label>
    {THREADS.map(([offer, preview, time], i) => {
      const y = 116 + i * 80;
      return (
        <g key={offer.title}>
          {i === 0 && (
            <rect
              x={220}
              y={y}
              width={294}
              height={74}
              rx={12}
              fill={AIKON.mist}
            />
          )}
          <Avatar
            x={250}
            y={y + 37}
            r={18}
            tone={offer.tone}
            name={offer.trader}
          />
          <Label x={280} y={y + 25} size={13} weight={700}>
            {offer.trader}
          </Label>
          <Label x={500} y={y + 25} size={11} fill={AIKON.mute} anchor="end">
            {time}
          </Label>
          <Label x={280} y={y + 42} size={11.5} fill={AIKON.blue}>
            {offer.title}
          </Label>
          <Label x={280} y={y + 59} size={12} fill={AIKON.mute}>
            {preview}
          </Label>
        </g>
      );
    })}
    <rect
      x={538}
      y={64}
      width={558}
      height={616}
      rx={16}
      fill="#fff"
      stroke={AIKON.line}
    />
    <Avatar x={580} y={101} r={19} tone={OFFERS[0].tone} name="Lena Vos" />
    <Label x={612} y={97} size={15} weight={700}>
      Lena Vos
    </Label>
    <Label x={612} y={115} size={12} fill={AIKON.mute}>
      Tidewater Mobile BV
    </Label>
    <BsShieldCheck x={1050} y={90} size={20} color={AIKON.blue} />
    <rect x={558} y={138} width={518} height={64} rx={14} fill={AIKON.sky} />
    <FiBox x={576} y={158} size={24} color={AIKON.blue} />
    <Label x={616} y={165} size={14} weight={700}>
      WTS iPhone 17 Pro 256GB
    </Label>
    <Label x={616} y={184} size={12} fill={AIKON.mute}>
      620 pcs, sealed, Netherlands
    </Label>
    <WebBubble y={228} mine width={236} text="Is the full lot still available?" />
    <WebBubble
      y={282}
      width={254}
      text="Yes, all 620 units are sealed."
      note="Translated from Spanish"
    />
    <WebBubble y={354} mine width={248} text="Can you ship 300 to Warsaw?" />
    <WebBubble
      y={408}
      width={264}
      text="Sure. Ready to leave on Friday."
      note="Translated from Spanish"
    />
    <WebBubble y={480} mine width={168} text="Great, let's do it." />
    <rect
      x={558}
      y={618}
      width={518}
      height={44}
      rx={22}
      fill="#fff"
      stroke={AIKON.line}
    />
    <Label x={580} y={645} size={13} fill={AIKON.mute}>
      Message Lena
    </Label>
    <circle cx={1053} cy={640} r={15} fill={AIKON.blue} />
    <path
      d="M1047 640 H1059 M1054.5 635.5 L1059 640 L1054.5 644.5"
      stroke="#fff"
      fill="none"
      strokeWidth={2}
    />
  </Browser>
);
