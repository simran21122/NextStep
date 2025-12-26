import React, { useState } from "react";
import {
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
} from "lucide-react";

function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-[#FDF8EE] text-gray-800 pt-14 pb-8 px-6 md:px-16">
      {/* ===== DESKTOP / TABLET VIEW ===== */}
      <div className="hidden sm:grid max-w-6xl mx-auto sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div className="text-center md:text-left">
          <h4 className="text-3xl font-bold mb-3 text-purple-700">NextStep</h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            Helping students explore career paths, upskill, and land opportunities.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-4 mt-5">
            <a href="#" className="hover:text-purple-700 transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-purple-700 transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-purple-700 transition">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-purple-700 transition">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Company */}
        <div className="text-center md:text-left">
          <h5 className="font-semibold mb-3 text-lg text-purple-700">Company</h5>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="hover:text-purple-700 cursor-pointer transition">About Us</li>
            <li className="hover:text-purple-700 cursor-pointer transition">How it works</li>
            <li className="hover:text-purple-700 cursor-pointer transition">Popular Courses</li>
            <li className="hover:text-purple-700 cursor-pointer transition">Services</li>
          </ul>
        </div>

        {/* Support */}
        <div className="text-center md:text-left">
          <h5 className="font-semibold mb-3 text-lg text-purple-700">Support</h5>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="hover:text-purple-700 cursor-pointer transition">FAQ</li>
            <li className="hover:text-purple-700 cursor-pointer transition">Help Center</li>
            <li className="hover:text-purple-700 cursor-pointer transition">Careers</li>
            <li className="hover:text-purple-700 cursor-pointer transition">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="text-center md:text-left">
          <h5 className="font-semibold mb-3 text-lg text-purple-700">Contact</h5>
          <p className="flex items-center justify-center md:justify-start gap-2 text-gray-700 mb-2 text-sm">
            <Phone className="w-4 h-4" /> +91 123 456 7890
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 text-gray-700 mb-2 text-sm">
            <Mail className="w-4 h-4" /> support@nextstep.com
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 text-gray-700 text-sm">
            <MapPin className="w-4 h-4" /> 123 Student Street, New Delhi, India
          </p>
        </div>
      </div>

      {/* ===== MOBILE VIEW (ACCORDION) ===== */}
      <div className="sm:hidden max-w-md mx-auto flex flex-col items-center text-center space-y-6">
        {/* Logo */}
        <div>
          <h4 className="text-3xl font-bold text-purple-700 mb-2">NextStep</h4>
          <p className="text-gray-700 text-sm max-w-xs">
            Explore career paths, upskill, and build your future with confidence.
          </p>
        </div>

        {/* Accordion Sections */}
        <div className="w-full text-left border-t border-gray-300">
          {/* Company */}
          <div>
            <button
              onClick={() => toggleSection("company")}
              className="w-full flex justify-between items-center py-3 font-medium text-purple-700"
            >
              Company
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  openSection === "company" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openSection === "company" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="pl-2 pb-2 space-y-1 text-sm text-gray-700">
                <li className="hover:text-purple-700 cursor-pointer">About Us</li>
                <li className="hover:text-purple-700 cursor-pointer">How it works</li>
                <li className="hover:text-purple-700 cursor-pointer">Courses</li>
                <li className="hover:text-purple-700 cursor-pointer">Services</li>
              </ul>
            </div>
          </div>

          {/* Support */}
          <div className="border-t border-gray-300">
            <button
              onClick={() => toggleSection("support")}
              className="w-full flex justify-between items-center py-3 font-medium text-purple-700"
            >
              Support
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  openSection === "support" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openSection === "support" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="pl-2 pb-2 space-y-1 text-sm text-gray-700">
                <li className="hover:text-purple-700 cursor-pointer">FAQ</li>
                <li className="hover:text-purple-700 cursor-pointer">Help Center</li>
                <li className="hover:text-purple-700 cursor-pointer">Careers</li>
                <li className="hover:text-purple-700 cursor-pointer">Privacy Policy</li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="border-t border-gray-300">
            <button
              onClick={() => toggleSection("contact")}
              className="w-full flex justify-between items-center py-3 font-medium text-purple-700"
            >
              Contact
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  openSection === "contact" ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openSection === "contact" ? "max-h-40" : "max-h-0"
              }`}
            >
              <ul className="pl-2 pb-2 space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +91 123 456 7890
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" /> support@nextstep.com
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> New Delhi, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 mt-5">
          <a href="#" className="hover:text-purple-700 transition">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-purple-700 transition">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-purple-700 transition">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-purple-700 transition">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <p className="text-center text-gray-500 mt-10 border-t border-gray-300 pt-4 text-sm">
        © 2025 <span className="text-purple-700 font-semibold">NextStep</span>. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
