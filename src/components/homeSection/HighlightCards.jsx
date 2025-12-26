import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Gauge,
  BookOpen,
  Briefcase,
} from "lucide-react";

const highlightItems = [
  {
    id: 1,
    icon: GraduationCap,
    title: "Personalized Career Recommendations",
    description:
      "AI/ML-driven suggestions based on student’s aptitude, interests, and academic background.",
  },
  {
    id: 2,
    icon: Gauge,
    title: "Skill Gap Analysis",
    description:
      "Identifies missing skills for a chosen career path and shows what you need to reach your goal.",
  },
  {
    id: 3,
    icon: BookOpen,
    title: "Course Suggestions",
    description:
      "Curated courses from Coursera, Udemy, NPTEL, etc., to bridge skill gaps and boost learning.",
  },
  {
    id: 4,
    icon: Briefcase,
    title: "Job & Internship Opportunities",
    description:
      "Discover real-time job and internship listings with LinkedIn and Indeed API integration.",
  },
];

function HighlightCards() {
  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl p-6 shadow-lg">
        {highlightItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-4 flex flex-col items-start gap-3 
                         bg-[#4D2C5E] 
                         text-white rounded-xl shadow-md hover:shadow-xl flex-1"
            >
              <div className="p-3 bg-white/20 rounded-full">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-base">{item.title}</h3>
                <p className="mt-1 text-xs text-purple-100 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default HighlightCards;
