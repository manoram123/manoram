import Appharu from "@/public/appharu.svg";
import Stockinerary from "@/public/stockinerary.svg";
import TechHimalaya from "@/public/tech-himalaya.svg";
import OAN from "@/public/oan.png";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { animationContainer, animationItemVariants } from "@/common/constants";

const works = [
  {
    name: "Appharu",
    image: Appharu,
    position: "Full-Stack Developer",
    duration: "2021 - 2023",
    link: "https://www.appharu.com/",
    description: "Built modern web applications with cutting-edge technologies, focusing on user experience and performance optimization."
  },
  {
    name: "Stockinerary",
    image: Stockinerary,
    position: "React Native Developer",
    duration: "2023 - 2024",
    link: "https://stockinerary.com/",
    description: "Developed cross-platform mobile applications using React Native, delivering seamless user experiences on multiple devices."
  },
  {
    name: "OAN Solutions LLC",
    image: OAN,
    position: "Full Stack Developer",
    duration: "2024 - 2025",
    link: "#",
    description: "Led full-stack development projects, architecting scalable solutions and implementing best practices in software development."
  },
  {
    name: "Tech Himalaya",
    image: TechHimalaya,
    position: "Senior Full Stack Engineer",
    duration: "2025 - Present",
    link: "https://techhimalaya.com/",
    description: "Driving technical innovation and mentoring junior developers on complex web applications."
  },
];

interface WorkCardProps {
  work: {
    name: string;
    image: any;
    position: string;
    duration: string;
    link: string;
    description?: string;
  };
}

const WorkCard: React.FC<WorkCardProps> = ({ work }) => {
  return (
    <motion.div
      variants={animationItemVariants}
      className="group relative overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-md hover:shadow-lg transition-all duration-300"
      whileHover={{ y: -5, scale: 1.02 }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Content wrapper */}
      <div className="relative p-6 z-10">
        {/* Company/Project Logo */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-shrink-0 relative">
            <Image
              src={work.image}
              alt={work.name}
              width={64}
              height={64}
              className="rounded-lg shadow-sm object-contain group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              {work.name}
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
              <span className="text-blue-500 font-medium">{work.position}</span>
            </p>
          </div>
        </div>

        {/* Duration badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-xs font-medium mb-3">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 00-1 1v4a1 1 0 002 0V7a1 1 0 00-1-1z" />
          </svg>
          {work.duration}
        </div>

        {/* Description */}
        {work.description && (
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 line-clamp-2">
            {work.description}
          </p>
        )}

        {/* Action button */}
        <div className="flex items-center gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
          <a
            href={work.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.828.593l5 4a1 1 0 01-.293 1.716l-7 10a1 1 0 01-1.716-.293l-7-10A1 1 0 012 10V3a1 1 0 011.073-.954 1 1 0 00.372-1.414l-1-1a1 1 0 01.414-1.716h.11a1 1 0 01.828 1z" />
            </svg>
            View Project
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default WorkCard;