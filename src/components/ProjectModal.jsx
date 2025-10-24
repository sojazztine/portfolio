import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto backdrop-blur-xl bg-gradient-to-br from-slate-900/95 to-black/95 border border-white/20 rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 z-10"
                aria-label="Close modal"
              >
                <FaTimes className="text-white text-xl" />
              </button>

              {/* Modal Content */}
              <div className="!p-6 sm:!p-8 md:!p-12">
                {/* Project Icon & Title */}
                <div className="flex items-start gap-4 sm:gap-6 mb-6">
                  <div className="text-blue-400 text-4xl sm:text-5xl md:text-6xl flex-shrink-0">
                    {project.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                      {project.title}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {project.categories?.map((category, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs font-medium text-blue-300"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Image/Preview */}
                {project.image && (
                  <div className="mb-8 rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 sm:h-80 md:h-96 object-cover"
                    />
                  </div>
                )}

                {/* Project Description */}
                <div className="mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                    About This Project
                  </h3>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
                    {project.description}
                  </p>
                  {project.longDescription && (
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                      {project.longDescription}
                    </p>
                  )}
                </div>

                {/* Technologies Used */}
                <div className="mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl text-sm font-medium text-blue-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                {project.features && (
                  <div className="mb-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                      Key Features
                    </h3>
                    <ul className="space-y-3">
                      {project.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <span className="text-blue-400 mt-1 flex-shrink-0">
                            ✓
                          </span>
                          <span className="text-sm sm:text-base">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Project Links */}
                <div className="flex flex-wrap gap-4">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300 text-white font-medium"
                    >
                      <FaGithub className="text-lg" />
                      View Code
                    </a>
                  )}
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 text-white font-medium"
                    >
                      <FaExternalLinkAlt className="text-lg" />
                      View Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
