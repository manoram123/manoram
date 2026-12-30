import React, { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { AIKON, OFFERS, Offer } from "./mockups";

type SearchOffer = Pick<
  Offer,
  "side" | "title" | "trader" | "company" | "location" | "tone"
>;

// More made-up offers, so each search has a few results.
const SAMPLES: Array<SearchOffer> = [
  ...OFFERS,
  {
    side: "Buying",
    title: "WTB iPhone 17 Pro Max",
    trader: "Nils Berg",
    company: "Fjord Devices AS",
    location: "Norway",
    tone: "#8fc7a6",
  },
  {
    side: "Selling",
    title: "WTS iPhone 17 256GB",
    trader: "Sara Costa",
    company: "Porto Mobile Lda",
    location: "Portugal",
    tone: "#f3c64e",
  },
  {
    side: "Selling",
    title: "WTS Galaxy Z Fold7",
    trader: "Huda Karim",
    company: "Palm Quay FZE",
    location: "UAE",
    tone: "#b9a6f5",
  },
  {
    side: "Selling",
    title: "WTS PlayStation 5 Pro",
    trader: "Tom Hale",
    company: "Northpier Games Ltd",
    location: "United Kingdom",
    tone: "#7fb4ee",
  },
];

const EXAMPLES = ["iphne 17", "galxy uae", "playstaton"];

const distance = (a: string, b: string) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    row = next;
  }
  return row[b.length];
};

// Compares against the start of the word, so results appear while typing.
// Longer terms may contain more typos.
const matches = (term: string, word: string) => {
  const target = word.toLowerCase();
  if (target.startsWith(term)) return true;
  const typos = term.length >= 8 ? 2 : term.length >= 4 ? 1 : 0;
  if (!typos) return false;
  return [-1, 0, 1].some(
    (extra) => distance(term, target.slice(0, term.length + extra)) <= typos
  );
};

const words = ({ title, company, location, side }: SearchOffer) =>
  `${title} ${company} ${location} ${side}`.split(" ");

const Highlight = ({ text, terms }: { text: string; terms: Array<string> }) => (
  <>
    {text.split(" ").map((word, i) => (
      <React.Fragment key={i}>
        {i > 0 && " "}
        {terms.some((term) => matches(term, word)) ? (
          <mark className="rounded bg-[#ffe66b] px-0.5 text-inherit">
            {word}
          </mark>
        ) : (
          word
        )}
      </React.Fragment>
    ))}
  </>
);

// A small stand-in that runs in the browser on sample offers. It isn't
// connected to Aikon's search.
const SearchDemo = () => {
  const [query, setQuery] = useState(EXAMPLES[0]);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = SAMPLES.filter((offer) =>
    terms.every((term) => words(offer).some((word) => matches(term, word)))
  ).slice(0, 3);

  return (
    <div style={{ color: AIKON.ink }}>
      <div className="rounded-3xl bg-white p-3 md:p-4">
        <div
          className="flex items-center gap-3 rounded-2xl px-4 focus-within:ring-2 focus-within:ring-[#3a72bf]"
          style={{ background: AIKON.mist }}
        >
          <FiSearch
            aria-hidden="true"
            className="shrink-0 text-lg"
            style={{ color: AIKON.blue }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search sample offers"
            placeholder="Search offers"
            autoComplete="off"
            spellCheck={false}
            className="w-full min-w-0 bg-transparent py-3.5 text-base font-medium outline-none placeholder:text-[#66758a]"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-[#3a72bf]"
            >
              <FiX />
            </button>
          )}
        </div>

        <ul aria-live="polite" className="mt-2 h-[222px]">
          {results.map((offer) => (
            <li
              key={offer.title}
              className="flex h-[74px] items-center gap-3 border-b border-[#d9e3ef] px-1 last:border-0 md:px-2"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{ background: offer.tone, color: AIKON.deep }}
              >
                {offer.trader
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">
                  <Highlight text={offer.title} terms={terms} />
                </p>
                <p className="truncate text-sm" style={{ color: AIKON.mute }}>
                  <Highlight text={offer.company} terms={terms} />,{" "}
                  <Highlight text={offer.location} terms={terms} />
                </p>
              </div>
              <span
                className="hidden rounded-full border px-2.5 py-0.5 text-xs sm:block"
                style={{
                  color: offer.side === "Selling" ? AIKON.blue : AIKON.orange,
                  borderColor: "currentColor",
                }}
              >
                {offer.side}
              </span>
            </li>
          ))}
          {results.length === 0 && (
            <li
              className="flex h-full items-center justify-center text-center"
              style={{ color: AIKON.mute }}
            >
              No sample offers match. Try a phone, laptop or country.
            </li>
          )}
        </ul>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            aria-pressed={query === example}
            onClick={() => setQuery(example)}
            className={`rounded-full border-2 border-[#2e0b00] px-4 py-1.5 font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#2e0b00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ff7a59] ${
              query === example
                ? "bg-[#2e0b00] text-white"
                : "text-[#2e0b00] hover:bg-[#2e0b00]/10"
            }`}
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchDemo;
