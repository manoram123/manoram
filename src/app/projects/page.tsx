import React from "react";
import ProjectsClient from "./ProjectsClient";
import { PROJECTS } from "@/common/projects";
import { ProjectType } from "@/types/project";
import { fetchPosts } from "@/helper/fetchBlog";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Manoram Baudel",
  description: "Skills and Technologies I use as a software developer.",
};

const Projects = async () => {
  const projects = await fetchPosts("projects", 10);

  const updatedProjects: Array<ProjectType> = PROJECTS.map((val) => {
    const projectBlog = projects?.find(
      (project) => project.node.slug === val.slug
    );
    return { ...val, node: { ...val.node, ...projectBlog?.node } };
  });

  return (
    <div className="">
      <div className="px-5 md:px-0 md:w-3/5 mx-auto">
        <ProjectsClient projects={updatedProjects} />
      </div>
    </div>
  );
};

export default Projects;
