import { ProjectType } from "@/types/project";

// Covers and summaries come from the Hashnode post with the same slug. Aikon has
// its own page (src/app/projects/aikon), so its `node` is written here.
export const PROJECTS: Array<ProjectType> = [
  {
    name: "Aikon Platform",
    slug: "aikon",
    link: "https://aikon.app",
    date: "2024 - Present",
    node: {
      brief:
        "An AI-powered B2B platform for wholesale electronics, on web, iOS and Android.",
      coverImage: { url: "/images/aikon-cover.svg" },
      tags: [
        { name: "AI" },
        { name: "Web App" },
        { name: "Mobile Apps" },
        { name: "APIs" },
        { name: "Dashboards" },
      ],
    },
  },
  {
    name: "EStore: E-Commerce Web Appplication",
    slug: "estore-e-commerce-web-appplication",
    link: "https://estore-nepal.vercel.app",
    date: "2024",
  },
  {
    name: "Stockinerary Mobile App",
    slug: "stockinerary",
    link: "https://stockinerary.com",
    date: "2023",
  },
  {
    name: "Jyotish Bigyan",
    slug: "jyotish-bigyan",
    link: "https://jyotishbigyan.com",
    date: "2023",
  },
  {
    name: "Admix: React-Vite Admin Template",
    slug: "admix-react-vite-admin-template",
    link: "https://admix-vite.vercel.app/",
    date: "2023",
  },
  {
    name: "ChatMix: React Chat App Template",
    slug: "chatmix-react-chat-app-template",
    link: "https://chatmix.vercel.app",
    date: "2022",
  },
  {
    name: "Nepal Sports",
    slug: "nepal-sports",
    link: "https://www.nepalsportz.com",
    date: "2021",
  },
];
