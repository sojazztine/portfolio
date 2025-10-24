import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectFilter = ({ projects, onFilteredProjects }) => {
  const [activeFilter, setActiveFilter] = useState("All");

  // Get unique categories
  const categories = ["All", ...new Set(projects.flatMap(p => p.categories || []))];

  const handleFilter = (category) => {
    setActiveFilter(category);
    if (category === "All") {
      onFilteredProjects(projects);
    } else {
      const filtered = projects.filter(p => p.categories?.includes(category));
      onFilteredProjects(filtered);
    }
  };

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
      {categories.map((category) => (
        <motion.button
          key={category}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleFilter(category)}
          className={`px-4 sm:px-6 py-2 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 ${
            activeFilter === category
              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/50"
              : "backdrop-blur-md bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
          }`}
        >
          {category}
        </motion.button>
      ))}
    </div>
  );
};

export default ProjectFilter;
