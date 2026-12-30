import { fetchPosts } from "@/helper/fetchBlog";
import React from "react";
import HomeClient from "./HomeClient";

const Home = async () => {
  const blogs = await fetchPosts("portfolio blog", 6);
  return <HomeClient blogs={blogs} />;
};

export default Home;
