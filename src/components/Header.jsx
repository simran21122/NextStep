import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Compass, BarChart2, BookOpen, User } from "lucide-react";
import { motion } from "framer-motion";

import logo from "../assets/images/NextStep.png"; // Your logo import

function Header() {
  const location = useLocation();

  const menuItems = [
    { name: "Home", to: "/home", icon: Home },
    { name: "Career Paths", to: "/careers", icon: Compass },
    { name: "Skill Gap", to: "/skill-gap", icon: BarChart2 },
    { name: "Courses & Jobs", to: "/courses-jobs", icon: BookOpen },
  ];

  return (
    <>
      {/* ====== TOPBAR ====== */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 md:px-12 bg-white shadow-md z-50">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="NextStep Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-extrabold text-black">NextStep</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-black">
          {menuItems.map(({ name, to, icon: Icon }) => (
            <Link
              key={name}
              to={to}
              className={`flex items-center gap-1 transition ${
                location.pathname === to
                  ? "text-[#3f005e] font-semibold"
                  : "hover:text-[#3f005e]"
              }`}
            >
              <Icon size={20} /> {name}
            </Link>
          ))}
        </nav>

        {/* Profile */}
        <Link
          to="/profile"
          className="w-10 h-10 bg-[#3f005e] rounded-full flex items-center justify-center text-white shadow-md hover:shadow-lg transition"
        >
          <User size={18} />
        </Link>
      </header>

      {/* ====== MOBILE BOTTOM NAV ====== */}
      <nav className="md:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[90%] bg-white/80 backdrop-blur-lg shadow-lg border border-purple-100 rounded-3xl flex justify-around items-center py-3 z-50">
        {menuItems.map(({ name, to, icon: Icon }) => {
          const isActive = location.pathname === to;

          return (
            <Link
              key={name}
              to={to}
              className="relative flex flex-col items-center justify-center"
            >
              {/* Water-Drop Circle */}
              <motion.div
                animate={{
                  y: isActive ? -8 : 0,
                  scale: isActive ? 1.15 : 1,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
                  isActive ? "bg-[#3f005e]" : "bg-white"
                }`}
              >
                <Icon
                  size={22}
                  className={`transition-colors duration-300 ${
                    isActive ? "text-white" : "text-gray-700"
                  }`}
                />
              </motion.div>

              {/* Label Below Circle */}
              <span
                className={`mt-1 text-[11px] transition-all duration-300 ${
                  isActive ? "text-[#3f005e] font-semibold" : "text-gray-600"
                }`}
              >
                {name.split(" ")[0]}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default Header;
