import { Metadata } from "next";
import AikonShowcase from "./AikonShowcase";

export const metadata: Metadata = {
  title: "Aikon Platform | Manoram Baudel",
  description:
    "How I help build Aikon, an AI-powered B2B platform for wholesale electronics on web, iOS and Android.",
};

const AikonProject = () => <AikonShowcase />;

export default AikonProject;
