import learning2dAnimation from "./what-2d-animation-is-teaching-me-about-software.md";
import aiWritesTheCode from "./ai-writes-the-code-whats-my-job-now.md";

export type Article = {
  slug: string;
  title: string;
  brief: string;
  publishedAt: string;
  cover: string;
  tags: Array<string>;
  body: string;
};

// Shown on the blog in this order, before the posts from Hashnode.
export const ARTICLES: Array<Article> = [
  {
    slug: "what-2d-animation-is-teaching-me-about-software",
    title: "What 2D animation is teaching me about software",
    brief:
      "Three principles that bring characters to life, and what each one can do for the interfaces we build.",
    publishedAt: "2026-12-30T12:00:00.000Z",
    cover: "/images/blog/learning-2d-animation.svg",
    tags: ["2D animation", "Interface design", "Software development"],
    body: learning2dAnimation,
  },
  {
    slug: "ai-writes-the-code-whats-my-job-now",
    title: "AI writes the code. What's my job now?",
    brief:
      "As code becomes cheap to produce, a developer's value moves to what happens before it and after it.",
    publishedAt: "2026-12-30T12:00:00.000Z",
    cover: "/images/blog/ai-writes-the-code.svg",
    tags: ["AI", "Career", "Software development"],
    body: aiWritesTheCode,
  },
];
