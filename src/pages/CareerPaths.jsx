// CareerPaths.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Palette, Cpu, BarChart3, GraduationCap, Stethoscope } from "lucide-react";

const careerPaths = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    description: "Build apps, websites, and scalable systems with coding & problem-solving skills.",
    icon: <Cpu className="w-10 h-10 text-purple-600" />,
    color: "from-purple-100 to-purple-50",
  },
  {
    id: "design",
    title: "Design (UI/UX)",
    description: "Shape user experiences with creative design, usability, and visual storytelling.",
    icon: <Palette className="w-10 h-10 text-pink-500" />,
    color: "from-pink-100 to-pink-50",
  },
  {
    id: "marketing",
    title: "Business & Marketing",
    description: "Lead growth strategies, brand building, and digital marketing campaigns.",
    icon: <BarChart3 className="w-10 h-10 text-blue-600" />,
    color: "from-blue-100 to-blue-50",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description: "Make an impact through medical practice, research, and healthcare innovations.",
    icon: <Stethoscope className="w-10 h-10 text-green-600" />,
    color: "from-green-100 to-green-50",
  },
  {
    id: "education",
    title: "Education & Research",
    description: "Empower the next generation with teaching, academic research, and learning tools.",
    icon: <GraduationCap className="w-10 h-10 text-orange-600" />,
    color: "from-orange-100 to-orange-50",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    description: "Create and scale startups, innovate products, and lead your own business journey.",
    icon: <Briefcase className="w-10 h-10 text-indigo-600" />,
    color: "from-indigo-100 to-indigo-50",
  },
];

function CareerPaths() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-white to-purple-50 px-6 md:px-16 py-20">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          Explore Career Paths
        </h2>
        <p className="text-lg text-gray-600">
          Discover careers that align with your skills, interests, and goals.  
          Get insights, required skills, and resources to start your journey 🚀
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {careerPaths.map((path) => (
          <div
            key={path.id}
            className={`group bg-gradient-to-br ${path.color} rounded-2xl p-6 shadow-md hover:shadow-2xl transition transform hover:-translate-y-2`}
          >
            {/* Icon */}
            <div className="mb-4">{path.icon}</div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-purple-700 transition">
              {path.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mt-2 text-sm">
              {path.description}
            </p>

            {/* Learn More */}
            <Link
              to={`/careers/${path.id}`}
              className="mt-4 inline-block text-purple-600 font-semibold text-sm hover:underline"
            >
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CareerPaths;
