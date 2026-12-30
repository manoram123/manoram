import React from "react";
import BlogClient from "./BlogClient";
import { fetchPosts } from "@/helper/fetchBlog";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs | Manoram Baudel",
  description: "Recent blog posts.",
};

const page = async () => {
  const blogs = await fetchPosts("portfolio blog", 6);
  return (
    <div>
      <div className="px-5 md:px-0 md:w-3/5 mx-auto">
        <BlogClient blogs={blogs} />
      </div>
    </div>
  );
};

export default page;
