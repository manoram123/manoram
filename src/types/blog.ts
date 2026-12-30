export type BlogType = {
  node: {
    title: string;
    slug: string;
    brief: string;
    content: { html: string };
    publishedAt: string;
    coverImage: {
      url?: string;
    };
    author: {
      name: string;
      username: string;
      profilePicture: string;
    };
    readTimeInMinutes: number;
    tags: Array<{
      name: string;
    }>;
  };
};
