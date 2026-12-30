import React from "react";
import BlogClient from "./BlogClient";
import { fetchBlogPosts, fetchOpenings } from "@/helper/blogPosts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Manoram Baudel",
  description: "Notes on animation, working with AI and building for the web.",
};

const page = async () => {
  const blogs = await fetchBlogPosts();
  return (
    <div>
      <div className="px-5 md:px-0 md:w-3/5 mx-auto">
        <BlogClient blogs={blogs} openings={fetchOpenings()} />
      </div>
    </div>
  );
};

export default page;
