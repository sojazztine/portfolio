import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaCode,
  FaRocket,
  FaPalette,
  FaLightbulb,
} from "react-icons/fa";
import ParticlesBackground from "../components/ParticlesBackground";
import TypingEffect from "../components/TypingEffect";
import ScrollProgress from "../components/ScrollProgress";
import FloatingActionButton from "../components/FloatingActionButton";
import StatsCounter from "../components/StatsCounter";
import ProjectFilter from "../components/ProjectFilter";
import CustomCursor from "../components/CustomCursor";
import TestimonialCarousel from "../components/TestimonialCarousel";
import ProjectModal from "../components/ProjectModal";
import ThemeToggle from "../components/ThemeToggle";
import Navbar from "../layouts/navbar";

// Home Component
function Home() {
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showParticles, setShowParticles] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Scroll detection to hide particles
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroSectionHeight = window.innerHeight;

      // Hide particles when scrolled past hero section
      if (scrollPosition > heroSectionHeight * 0.5) {
        setShowParticles(false);
      } else {
        setShowParticles(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  const typingWords = [
    "Full Stack Developer",
    "UI/UX Enthusiast",
    "Problem Solver",
    "Creative Thinker",
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured online shopping platform with real-time inventory management and secure payment processing",
      longDescription:
        "This e-commerce platform revolutionizes online shopping with cutting-edge features including real-time inventory tracking, seamless payment integration, and an intuitive user interface. Built with scalability in mind, it handles thousands of concurrent users while maintaining optimal performance.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      categories: ["Web", "Full Stack"],
      icon: <FaRocket className="text-4xl" />,
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
      features: [
        "Real-time inventory management system",
        "Secure payment processing with Stripe",
        "Advanced search and filtering options",
        "User authentication and authorization",
        "Order tracking and email notifications",
        "Admin dashboard for managing products",
      ],
      githubLink: "https://github.com/yourusername/ecommerce",
      liveLink: "https://ecommerce-demo.vercel.app",
    },
    {
      title: "AI Analytics Dashboard",
      description:
        "Interactive data visualization dashboard powered by machine learning for business intelligence",
      longDescription:
        "An advanced analytics platform that leverages artificial intelligence to provide actionable business insights. The dashboard features real-time data processing, predictive analytics, and beautiful visualizations that make complex data easy to understand.",
      tech: ["React", "Python", "TensorFlow", "D3.js"],
      categories: ["Web", "AI/ML"],
      icon: <FaLightbulb className="text-4xl" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      features: [
        "Machine learning-powered predictions",
        "Interactive data visualizations with D3.js",
        "Real-time data processing pipeline",
        "Customizable dashboard widgets",
        "Export reports in multiple formats",
        "Role-based access control",
      ],
      githubLink: "https://github.com/yourusername/ai-dashboard",
      liveLink: "https://ai-dashboard-demo.vercel.app",
    },
    {
      title: "Design System",
      description:
        "Comprehensive UI component library with accessibility and responsive design at its core",
      longDescription:
        "A modern design system that provides a complete set of reusable components, ensuring consistency across all products. Built with accessibility in mind, every component follows WCAG 2.1 guidelines and is fully responsive across all devices.",
      tech: ["React", "TypeScript", "Storybook", "CSS"],
      categories: ["Web", "Design"],
      icon: <FaPalette className="text-4xl" />,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      features: [
        "50+ production-ready components",
        "Full TypeScript support",
        "WCAG 2.1 accessibility compliant",
        "Comprehensive Storybook documentation",
        "Dark mode support",
        "Customizable theming system",
      ],
      githubLink: "https://github.com/yourusername/design-system",
      liveLink: "https://design-system-demo.vercel.app",
    },
  ];

  const skills = [
    { name: "JavaScript", level: 95 },
    { name: "React", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "TypeScript", level: 88 },
    { name: "Python", level: 80 },
    { name: "Tailwind CSS", level: 92 },
    { name: "MongoDB", level: 85 },
    { name: "PostgreSQL", level: 82 },
    { name: "Git", level: 90 },
    { name: "Docker", level: 78 },
  ];

  const features = [
    {
      icon: <FaCode className="text-3xl" />,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable, and efficient code following best practices",
    },
    {
      icon: <FaRocket className="text-3xl" />,
      title: "Fast Performance",
      description:
        "Optimized applications with lightning-fast load times and smooth interactions",
    },
    {
      icon: <FaPalette className="text-3xl" />,
      title: "Beautiful Design",
      description:
        "Creating stunning, user-friendly interfaces that delight users",
    },
    {
      icon: <FaLightbulb className="text-3xl" />,
      title: "Innovative Solutions",
      description:
        "Thinking outside the box to solve complex problems creatively",
    },
  ];

  const stats = [
    { value: 50, suffix: "+", label: "Projects Completed" },
    { value: 30, suffix: "+", label: "Happy Clients" },
    { value: 5, suffix: "+", label: "Years Experience" },
    { value: 100, suffix: "%", label: "Client Satisfaction" },
  ];

  const testimonials = [
    {
      quote:
        "Outstanding developer! Delivered a high-quality product that exceeded our expectations. Highly professional and communicative throughout the project.",
      name: "John Smith",
      position: "CEO, Tech Startup",
    },
    {
      quote:
        "Exceptional attention to detail and creative problem-solving skills. The final product was delivered on time and worked flawlessly.",
      name: "Sarah Johnson",
      position: "Product Manager, E-commerce Co.",
    },
    {
      quote:
        "A true professional who brings both technical expertise and creative vision. Would definitely work with them again!",
      name: "Michael Chen",
      position: "CTO, Digital Agency",
    },
  ];

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
      isDarkMode
        ? 'bg-gradient-to-br from-blue-950 via-slate-900 to-black text-white'
        : 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900'
    }`}>
      {/* Interactive Components */}
      {/* <CustomCursor /> */}
      <ScrollProgress />
      <FloatingActionButton />
      <ThemeToggle isDark={isDarkMode} toggleTheme={toggleTheme} />

      {/* Modern Minimalist Navbar */}
      <Navbar isDark={isDarkMode} />

      {/* Hero Section - Enhanced */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 overflow-hidden isolate"
      >
        <motion.div
          className="absolute inset-0 z-0"
          animate={{ opacity: showParticles ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <ParticlesBackground />
        </motion.div>

        <div className="text-center max-w-5xl relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm font-medium text-blue-400 inline-block mb-6">
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Building Digital
            </span>
            <br />
            <span className="text-white">Experiences</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-4 font-light"
          >
            <TypingEffect words={typingWords} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-sm sm:text-base md:text-lg text-gray-500 mb-10 max-w-2xl mx-auto px-4"
          >
            Transforming ideas into elegant, scalable solutions with modern
            technologies
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex gap-3 sm:gap-4 justify-center flex-wrap px-4"
          >
            <a
              href="#projects"
              className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-medium text-sm sm:text-base hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
            >
              View My Work
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl font-medium text-sm sm:text-base hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-12 sm:mt-16 flex justify-center gap-4 sm:gap-6"
          >
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaTwitter size={24} />
            </a>
            <a
              href="mailto:your.email@example.com"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <FaEnvelope size={24} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section - Enhanced */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
      >
        <div className="max-w-6xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Get to know me better
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">
                Who I Am
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                Hi! I'm a passionate full-stack developer who loves creating
                innovative solutions and bringing ideas to life through code.
                With expertise in modern web technologies, I specialize in
                building scalable and performant applications that users love.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                My journey in development started with curiosity and has evolved
                into a deep passion for crafting digital experiences that make a
                difference.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">
                What I Do
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                I transform complex problems into elegant, user-friendly
                solutions. From responsive web applications to scalable backend
                systems, I bring technical expertise and creative thinking to
                every project.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-5 sm:p-6 text-center hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="text-blue-400 mb-4 flex justify-center text-2xl sm:text-3xl">
                  {feature.icon}
                </div>
                <h4 className="text-base sm:text-lg font-bold mb-2 text-white">
                  {feature.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section - New */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                By The Numbers
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Proven track record of success
            </p>
          </motion.div>
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* Projects Section - Enhanced */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
      >
        <div className="max-w-6xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Check out my recent work
            </p>
          </motion.div>

          <ProjectFilter
            projects={projects}
            onFilteredProjects={setFilteredProjects}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {(filteredProjects.length > 0 ? filteredProjects : projects).map(
              (project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="group relative backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <div className="text-blue-400 mb-6 transform group-hover:scale-110 transition-transform duration-300 text-3xl sm:text-4xl">
                      {project.icon}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 mb-6 leading-relaxed text-xs sm:text-sm">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-lg text-xs font-medium text-blue-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => openModal(project)}
                      className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-300 font-medium group/link"
                    >
                      View Details
                      <span className="ml-2 group-hover/link:translate-x-2 transition-transform">
                        →
                      </span>
                    </button>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Skills Section - Enhanced */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
      >
        <div className="max-w-5xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Technologies I work with
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-base sm:text-lg font-semibold text-white">
                    {skill.name}
                  </span>
                  <span className="text-xs sm:text-sm text-blue-400 font-medium">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - New */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                What Clients Say
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Testimonials from satisfied clients
            </p>
          </motion.div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Contact Section - Enhanced */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20"
      >
        <div className="max-w-4xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Let's Work Together
              </span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Have a project in mind? Let's make it happen
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden"
          >
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-40 sm:w-64 h-40 sm:h-64 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 sm:w-64 h-40 sm:h-64 bg-purple-500/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 text-center leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision. Let's connect!
              </p>

              <div className="flex justify-center mb-10">
                <a
                  href="mailto:your.email@example.com"
                  className="group px-6 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-medium text-base sm:text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
                >
                  <FaEnvelope className="inline-block mr-2 sm:mr-3 text-lg sm:text-xl" />
                  Send me an email
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>

              <div className="border-t border-white/10 pt-8">
                <p className="text-center text-gray-400 mb-6 text-sm sm:text-base">
                  Or connect with me on
                </p>
                <div className="flex justify-center gap-3 sm:gap-4">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 sm:p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300"
                  >
                    <FaGithub
                      size={24}
                      className="sm:w-7 sm:h-7 text-gray-300 hover:text-blue-400 transition-colors"
                    />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="https://linkedin.com/in/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 sm:p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300"
                  >
                    <FaLinkedin
                      size={24}
                      className="sm:w-7 sm:h-7 text-gray-300 hover:text-blue-400 transition-colors"
                    />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="https://twitter.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 sm:p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300"
                  >
                    <FaTwitter
                      size={24}
                      className="sm:w-7 sm:h-7 text-gray-300 hover:text-blue-400 transition-colors"
                    />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 sm:py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
            >
              Portfolio
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm sm:text-base"
            >
              &copy; 2025 Your Name. All rights reserved.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <a
                href="#home"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
              >
                Back to top ↑
              </a>
            </motion.div>
          </div>
        </div>
      </footer>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}

export default Home;
