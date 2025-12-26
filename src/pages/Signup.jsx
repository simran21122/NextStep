// Signup.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";

// import bg
import signupbg from "../assets/images/bg-signup.png";

function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    navigate("/home"); // Navigate to home after signup
  };

  return (
    <section
      className="min-h-screen w-screen flex items-center justify-center px-4 sm:px-6 md:px-16 relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${signupbg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-purple-800/30 to-black/40"></div>

      {/* Signup Card */}
      <div className="relative z-10 bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl w-full max-w-md sm:max-w-lg p-6 sm:p-10">
        {/* Skip button */}
        <Link
          to="/home"
          className="absolute top-4 right-4 text-sm sm:text-base text-gray-500 hover:text-purple-600 transition"
        >
          Skip
        </Link>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-2">
          Create Account
        </h2>
        <p className="text-center text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
          Join <span className="text-purple-600 font-semibold">NextStep</span> to explore careers and opportunities
        </p>

        {/* Form */}
        <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
          <div className="flex items-center border rounded-lg px-3 sm:px-4 py-2 sm:py-3 bg-white shadow-sm focus-within:ring-2 focus-within:ring-purple-400 transition">
            <User className="text-gray-400 mr-2 sm:mr-3" size={18} />
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full focus:outline-none text-gray-700 text-sm sm:text-base"
            />
          </div>

          <div className="flex items-center border rounded-lg px-3 sm:px-4 py-2 sm:py-3 bg-white shadow-sm focus-within:ring-2 focus-within:ring-purple-400 transition">
            <Mail className="text-gray-400 mr-2 sm:mr-3" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full focus:outline-none text-gray-700 text-sm sm:text-base"
            />
          </div>

          <div className="flex items-center border rounded-lg px-3 sm:px-4 py-2 sm:py-3 bg-white shadow-sm focus-within:ring-2 focus-within:ring-purple-400 transition">
            <Lock className="text-gray-400 mr-2 sm:mr-3" size={18} />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full focus:outline-none text-gray-700 text-sm sm:text-base"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-purple-700 transition transform hover:scale-[1.02] text-sm sm:text-base"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="my-4 sm:my-6 flex items-center">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-2 sm:px-3 text-sm sm:text-base text-gray-500">or</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Social Signup */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex-1 py-2.5 sm:py-3 border rounded-lg text-gray-600 font-medium hover:bg-gray-100 transition text-sm sm:text-base">
            Google
          </button>
          <button className="flex-1 py-2.5 sm:py-3 border rounded-lg text-gray-600 font-medium hover:bg-gray-100 transition text-sm sm:text-base">
            LinkedIn
          </button>
        </div>

        {/* Already have account */}
        <p className="text-center text-gray-600 mt-6 sm:mt-8 text-sm sm:text-base">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;
