import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";

const TestimonialCarousel = ({ testimonials }) => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden min-h-[280px] sm:min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="text-center px-8 sm:px-0"
          >
            <FaQuoteLeft className="text-blue-400 text-3xl sm:text-4xl mb-4 sm:mb-6 mx-auto" />
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 leading-relaxed italic">
              "{testimonials[current].quote}"
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm sm:text-base">
                {testimonials[current].name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="font-bold text-white text-sm sm:text-base">{testimonials[current].name}</div>
                <div className="text-xs sm:text-sm text-gray-400">{testimonials[current].position}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <button
          onClick={prev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all"
          aria-label="Previous testimonial"
        >
          <FaChevronLeft className="text-white text-sm sm:text-base" />
        </button>
        <button
          onClick={next}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all"
          aria-label="Next testimonial"
        >
          <FaChevronRight className="text-white text-sm sm:text-base" />
        </button>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              current === index
                ? "bg-blue-500 w-8"
                : "bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
