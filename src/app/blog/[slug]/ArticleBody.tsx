import React from "react";
import Link from "next/link";
import Markdown, { Components } from "react-markdown";
import Demo from "../_components/Demo";

// Comfortable to read, while the demos use the full width.
const TEXT = "max-w-[42rem]";

const components: Components = {
  h2: ({ children }) => (
    <h2
      className={`${TEXT} mb-4 mt-14 text-2xl font-bold tracking-tighter md:text-3xl`}
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className={`${TEXT} mb-3 mt-10 text-xl font-bold tracking-tight`}>
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className={`${TEXT} mb-5 text-base leading-[1.75] md:text-[17px]`}>
      {children}
    </p>
  ),
  a: ({ href, children }) => (
    <Link
      href={href ?? ""}
      className="text-[#2457d6] underline underline-offset-4 dark:text-[#8fb0e8]"
    >
      {children}
    </Link>
  ),
  ul: ({ children }) => (
    <ul
      className={`${TEXT} mb-5 list-disc space-y-2 pl-5 text-base leading-[1.75] marker:text-[#2457d6] dark:marker:text-[#8fb0e8] md:text-[17px]`}
    >
      {children}
    </ul>
  ),
  blockquote: ({ children }) => (
    <blockquote
      className={`${TEXT} my-6 rounded-2xl bg-[#dce7f6] px-6 py-5 font-medium text-[#12294a] [&>p]:mb-0`}
    >
      {children}
    </blockquote>
  ),
  // A code block marked "demo" names a live example to show in its place.
  pre: ({ node, children }) => {
    const code = node?.children[0];
    if (code?.type === "element") {
      const text = code.children[0];
      const isDemo = String(code.properties.className).includes(
        "language-demo"
      );
      if (isDemo && text?.type === "text") {
        return <Demo name={text.value.trim()} />;
      }
    }
    return (
      <pre className="my-6 overflow-x-auto rounded-2xl bg-[#12294a] p-5 text-white">
        {children}
      </pre>
    );
  },
};

const ArticleBody = ({ body }: { body: string }) => (
  <Markdown components={components}>{body}</Markdown>
);

export default ArticleBody;
