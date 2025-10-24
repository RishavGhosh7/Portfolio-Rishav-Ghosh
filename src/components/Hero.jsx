import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Earth, AnimatedSphere, OrbitRing } from "./canvas";
import ErrorBoundary from "./ErrorBoundary";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen mx-auto">
      <div className="absolute inset-0 top-[120px] max-w-7xl mx-auto sm:px-16 px-6 flex flex-col lg:flex-row items-start gap-5">
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-blue-500 dark:bg-blue-500 light:bg-blue-600" />
          <div className="w-1 sm:h-80 h-40 bg-gradient-to-b from-blue-500 to-blue-600" />
        </div>

        {/* Profile Photo - Floating Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute right-8 top-20 lg:top-10 z-20 hidden lg:block"
        >
          <div className="relative">
            <div className="w-48 h-64 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-1">
              <img
                src="/assets/profile-photo.jpg"
                alt="Rishav Ghosh"
                className="w-full h-full object-cover rounded-2xl"
                style={{
                  filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.4))",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div
                className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl text-white text-center p-2"
                style={{ display: "none" }}
              >
                <div>
                  <div className="text-2xl mb-1">👨‍💻</div>
                  <div className="text-xs">Add photo</div>
                </div>
              </div>
            </div>
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl blur-lg -z-10 animate-pulse" />
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute inset-0 bg-white/90 dark:bg-black/90 rounded-lg blur-sm -z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 dark:from-black/80 to-transparent rounded-lg -z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-transparent rounded-lg -z-10" />
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gray-900 dark:text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] lg:leading-[98px] mt-2 relative z-10 px-4 py-2 transition-colors duration-300"
            style={{
              textShadow:
                "2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.3)",
            }}
          >
            Hi, I'm{" "}
            <span
              className="text-black dark:text-white font-black relative"
              style={{
                textShadow:
                  "0 0 5px #3b82f6, 0 0 10px #3b82f6, 0 0 15px #3b82f6, 0 0 20px #3b82f6, 0 0 25px #3b82f6, 0 0 30px #3b82f6, 0 0 35px #3b82f6, 0 0 40px #3b82f6, 0 0 45px #3b82f6, 0 0 50px #3b82f6",
                filter: "drop-shadow(0 0 30px #3b82f6)",
                color: "black",
              }}
            >
              Rishav
            </span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-900 dark:text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] lg:leading-[98px] relative z-10 px-4 py-2 transition-colors duration-300"
            style={{
              textShadow:
                "2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.3)",
            }}
          >
            Full Stack Developer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-700 dark:text-gray-200 font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] mt-2 relative z-10 px-4 py-2 transition-colors duration-300"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            I develop 3D visuals, user interfaces, and web applications
          </motion.p>
        </div>
      </div>

      <ErrorBoundary>
        <Canvas
          camera={{
            position: [0, 0, 8],
            fov: 45,
          }}
          className="w-full h-full"
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-white">Loading 3D content...</div>
              </div>
            }
          >
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight
              position={[-10, -10, -10]}
              intensity={0.5}
              color="#3b82f6"
            />

            <Earth />
            <AnimatedSphere position={[2, 1, 0]} args={[0.5, 32, 32]} />
            <AnimatedSphere position={[-2, -1, 0]} args={[0.3, 32, 32]} />
            <OrbitRing args={[1.5, 1.6, 32]} position={[0, 0, 0]} />
            <OrbitRing
              args={[3, 3.1, 32]}
              position={[0, 0, 0]}
              rotation={[0, 0, Math.PI / 3]}
            />
          </Suspense>
        </Canvas>
      </ErrorBoundary>

      {/* Mobile Profile Photo */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute right-4 top-32 z-20 lg:hidden"
      >
        <div className="relative">
          <div className="w-24 h-32 rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-1">
            <img
              src="/assets/profile-photo.jpg"
              alt="Rishav Ghosh"
              className="w-full h-full object-cover rounded-xl"
              style={{
                filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))",
              }}
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl text-white text-center p-1"
              style={{ display: "none" }}
            >
              <div>
                <div className="text-lg">👨‍💻</div>
              </div>
            </div>
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-xl blur-md -z-10 animate-pulse" />
        </div>
      </motion.div>

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <Link to="/about">
          <motion.div
            className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 glass-effect"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-blue-500 mb-1 animate-glow"
            />
          </motion.div>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
