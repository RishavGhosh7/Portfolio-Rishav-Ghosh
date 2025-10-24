import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { HiSun, HiMoon } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants";
import { useTheme } from "../contexts/ThemeContext";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full flex items-center py-5 fixed top-0 z-20 transition-colors duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-black/90 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <Link
            to="/"
            className="text-black dark:text-white text-[18px] font-bold cursor-pointer flex transition-colors duration-300"
          >
            Home Page
          </Link>
        </motion.div>

        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((nav, index) => (
            <motion.li
              key={nav.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.1,
                y: -2,
                transition: { duration: 0.2 },
              }}
              className={`${
                scrolled
                  ? "text-black dark:text-white"
                  : "text-gray-600 dark:text-gray-300"
              } hover:text-black dark:hover:text-white text-[18px] font-medium cursor-pointer relative group transition-colors duration-300`}
            >
              <Link to={`/${nav.id}`} className="relative">
                {nav.title}
                <motion.div
                  className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${
                    location.pathname === `/${nav.id}`
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                />
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* Theme Toggle Button */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full glass-effect hover:scale-110 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isDarkMode ? (
              <HiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <HiMoon className="w-5 h-5 text-blue-600" />
            )}
          </motion.button>

          {/* Mobile Menu Button */}
          <div className="sm:hidden flex flex-1 justify-end items-center">
            <HiMenuAlt4
              className="w-[28px] h-[28px] object-contain cursor-pointer text-black dark:text-white transition-colors duration-300"
              onClick={() => setToggle(true)}
            />

            {toggle && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed top-0 right-0 w-screen h-screen bg-white dark:bg-black z-10 flex flex-col items-center justify-center transition-colors duration-300"
              >
                <HiX
                  className="w-[28px] h-[28px] object-contain cursor-pointer absolute top-5 right-5 text-black dark:text-white transition-colors duration-300"
                  onClick={() => setToggle(false)}
                />
                <ul className="list-none flex flex-col justify-center items-center gap-4">
                  {navLinks.map((nav) => (
                    <li
                      key={nav.id}
                      className="text-black dark:text-white text-[18px] font-medium cursor-pointer transition-colors duration-300"
                      onClick={() => setToggle(false)}
                    >
                      <Link to={`/${nav.id}`} onClick={() => setToggle(false)}>
                        {nav.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
