import { fetchPost } from "@/helper/fetchBlog";
import { findArticle } from "@/helper/blogPosts";
import { Metadata } from "next";
import React from "react";
import ArticleBody from "./ArticleBody";
import ArticleClient from "./ArticleClient";
import BlogDetailsClient from "./BlogDetailsClient";

type BlogDetailsProps = { params: { slug: string } };

export const generateMetadata = ({ params }: BlogDetailsProps): Metadata => {
  const article = findArticle(params.slug);
  if (!article) return {};
  const { title, brief } = article.post.node;
  return { title: `${title} | Manoram Baudel`, description: brief };
};

const BlogDetails = async ({ params }: BlogDetailsProps) => {
  const { slug } = params;
  const article = findArticle(slug);

  return (
    <div className="">
      <div className="px-5 md:px-0 md:w-3/5 mx-auto">
        {article ? (
          <ArticleClient blog={article.post}>
            <ArticleBody body={article.body} />
          </ArticleClient>
        ) : (
          <BlogDetailsClient blog={await fetchPost(slug)} />
        )}
      </div>
    </div>
  );
};

export default BlogDetails;
