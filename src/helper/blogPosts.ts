import { Article, ARTICLES } from "@/content/blog";
import { BlogType } from "@/types/blog";
import { AUTHOR, fetchPosts, readingTime } from "./fetchBlog";

// Still on Hashnode, but left off the blog: a test post, and a project that
// already has its own page.
const HIDDEN = ["this-is-my-test-blog", "jyotish-bigyan"];

const toPost = (article: Article): BlogType => ({
  node: {
    title: article.title,
    slug: article.slug,
    brief: article.brief,
    // Only the article's own page needs the text.
    content: { html: "" },
    publishedAt: article.publishedAt,
    coverImage: { url: article.cover },
    author: { name: "Manoram Baudel", ...AUTHOR },
    readTimeInMinutes: readingTime(article.body),
    tags: article.tags.map((name) => ({ name })),
  },
});

// The site's own articles first, then the posts from Hashnode.
export const fetchBlogPosts = async (): Promise<Array<BlogType>> => {
  const posts = await fetchPosts("portfolio blog", 6);
  return [
    ...ARTICLES.map(toPost),
    ...(posts ?? []).filter(({ node }) => !HIDDEN.includes(node.slug)),
  ];
};

// The first paragraphs of each article, for the page inside its cover.
export const fetchOpenings = (): Record<string, Array<string>> =>
  Object.fromEntries(
    ARTICLES.map(({ slug, body }) => [slug, body.split("\n\n").slice(0, 3)])
  );

export const findArticle = (slug: string) => {
  const article = ARTICLES.find((val) => val.slug === slug);
  return article && { post: toPost(article), body: article.body };
};
