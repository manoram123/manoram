import { BlogType } from "@/types/blog";

// Hashnode's GraphQL API is no longer free, so posts come from the blog's
// public RSS feed instead. It carries every post in full.
const FEED_URL = "https://manoram.hashnode.dev/rss.xml";

// The feed only gives the author's name.
export const AUTHOR = {
  username: "SPYDEi",
  profilePicture:
    "https://cdn.hashnode.com/res/hashnode/image/upload/v1699325457638/bfd6db80-aa1d-46b2-94fe-4e873236c32d.jpeg",
};

const WORDS_PER_MINUTE = 200;

export const readingTime = (text: string) =>
  Math.max(
    1,
    Math.ceil(text.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE)
  );

const CDATA = /<!\[CDATA\[([\s\S]*?)\]\]>/g;

// Skips over CDATA blocks, so markup inside a post can't end an item early.
const ITEM = /<item>((?:<!\[CDATA\[[\s\S]*?\]\]>|[\s\S])*?)<\/item>/g;

const readTags = (item: string, tag: string) =>
  Array.from(
    item.matchAll(
      new RegExp(
        `<${tag}(?:\\s[^>]*)?>((?:<!\\[CDATA\\[[\\s\\S]*?\\]\\]>|[^<])*)</${tag}>`,
        "g"
      )
    ),
    ([, value]) => value.replace(CDATA, "$1").trim()
  );

const parsePost = (item: string): BlogType => {
  const read = (tag: string) => readTags(item, tag)[0] ?? "";
  const html = read("content:encoded");

  return {
    node: {
      title: read("title"),
      slug: read("link").split("/").pop() ?? "",
      brief: read("description"),
      content: { html },
      publishedAt: new Date(read("pubDate")).toISOString(),
      coverImage: { url: item.match(/<enclosure url="([^"]+)"/)?.[1] },
      author: { name: read("dc:creator"), ...AUTHOR },
      readTimeInMinutes: readingTime(html.replace(/<[^>]+>/g, " ")),
      tags: readTags(item, "category").map((name) => ({ name })),
    },
  };
};

const fetchFeed = async (): Promise<Array<BlogType> | undefined> => {
  try {
    const response = await fetch(FEED_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Hashnode feed responded with ${response.status}`);
    }
    const xml = await response.text();
    return Array.from(xml.matchAll(ITEM), ([, item]) => parsePost(item));
  } catch (error) {
    console.log(error);
  }
};

// Newest posts that carry the given Hashnode tag.
export const fetchPosts = async (tag: string, limit: number) => {
  const posts = await fetchFeed();
  return posts
    ?.filter(({ node }) => node.tags.some(({ name }) => name === tag))
    .slice(0, limit);
};

export const fetchPost = async (slug: string) => {
  const posts = await fetchFeed();
  return posts?.find(({ node }) => node.slug === slug);
};
