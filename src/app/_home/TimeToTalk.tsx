import React, { useEffect, useState } from "react";
import { FiMail } from "react-icons/fi";

const DAY = 24 * 60;
// Nepal is 5 hours 45 minutes ahead of UTC, all year round.
const KATHMANDU_OFFSET = 345;
const FIRST_HOUR = 9;
const LAST_HOUR = 21;

const wrap = (minutes: number) => ((minutes % DAY) + DAY) % DAY;

const kathmanduNow = () => {
  const now = new Date();
  return wrap(now.getUTCHours() * 60 + now.getUTCMinutes() + KATHMANDU_OFFSET);
};

const toVisitorTime = (kathmandu: number) =>
  wrap(kathmandu - KATHMANDU_OFFSET - new Date().getTimezoneOffset());

const format = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
};

const skyColor = (hour: number) => {
  if (hour < 5 || hour >= 19) return "#12294a";
  if (hour < 7 || hour >= 17) return "#e8a987";
  return "#a9c8ee";
};

const STARS = [
  [38, 34],
  [84, 66],
  [128, 26],
  [176, 54],
  [228, 24],
  [276, 60],
  [322, 30],
];

// The sun and the moon each take twelve hours to cross the sky.
const orbit = (progress: number) => ({
  x: 24 + progress * 312,
  y: 84 - Math.sin(progress * Math.PI) * 44,
});

export const Sky = ({ time }: { time: number }) => {
  const hour = time / 60;
  const night = hour < 5 || hour >= 19;
  const daytime = hour >= 6 && hour < 18;
  const { x, y } = orbit((wrap(time - (daytime ? 6 : 18) * 60) / DAY) * 2);
  const awake = hour >= 6 && hour < 23;

  return (
    <svg viewBox="0 0 360 200" className="block w-full" aria-hidden="true">
      <rect
        width={360}
        height={200}
        fill={skyColor(hour)}
        className="transition-[fill] duration-500 motion-reduce:transition-none"
      />
      <g
        fill="#fff"
        opacity={night ? 1 : 0}
        className="transition-opacity duration-500 motion-reduce:transition-none"
      >
        {STARS.map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r={2} />
        ))}
      </g>
      {daytime ? (
        <circle cx={x} cy={y} r={21} fill="#ffd66b" />
      ) : (
        <path
          transform={`translate(${x} ${y})`}
          d="M6 -18 A18 18 0 1 0 18 6 A14 14 0 0 1 6 -18 Z"
          fill="#fff"
        />
      )}
      {/* The Himalaya, with a house in front. */}
      <path d="M-10 168 L62 82 L112 136 L178 52 L250 138 L300 92 L370 160 V200 H-10 Z" fill="#6f8fc0" />
      <path d="M178 52 L149 89 L166 98 L180 86 L194 99 L210 90 Z M62 82 L42 106 L56 113 L64 105 L74 113 L86 108 Z M300 92 L282 108.5 L294 116 L302 109 L313 116 L322 112 Z" fill="#fff" />
      <path d="M-10 178 Q80 138 190 168 T370 162 V200 H-10 Z" fill="#2f5288" />
      <path d="M236 176 V150 H278 V176 Z" fill="#fff" />
      <path d="M229 152 L257 131 L285 152 Z" fill="#cf5b43" />
      <rect
        x={250}
        y={157}
        width={14}
        height={12}
        rx={2}
        fill={!awake ? "#12294a" : daytime ? "#a9c8ee" : "#ffd66b"}
      />
    </svg>
  );
};

const TimeToTalk = () => {
  const [time, setTime] = useState(10 * 60);
  const [visitorTime, setVisitorTime] = useState<number | null>(null);

  const choose = (minutes: number) => {
    setTime(minutes);
    setVisitorTime(toVisitorTime(minutes));
  };

  // Only the browser knows the visitor's clock.
  useEffect(() => choose(kathmanduNow()), []);

  const good = time >= FIRST_HOUR * 60 && time < LAST_HOUR * 60;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white text-[#12294a]">
      <Sky time={time} />
      <div className="flex flex-1 flex-col justify-between p-4 md:p-6 xl:p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-[#66758a]">My time in Kathmandu</p>
            <p className="text-3xl font-bold tabular-nums tracking-tight">
              {format(time)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-[#66758a]">Your time</p>
            <p className="text-lg font-bold tabular-nums">
              {visitorTime === null ? "--:--" : format(visitorTime)}
            </p>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={DAY - 1}
          value={time}
          onChange={(e) => choose(Number(e.target.value))}
          aria-label="Time in Kathmandu"
          aria-valuetext={`${format(time)} in Kathmandu`}
          className="h-6 w-full cursor-pointer accent-[#2457d6]"
        />

        <div className="flex items-center justify-between gap-2">
          <p aria-live="polite" className="flex items-center gap-2 whitespace-nowrap font-semibold">
            <span
              className={`h-3 w-3 shrink-0 rounded-full ${
                good ? "bg-[#1f9d57]" : "bg-[#b8c4d4]"
              }`}
            />
            {good ? "Good time to talk" : "Better by email"}
          </p>
          <a
            href="mailto:baudelmanoram123@gmail.com"
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#12294a] px-3.5 py-2.5 font-semibold text-white outline-none transition-colors hover:bg-[#2457d6] focus-visible:ring-2 focus-visible:ring-[#2457d6] focus-visible:ring-offset-2"
          >
            <FiMail aria-hidden="true" />
            Email me
          </a>
        </div>
      </div>
    </div>
  );
};

export default TimeToTalk;
