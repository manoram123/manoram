import React from "react";
import { BlogType } from "@/types/blog";
import { COVERS } from "./covers";

// The cut edges of the pages: thin lines between sheets of paper.
const SHEETS = "#fff 0 3px, #c3cfdf 3px 4px";

// An article as a closed book. Pointing at its link opens the cover onto the
// first page. The link around it needs the "group" class.
const Book = ({ node, opening }: BlogType & { opening?: Array<string> }) => {
  const cover = COVERS[node.slug];
  if (!cover) return null;
  const { Art, panel, spine, board } = cover;

  return (
    <div className="relative aspect-[3/4] w-full [perspective:2200px]">
      {/* A ribbon marking the page */}
      <span
        aria-hidden="true"
        className="absolute -bottom-5 right-12 h-14 w-7 bg-[#ffd66b] [clip-path:polygon(0_0,100%_0,100%_100%,50%_74%,0_100%)]"
      />
      <div className={`absolute inset-0 rounded-l-lg rounded-r-2xl ${board}`} />
      <div
        className="absolute bottom-2 left-2 right-2 top-3 rounded-r-lg"
        style={{ background: `repeating-linear-gradient(90deg, ${SHEETS})` }}
      />
      <div
        className="absolute bottom-2 left-2 right-5 top-3 rounded-br-lg"
        style={{ background: `repeating-linear-gradient(0deg, ${SHEETS})` }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-5 left-2 right-5 top-3 overflow-hidden bg-white py-8 pl-12 pr-6 text-[#12294a] xl:pl-16"
      >
        {opening?.map((text) => (
          <p key={text} className="mb-3 text-sm leading-relaxed">
            {text}
          </p>
        ))}
        <span className="absolute inset-x-0 bottom-0 h-8 bg-white" />
      </div>

      <div
        className={`absolute bottom-5 left-0 right-4 top-0 flex origin-left flex-col justify-between overflow-hidden rounded-l-lg rounded-r-2xl pl-5 transition-transform duration-700 ease-[cubic-bezier(0.3,1.25,0.5,1)] motion-reduce:!transform-none group-focus-visible:[transform:rotateY(-52deg)] [@media(hover:hover)]:group-hover:[transform:rotateY(-52deg)] ${panel}`}
      >
        <h2 className="px-6 pt-7 text-[1.75rem] font-bold leading-[1.08] tracking-tighter [text-wrap:balance] md:text-3xl lg:text-2xl xl:text-3xl">
          {node.title}
        </h2>
        <Art />
        <p className="px-6 pb-5 font-semibold">{node.author.name}</p>
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 w-5 ${spine}`}
        />
      </div>
    </div>
  );
};

export default Book;
