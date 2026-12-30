import { fetchPost } from "@/helper/fetchBlog";
import React from "react";
import BlogDetailsClient from "./BlogDetailsClient";

const BlogDetails = async ({ params }: { params: { slug: string } }) => {
  const { slug } = params;

  const blog = await fetchPost(slug);

  return (
    <div className="">
      <div className="px-5 md:px-0 md:w-3/5 mx-auto">
        <BlogDetailsClient blog={blog} />
      </div>
    </div>
  );
};

export default BlogDetails;
