import React, { useState } from "react";

const LAYERS = [
  {
    name: "Web app",
    text: "Developed Aikon's web application, web.aikon.app, extending the platform from mobile to the browser. It covers offers, messaging, alerts and Aikon AI, with QR code sign-in from the mobile app.",
    fill: "#ffe66b",
  },
  {
    name: "APIs",
    text: "Develop and maintain the APIs that power the platform, working closely with the mobile development team to deliver a consistent experience across web, iOS and Android.",
    fill: "#ff7a59",
  },
  {
    name: "Infrastructure",
    text: "Manage and maintain the infrastructure that supports Aikon's web and mobile applications.",
    fill: "#d8d0ff",
  },
  {
    name: "Custom dashboards",
    text: "Develop custom internal dashboards that support the team in managing the platform and its day-to-day operations.",
    fill: "#8dbbf2",
  },
];

const MyWork = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <svg viewBox="0 0 400 402" className="w-full" aria-hidden="true">
        {/* Bottom layer first, so each one overlaps the layer below it. */}
        {LAYERS.map((layer, i) => ({ ...layer, i }))
          .reverse()
          .map(({ name, fill, i }) => {
            const y = 112 + i * 56;
            const shift = i === active ? 0 : i < active ? -14 : 14;
            return (
              <g
                key={name}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="cursor-pointer transition-all duration-500 ease-out motion-reduce:transition-none"
                style={{
                  transform: `translate(${i === active ? 14 : 0}px, ${shift}px)`,
                }}
              >
                <path
                  d={`M200 ${y + 84} L30 ${y} V${y + 18} L200 ${y + 102} L370 ${
                    y + 18
                  } V${y} Z`}
                  fill={fill}
                />
                <path
                  d={`M200 ${y + 84} L30 ${y} V${y + 18} L200 ${y + 102} L370 ${
                    y + 18
                  } V${y} Z`}
                  fill="#12294a"
                  fillOpacity={0.3}
                />
                <path
                  d={`M200 ${y - 84} L370 ${y} L200 ${y + 84} L30 ${y} Z`}
                  fill={fill}
                />
                {/* Shades the layers that aren't selected. */}
                <path
                  d={`M200 ${y - 84} L370 ${y} V${y + 18} L200 ${
                    y + 102
                  } L30 ${y + 18} V${y} Z`}
                  fill="#12294a"
                  stroke="#12294a"
                  strokeWidth={1}
                  className="transition-opacity duration-500 motion-reduce:transition-none"
                  opacity={i === active ? 0 : 0.55}
                />
              </g>
            );
          })}
      </svg>

      <ul className="flex flex-col">
        {LAYERS.map(({ name, text, fill }, i) => (
          <li key={name}>
            <button
              type="button"
              aria-expanded={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="flex w-full items-center gap-3 rounded-lg py-3 text-left text-xl font-bold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-white md:text-2xl"
            >
              <span
                className="h-4 w-4 shrink-0 rounded"
                style={{ background: fill }}
              />
              {name}
            </button>
            <div
              className={`grid transition-all duration-300 motion-reduce:transition-none ${
                i === active
                  ? "grid-rows-[1fr] opacity-100"
                  : "invisible grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="overflow-hidden pl-7 text-base leading-relaxed text-[#d6e7fb]">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyWork;
