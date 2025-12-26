// Landing.jsx
import React from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

import Header from "../components/Header";
import HighlightCards from "../components/homeSection/HighlightCards";
import PremiumExperience from "../components/homeSection/PremiumExperience";
import Review from "../components/homeSection/Review";
import Footer from "../components/homeSection/Footer";

// Import background and hero illustration
import heroBg from "../assets/images/hero-bg.jpg";
import heroIllustration from "../assets/images/hero-illustration.png";

function Home() {
    const courses = [
        { id: 1, title: "UI/UX Design for Beginners", subtitle: "Duration: 22hr 30min | 34 Courses | 250 Sales", price: "$98", img: "/images/course-1.jpg" },
        { id: 2, title: "Frontend Web Dev Bootcamp", subtitle: "Duration: 30hr | 40 Courses | 450 Sales", price: "$120", img: "/images/course-2.jpg" },
        { id: 3, title: "Career Readiness & Interviews", subtitle: "Duration: 18hr | 12 Courses | 180 Sales", price: "$75", img: "/images/course-3.jpg" },
    ];

    return (
        <div className="min-h-screen bg-white text-gray-800">

            {/* HERO SECTION */}
            <section
                className="relative min-h-screen flex flex-col-reverse md:flex-row items-center gap-8 px-6 md:px-16 py-12 bg-center bg-cover"
                style={{ backgroundImage: `url(${heroBg})` }}
            >
                {/* Header */}
                <Header />

                {/* Illustration (mobile first) */}
                <motion.div
                    className="relative z-10 w-full flex justify-center mb-6 md:mb-0 md:w-1/2 md:order-2"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <img
                        src={heroIllustration}
                        alt="Students learning illustration"
                        className="w-[350px] sm:w-[500px] md:w-[600px] lg:w-[700px]"
                    />
                </motion.div>

                {/* Hero Text */}
                <div className="relative z-10 w-full max-w-xl p-6 md:p-8 md:order-1">
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl sm:text-5xl md:text-5xl font-extrabold leading-snug text-gray-900 text-center md:text-left"
                    >
                        The <span className="text-orange-500">Smart</span> Choice For <span className="text-purple-700">Future</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                        className="mt-4 text-gray-700 text-base sm:text-lg md:text-base text-center md:text-left"
                    >
                        NextStep helps students discover careers, receive personalized recommendations, and bridge skill gaps through curated courses, assessments, and live opportunities.
                    </motion.p>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="mt-6 flex items-center gap-2 bg-white border rounded-full px-3 py-2 shadow-sm w-full max-w-md mx-auto md:mx-0"
                    >
                        <Search size={20} className="text-gray-400 flex-shrink-0" />
                        <input
                            aria-label="Search"
                            className="flex-1 outline-none text-base px-2 py-1 rounded-full"
                            placeholder="Search for a location or course..."
                        />
                        <button className="bg-purple-700 text-white px-4 py-2 rounded-full hover:bg-purple-800 transition text-base">
                            Continue
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* HIGHLIGHT CARDS */}
            <section id="features" className="px-6 md:px-16 relative z-10 -mt-12">
                <HighlightCards />
            </section>

            <div className="relative z-10 -mt-30">
                <PremiumExperience />
            </div>

            <div className="relative z-10 -mt-40">
                <Review />
            </div>

            <div className="relative z-10 -mt-20">
                <Footer />
            </div>

        </div>
    );
}

export default Home;
