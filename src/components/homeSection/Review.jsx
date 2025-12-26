// Review.jsx
import React from "react";
import { MessageSquare } from "lucide-react";

//import bg
import reviewBg from "../../assets/images/bg-review.png";

function Review() {
  return (
    <section className="w-full py-24 px-6 md:px-16 flex justify-center">
      {/* Container with BG image and smaller curved edges */}
      <div
        className="w-full max-w-6xl bg-cover bg-center rounded-2xl p-16 shadow-xl relative"
        style={{
          backgroundImage: `url(${reviewBg})`,
        }}
      >
        {/* Content */}
        <div className="relative z-10 text-center">
          {/* Title with Icon */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <MessageSquare className="w-10 h-10 text-purple-200" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Share Your Review
            </h2>
          </div>
          <p className="text-white/90 mb-8 text-lg md:text-xl">
            Your feedback helps us improve and serve you better
          </p>

          {/* Input + Button */}
          <div className="flex justify-center">
            <div className="flex bg-white border border-gray-300 rounded-full shadow-md overflow-hidden w-full max-w-lg">
              <input
                type="text"
                placeholder="Write your review..."
                className="flex-grow px-6 py-4 text-gray-700 focus:outline-none rounded-l-full text-lg"
              />
              <button className="bg-purple-600 text-white px-8 py-4 font-semibold hover:bg-purple-700 transition-all rounded-full text-lg">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Review;
