// CareerDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const careerDetails = {
  "software-engineering": {
    title: "Software Engineering",
    description: "Software engineers design, develop, and maintain software applications and systems.",
    skills: ["Programming (JavaScript, Python, Java)", "Data Structures & Algorithms", "Problem Solving", "Databases", "Version Control (Git)"],
    jobs: ["Frontend Developer", "Backend Developer", "Fullstack Engineer", "DevOps Engineer", "Mobile App Developer"],
  },
  "design": {
    title: "UI/UX Design",
    description: "Designers craft user-friendly interfaces and engaging digital experiences.",
    skills: ["Wireframing & Prototyping", "Figma/Adobe XD", "User Research", "Interaction Design", "Visual Design"],
    jobs: ["UI Designer", "UX Researcher", "Product Designer", "Interaction Designer"],
  },
  "marketing": {
    title: "Business & Marketing",
    description: "Marketers grow brands, reach audiences, and drive business results.",
    skills: ["Digital Marketing", "SEO & SEM", "Social Media Strategy", "Analytics", "Content Creation"],
    jobs: ["Marketing Manager", "Brand Strategist", "SEO Specialist", "Content Marketer"],
  },
};

function CareerDetail() {
  const { id } = useParams();
  const career = careerDetails[id];

  if (!career) {
    return <p className="text-center py-20 text-gray-600">Career path not found.</p>;
  }

  return (
    <section className="min-h-screen px-6 md:px-16 py-20 bg-gradient-to-br from-purple-50 to-white">
      {/* Back Button */}
      <Link
        to="/careers"
        className="flex items-center gap-2 text-purple-600 font-medium hover:underline mb-6"
      >
        <ArrowLeft size={18} /> Back to Career Paths
      </Link>

      {/* Title */}
      <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{career.title}</h2>
      <p className="text-lg text-gray-600 mb-10">{career.description}</p>

      {/* Skills */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Required Skills</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {career.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>

      {/* Jobs */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Job Roles</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {career.jobs.map((job, index) => (
            <li key={index}>{job}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CareerDetail;
