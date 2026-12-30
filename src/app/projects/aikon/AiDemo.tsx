import React, { useState } from "react";
import AiPhone, { Demo } from "./AiPhone";

// Sample conversations. Each one mirrors something the Aikon AI agent does.
const DEMOS: Array<Demo> = [
  {
    scene: "stock",
    prompt: "Find me stock",
    ask: "I need 500 iPhone 17 Pro, EU spec, sealed.",
    reply: "I found a strong match. One seller has enough for the full order.",
    card: {
      title: "WTS iPhone 17 Pro 256GB",
      detail: "620 pcs, sealed, Netherlands",
      action: "Message seller",
    },
  },
  {
    scene: "incognito",
    prompt: "Hide my company",
    ask: "Post my offer, but don't show who we are.",
    reply:
      "Done. Everyone can see the offer, and your company stays hidden until you reveal it.",
    card: {
      title: "Incognito is on",
      detail: "Name and contacts are hidden",
      action: "Change privacy",
    },
  },
  {
    scene: "invite",
    prompt: "Invite a partner",
    ask: "Invite Polaris Games to join me on Aikon.",
    reply: "Your invite is ready. Take a look before I send it.",
    card: {
      title: "Invite to Polaris Games",
      detail: "From your company profile",
      action: "Send invite",
    },
  },
  {
    scene: "nudge",
    prompt: "Give me a nudge",
    reply:
      "You often buy Galaxy phones in bulk. A new lot was just posted that fits.",
    card: {
      title: "WTS Galaxy S25 Ultra",
      detail: "1,400 pcs, grade A, UAE",
      action: "View offer",
    },
  },
];

const AiDemo = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div>
        <h2 className="text-3xl font-bold leading-[1.05] tracking-tighter md:text-5xl">
          Ask Aikon AI, and it does the legwork
        </h2>
        <p className="mt-4 max-w-md text-base">
          The built-in agent learns what a business trades. It finds offers,
          handles privacy, invites partners and speaks up when something
          relevant appears. It even guides new traders through sign-up.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {DEMOS.map(({ prompt }, i) => (
            <button
              key={prompt}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border-2 border-[#1c1145] px-4 py-2 font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#1c1145] focus-visible:ring-offset-2 focus-visible:ring-offset-[#d8d0ff] ${
                i === active
                  ? "bg-[#1c1145] text-white"
                  : "hover:bg-[#1c1145]/10"
              }`}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <AiPhone demo={DEMOS[active]} />
    </div>
  );
};

export default AiDemo;
