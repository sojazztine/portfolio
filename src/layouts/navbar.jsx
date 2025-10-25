import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar({ isDark = true }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
    // Close mobile menu after clicking
    setIsOpen(false);
  };

  const menuItems = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-2 left-1/2 -translate-x-1/2 z-50 w-full max-w-md backdrop-blur-md border rounded-full shadow-lg mt-4 transition-colors duration-500 ${
          isDark
            ? 'bg-white/10 border-white/20 shadow-black/10'
            : 'bg-gray-900/10 border-gray-900/20 shadow-gray-900/10'
        }`}
      >
        <div className="!px-8 !py-4">
          <div className="flex justify-center items-center">
            {/* Logo/Brand - visible on mobile */}
            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent md:hidden"
            >
              Portfolio
            </motion.div> */}

            {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-4">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleSmoothScroll(e, item.toLowerCase())}
                    className={`px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                      isDark
                        ? 'hover:bg-white/20 hover:text-blue-400'
                        : 'hover:bg-gray-900/20 hover:text-blue-600 text-gray-900'
                    }`}
                  >
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
                isDark
                  ? 'hover:bg-white/10 text-white'
                  : 'hover:bg-gray-900/10 text-gray-900'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={`md:hidden overflow-hidden backdrop-blur-xl border-t transition-colors duration-500 ${
                isDark
                  ? 'bg-black/40 border-white/10'
                  : 'bg-white/40 border-gray-900/10'
              }`}
            >
              <ul className="px-4 py-4 space-y-2">
                {menuItems.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => handleSmoothScroll(e, item.toLowerCase())}
                      className={`block px-4 py-3 rounded-lg transition-all duration-300 text-sm font-medium ${
                        isDark
                          ? 'hover:bg-white/10 hover:text-blue-400'
                          : 'hover:bg-gray-900/10 hover:text-blue-600 text-gray-900'
                      }`}
                    >
                      {item}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

export default Navbar;
