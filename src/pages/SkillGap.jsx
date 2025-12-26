import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  BarChart3,
  ArrowUpRight,
  GraduationCap,
  Zap,
} from "lucide-react";

function SkillGap() {
  const skills = [
    { name: "Python", progress: 85, color: "#f9a8d4" },
    { name: "SQL", progress: 60, color: "#c084fc" },
    { name: "Machine Learning", progress: 45, color: "#facc15" },
    { name: "Data Visualization", progress: 70, color: "#93c5fd" },
    { name: "Communication", progress: 95, color: "#86efac" },
  ];

  return (
    <section
  className="min-h-screen text-white px-6 md:px-16 py-16 flex flex-col items-center"
  style={{
    background: "radial-gradient(circle at 10% 20%, #3F005E, #220038 60%)",
  }}
>

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        <div className="flex justify-center items-center gap-3 mb-3">
          <BrainCircuit className="w-10 h-10 text-pink-400" />
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Skill<span className="text-pink-400">Gap</span> Dashboard
          </h2>
        </div>
        <p className="text-purple-100 max-w-2xl mx-auto text-lg">
          Your personalized AI analysis — track your readiness and focus on
          skills that bring you closer to your dream career.
        </p>
      </motion.div>

      {/* SKILL RINGS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-8 shadow-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all"
          >
            {/* Circular Progress */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="10"
                  fill="none"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke={skill.color}
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ strokeDasharray: "0, 440" }}
                  whileInView={{
                    strokeDasharray: `${(440 * skill.progress) / 100}, 440`,
                  }}
                  transition={{ duration: 1 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <h4 className="text-3xl font-extrabold">
                  {skill.progress}%
                </h4>
                <p className="text-sm text-purple-100">Ready</p>
              </div>
            </div>

            {/* Skill Name */}
            <h3 className="text-xl font-semibold text-center mb-3">
              {skill.name}
            </h3>

            {/* Insights */}
            <p className="text-sm text-center text-purple-200">
              {skill.progress >= 80
                ? "You're doing great — keep it up!"
                : skill.progress >= 60
                ? "Almost there — a little more practice!"
                : "Needs focus — take recommended courses below."}
            </p>
          </motion.div>
        ))}
      </div>

      {/* INSIGHT CARD */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-20 bg-white/10 border border-white/20 backdrop-blur-xl rounded-2xl p-10 max-w-4xl text-center shadow-lg"
      >
        <BarChart3 className="w-10 h-10 mx-auto text-pink-400 mb-4" />
        <h3 className="text-2xl font-bold mb-2">
          AI Summary: <span className="text-pink-400">Data Analyst Path</span>
        </h3>
        <p className="text-purple-100 mb-6 text-lg">
          You’re <span className="font-bold text-pink-300">72% ready</span> for
          the Data Analyst role. Focus on{" "}
          <span className="font-semibold">SQL</span> and{" "}
          <span className="font-semibold">Machine Learning</span> to reach 100%.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="px-6 py-3 bg-gradient-to-r from-pink-400 to-yellow-300 text-gray-900 font-semibold rounded-full flex items-center gap-2 mx-auto"
        >
          Improve Skills <ArrowUpRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* RECOMMENDED COURSES */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="mt-20 w-full max-w-6xl"
      >
        <h4 className="text-2xl font-semibold mb-6 flex items-center gap-3">
          <GraduationCap className="w-7 h-7 text-pink-400" />
          Suggested Learning Paths
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              name: "Advanced SQL Techniques",
              platform: "Coursera",
              color: "from-pink-400 to-pink-600",
            },
            {
              name: "Machine Learning A–Z",
              platform: "Udemy",
              color: "from-yellow-400 to-orange-400",
            },
            {
              name: "Power BI Visualization",
              platform: "NPTEL",
              color: "from-purple-400 to-indigo-500",
            },
          ].map((course, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-6 rounded-xl bg-white/10 border border-white/20 backdrop-blur-lg shadow-md hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] transition"
            >
              <Zap className="w-6 h-6 text-pink-400 mb-3" />
              <h5 className="text-lg font-semibold text-pink-300 mb-1">
                {course.name}
              </h5>
              <p className="text-sm text-purple-200 mb-4">
                Platform: {course.platform}
              </p>
              <button
                className={`px-4 py-2 bg-gradient-to-r ${course.color} text-gray-900 font-semibold rounded-full hover:opacity-90 transition`}
              >
                Explore
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default SkillGap;
