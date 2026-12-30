import { PROJECTS } from "@/common/projects";
import { fetchPost } from "@/helper/fetchBlog";
import React from "react";
import ProjectDetailsClient from "./ProjectDetailsClient";

const ProjectDetails = async ({ params }: { params: { slug: string } }) => {
  const { slug } = params;

  const blog = await fetchPost(slug);
  const project = PROJECTS.find((project) => project.slug === slug);

  return (
    <div className="">
      <div className="px-5 md:px-0 md:w-3/5 mx-auto">
        <ProjectDetailsClient blog={blog} project={project} />
      </div>
    </div>
  );
};

export default ProjectDetails;
