import React from "react";
import { BlogType } from "@/types/blog";

const Meta = ({ node, className }: BlogType & { className?: string }) => (
  <p className={`flex flex-wrap gap-x-4 ${className ?? ""}`}>
    <time dateTime={node.publishedAt}>
      {new Date(node.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "Asia/Kathmandu",
      })}
    </time>
    <span>{node.readTimeInMinutes} min read</span>
  </p>
);

export default Meta;
