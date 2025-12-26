import React from "react";
import { motion } from "framer-motion";

//import bg and illustration
import premiumBg from "../../assets/images/premium-bg.jpg";
import premiumIllustration from "../../assets/images/premium-learning.png";

function PremiumExperience() {
    return (
        <section
            className="relative flex flex-col md:flex-row items-center gap-10 px-6 md:px-16 py-12 min-h-screen bg-no-repeat bg-center bg-contain"
            style={{ backgroundImage: `url(${premiumBg})` }}
        >
            {/* Image with animation */}
            <motion.div
                className="md:w-1/2"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
            >
                <img
                    src={premiumIllustration}
                    alt="AI Career Guidance"
                    className="w-full max-w-md mx-auto relative z-10 -translate-x-4 translate-y-4"
                />
            </motion.div>

            {/* Content with animation */}
            <motion.div
                className="md:w-3/5 relative z-10 bg-FDF8EE p-10 rounded-xl backdrop-blur-sm"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: true }}
            >
                <h3 className="text-4xl font-bold mb-4">
                    Personalized <span className="text-orange-500">Career Guidance</span>
                </h3>
                <ul className="space-y-4 text-gray-700 text-lg">
                    <li>• <strong>Smart Recommendations:</strong> AI suggests career paths just for you.</li>
                    <li>• <strong>Skill Insights:</strong> See your strengths and gaps instantly.</li>
                    <li>• <strong>Learn & Grow:</strong> Courses to build the skills you need.</li>
                    <li>• <strong>Jobs & Internships:</strong> Opportunities aligned with your goals.</li>
                    <li>• <strong>Dashboard:</strong> Track your progress, skills, and recommendations.</li>
                </ul>
            </motion.div>
        </section>
    );
}

export default PremiumExperience;
