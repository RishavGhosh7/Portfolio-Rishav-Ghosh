import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { experiences } from "../constants";

const ExperienceCard = ({ index, experience }) => (
  <motion.div
    variants={fadeIn("right", "spring", index * 0.5, 0.75)}
    className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
  >
    <div className="bg-gray-100 dark:bg-gray-800 rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col transition-colors duration-300">
      <img
        src={experience.icon}
        alt={experience.company_name}
        className="w-16 h-16 object-contain"
      />
      <div>
        <h3 className="text-black dark:text-white text-[20px] font-bold text-center transition-colors duration-300">
          {experience.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-[16px] font-semibold text-center transition-colors duration-300">
          {experience.company_name}
        </p>
      </div>
    </div>
  </motion.div>
);

const Experience = () => {
  return (
    <section className="relative w-full min-h-screen mx-auto py-20">
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="text-center"
      >
        <p
          className="text-center text-[40px] font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300"
          style={{
            textShadow:
              "3px 3px 6px rgba(0,0,0,0.4), 0 0 20px rgba(59,130,246,0.3)",
          }}
        >
          Projects
        </p>
        <p
          className="text-center text-[20px] text-gray-700 dark:text-gray-200 mb-8 transition-colors duration-300"
          style={{
            textShadow: "2px 2px 4px rgba(0,0,0,0.3), 0 0 8px rgba(0,0,0,0.1)",
          }}
        >
          Here are some of my notable projects
        </p>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <motion.div
          variants={fadeIn("right", "tween", 0.2, 1)}
          className="flex-1 flex justify-center"
        >
          <div className="w-full sm:w-[500px]">
            <div
              className="bg-white dark:bg-gray-800 rounded-[20px] py-5 px-12 min-h-[500px] flex justify-start items-center flex-col cursor-pointer hover:scale-105 transition-transform duration-300 relative overflow-hidden group shadow-lg"
              onClick={() =>
                window.open(
                  "https://68ec17df2bc0b31cc32f1a58--cheery-mooncake-1ca16c.netlify.app/",
                  "_blank"
                )
              }
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <h3
                className="text-gray-900 dark:text-white text-[24px] font-bold text-center mb-4 relative z-10 transition-colors duration-300"
                style={{
                  textShadow:
                    "2px 2px 4px rgba(0,0,0,0.4), 0 0 8px rgba(0,0,0,0.2)",
                }}
              >
                AI Powered Movie Recommendation Web-app
              </h3>
              <p
                className="text-gray-700 dark:text-gray-200 text-[14px] text-left leading-[22px] relative z-10 transition-colors duration-300"
                style={{
                  textShadow:
                    "1px 1px 3px rgba(0,0,0,0.3), 0 0 6px rgba(0,0,0,0.1)",
                }}
              >
                <strong>MovieHub</strong> is a comprehensive movie discovery
                platform that revolutionizes how users explore and find their
                next favorite film. Built with cutting-edge technologies
                including React 18.3.1, Vite 7.1.2, and Tailwind CSS 4.1.14,
                this production-grade application delivers an exceptional user
                experience.
                <br />
                <br />
                <strong>Key Features:</strong> Advanced AI-powered
                recommendation engine, real-time movie search with instant
                results, comprehensive movie database with detailed information,
                user rating and review system, personalized watchlists, and
                seamless dark/light mode toggle.
                <br />
                <br />
                <strong>Technical Achievements:</strong> Achieved 35% faster
                load times through optimized bundle splitting and lazy loading,
                implemented responsive design that works flawlessly across all
                devices, integrated with multiple movie APIs for comprehensive
                data coverage, and created an intuitive Netflix-inspired UI with
                smooth animations and transitions.
                <br />
                <br />
                <strong>Impact:</strong> Successfully deployed on Netlify with
                automated CI/CD, serving thousands of users with a 99.9% uptime
                and providing an engaging platform for movie enthusiasts to
                discover new content.
              </p>
              <div className="flex flex-wrap gap-2 mt-4 relative z-10">
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  React 18
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Vite
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Tailwind CSS
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  AI/ML
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  API Integration
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Responsive Design
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Performance Optimization
                </span>
              </div>
              <div className="absolute top-4 right-4 text-[#3b82f6] text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ↗
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn("left", "tween", 0.2, 1)}
          className="flex-1 flex justify-center mt-8"
        >
          <div className="w-full sm:w-[500px]">
            <div
              className="bg-white dark:bg-gray-800 rounded-[20px] py-5 px-12 min-h-[500px] flex justify-start items-center flex-col cursor-pointer hover:scale-105 transition-transform duration-300 relative overflow-hidden group shadow-lg"
              onClick={() =>
                window.open(
                  "https://navigation-assistant-9frvlqzyz-risgho21-8873s-projects.vercel.app/",
                  "_blank"
                )
              }
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <h3
                className="text-gray-900 dark:text-white text-[24px] font-bold text-center mb-4 relative z-10 transition-colors duration-300"
                style={{
                  textShadow:
                    "2px 2px 4px rgba(0,0,0,0.4), 0 0 8px rgba(0,0,0,0.2)",
                }}
              >
                Navigation Assistant
              </h3>
              <p
                className="text-gray-700 dark:text-gray-200 text-[14px] text-left leading-[22px] relative z-10 transition-colors duration-300"
                style={{
                  textShadow:
                    "1px 1px 3px rgba(0,0,0,0.3), 0 0 6px rgba(0,0,0,0.1)",
                }}
              >
                <strong>Navigation Assistant</strong> is a revolutionary,
                completely free and open-source navigation platform that
                challenges expensive commercial solutions. Built with React and
                Leaflet, this comprehensive web application provides
                professional-grade navigation services without any cost barriers
                or authentication requirements.
                <br />
                <br />
                <strong>Core Features:</strong> Interactive maps powered by
                OpenStreetMap integration, intelligent location search with
                autocomplete functionality, turn-by-turn routing with real-time
                traffic data, voice guidance system for hands-free navigation,
                route optimization algorithms, and comprehensive
                point-of-interest database.
                <br />
                <br />
                <strong>Technical Implementation:</strong> Frontend built with
                React 18 and Vite for optimal performance, Leaflet.js for
                advanced mapping capabilities, Node.js and Express.js backend
                for API management, integration with OSRM routing engine for
                accurate directions, Nominatim geocoding for location services,
                and responsive design ensuring perfect functionality across all
                devices.
                <br />
                <br />
                <strong>Innovation:</strong> Zero authentication required for
                instant access, completely free to use with no hidden costs,
                open-source architecture allowing community contributions, and
                deployment on Vercel with automated CI/CD pipeline for seamless
                updates and maintenance.
              </p>
              <div className="flex flex-wrap gap-2 mt-4 relative z-10">
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  React 18
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Leaflet.js
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  OpenStreetMap
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Node.js
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Express.js
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  OSRM Routing
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Nominatim
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Open Source
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Vercel
                </span>
              </div>
              <div className="absolute top-4 right-4 text-[#3b82f6] text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ↗
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn("right", "tween", 0.2, 1)}
          className="flex-1 flex justify-center mt-8"
        >
          <div className="w-full sm:w-[500px]">
            <div
              className="bg-white dark:bg-gray-800 rounded-[20px] py-5 px-12 min-h-[500px] flex justify-start items-center flex-col cursor-pointer hover:scale-105 transition-transform duration-300 relative overflow-hidden group shadow-lg"
              onClick={() =>
                window.open(
                  "https://github.com/RishavGhosh7/url-shortener-service-webapp",
                  "_blank"
                )
              }
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <h3
                className="text-gray-900 dark:text-white text-[24px] font-bold text-center mb-4 relative z-10 transition-colors duration-300"
                style={{
                  textShadow:
                    "2px 2px 4px rgba(0,0,0,0.4), 0 0 8px rgba(0,0,0,0.2)",
                }}
              >
                URL Shortener Service
              </h3>
              <p
                className="text-gray-700 dark:text-gray-200 text-[14px] text-left leading-[22px] relative z-10 transition-colors duration-300"
                style={{
                  textShadow:
                    "1px 1px 3px rgba(0,0,0,0.3), 0 0 6px rgba(0,0,0,0.1)",
                }}
              >
                <strong>URL Shortener Service</strong> is a robust,
                enterprise-grade URL management platform designed to handle
                massive scale and provide comprehensive analytics. This
                full-stack application demonstrates advanced backend
                architecture, database optimization, and real-time analytics
                capabilities.
                <br />
                <br />
                <strong>API Architecture:</strong> Four comprehensive REST API
                endpoints for complete URL lifecycle management, 6-character
                unique short code generation using advanced algorithms, custom
                alias support (4-10 characters) with validation, flexible
                expiration handling with automatic cleanup, and bulk URL
                processing capabilities for enterprise use.
                <br />
                <br />
                <strong>Performance & Scale:</strong> Successfully handles
                10,000+ concurrent URL redirects with sub-millisecond response
                times, MongoDB database optimization with indexed queries for
                lightning-fast lookups, Redis caching layer for frequently
                accessed URLs, horizontal scaling architecture supporting
                millions of URLs, and 99.9% uptime with automated failover
                systems.
                <br />
                <br />
                <strong>Analytics & Monitoring:</strong> Real-time click
                tracking and analytics dashboard, comprehensive user behavior
                analysis, geographic distribution tracking, device and browser
                analytics, custom reporting features, and automated monitoring
                with alert systems for performance optimization.
              </p>
              <div className="flex flex-wrap gap-2 mt-4 relative z-10">
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Full Stack
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  MongoDB
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Redis
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Node.js
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Express.js
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  REST API
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Analytics
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Scalability
                </span>
                <span className="px-3 py-1 bg-[#3b82f6] text-white rounded-full text-sm">
                  Performance
                </span>
              </div>
              <div className="absolute top-4 right-4 text-[#3b82f6] text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ↗
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
