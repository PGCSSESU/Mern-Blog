import React, { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AI1 from "../assets/ai1.jpg";
import AI2 from "../assets/ai2.jpg";
import AI3 from "../assets/ai3.jpg";
import AI4 from "../assets/ai4.jpeg";
import Abbout from "./Abbout";
import MeetOurTeam from "./Teams";

const TechBlogCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTagIndex, setActiveTagIndex] = useState(0);

  const carouselData = useMemo(
    () => [
      {
        images: [AI1, AI2, AI3, AI4],
        sections: [
          { tag: "A", firstA: "Accessibility", title: "Adaptability" },
          { tag: "A", firstA: "Affordability", title: "Autonomy" },
          { tag: "A", firstA: "Availability", title: "Agility" },
          { tag: "Q", firstA: "Quality", title: "Quantifiability" },
        ],
      },
    ],
    []
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="bg-white min-h-screen flex flex-col items-center justify-center p-4"
      role="region"
      aria-label="Tech Blog Carousel"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        <div className="relative overflow-hidden mb-8 w-[1200px] h-[600px] flex justify-center items-center">
          <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeTagIndex * 100}%)` }}>
            {carouselData[currentSlide].images.map((image, index) => (
              <motion.div
                key={index}
                className="w-full flex-shrink-0 flex justify-center items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.2 }}
              >
                <img src={image} alt={`Slide ${index + 1}`} className="object-cover" loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Animated Navigation Buttons */}
        <motion.div className="flex flex-col items-center w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <motion.div className="flex justify-center space-x-4 mb-4">
            {carouselData[currentSlide].sections.map((section, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveTagIndex(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 ${
                  activeTagIndex === index ? "bg-orange-500 text-white scale-110" : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {section.tag === "A" ? section.firstA.charAt(0).toUpperCase() : section.tag}
              </motion.button>
            ))}
          </motion.div>

          {/* Title and Description Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTagIndex}
              className="text-center max-w-3xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold text-center text-orange-500">
                {carouselData[currentSlide].sections[activeTagIndex].title}
              </h2>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Other Sections */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}>
        <Abbout />
        <MeetOurTeam />
      </motion.div>
    </motion.div>
  );
};

export default TechBlogCarousel;
