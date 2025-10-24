import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { technologies } from "../constants";
import { Tilt } from "react-tilt";
import FloatingCard from "./FloatingCard";

const TechCard = ({ index, name, icon }) => (
  <FloatingCard delay={index * 0.1} className="xs:w-[250px] w-full">
    <Tilt className="w-full h-full">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
        <div className="bg-gray-100 dark:bg-gray-800 rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col hover-scale relative overflow-hidden transition-colors duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
          <motion.img
            src={icon}
            alt="web-development"
            className="w-16 h-16 object-contain relative z-10"
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ duration: 0.3 }}
          />
          <h3
            className="text-gray-900 dark:text-white text-[20px] font-bold text-center relative z-10 transition-colors duration-300"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}
          >
            {name}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  </FloatingCard>
);

const Tech = () => {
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
              "2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.2)",
          }}
        >
          Technologies
        </p>
        <p
          className="text-center text-[20px] text-gray-700 dark:text-gray-200 mb-8 transition-colors duration-300"
          style={{
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
          }}
        >
          I've worked with a range of technologies in the web development world.
        </p>
      </motion.div>

      <div className="mt-20 flex flex-wrap gap-10 justify-center">
        {technologies.map((technology, index) => (
          <TechCard key={technology.name} index={index} {...technology} />
        ))}
      </div>
    </section>
  );
};

export default Tech;
