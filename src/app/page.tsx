import { PROJECTS } from "@/common/projects";
import { fetchBlogPosts } from "@/helper/blogPosts";
import { fetchPosts } from "@/helper/fetchBlog";
import React from "react";
import HomeClient from "./HomeClient";

// Shown under Aikon, in this order.
const SELECTED = ["stockinerary", "estore-e-commerce-web-appplication"];

const Home = async () => {
  const [blogs, posts] = await Promise.all([
    fetchBlogPosts(),
    fetchPosts("projects", 10),
  ]);

  // The summary and cover come from the Hashnode post with the same slug.
  const projects = SELECTED.flatMap((slug) => {
    const project = PROJECTS.find((val) => val.slug === slug);
    const post = posts?.find((val) => val.node.slug === slug);
    return project ? [{ ...project, node: post?.node }] : [];
  });

  return <HomeClient blogs={blogs} projects={projects} />;
};

export default Home;
