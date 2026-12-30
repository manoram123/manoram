export type ProjectType = {
  name: string;
  date: string;
  link?: string;
  slug: string;
  node?: {
    title?: string;
    slug?: string;
    brief?: string;
    content?: { html: string };
    publishedAt?: string;
    coverImage?: {
      url?: string;
    };
    author?: {
      username?: string;
      profilePicture?: string;
    };
    readTimeInMinutes?: number;
    tags?: Array<{
      name?: string;
    }>;
  };
};
