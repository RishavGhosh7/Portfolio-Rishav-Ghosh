import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { projects } from "../constants";
import { Tilt } from "react-tilt";
import FloatingCard from "./FloatingCard";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_demo_link,
}) => {
  return (
    <FloatingCard delay={index * 0.2} className="sm:w-[360px] w-full">
      <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
        <Tilt
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-tertiary dark:bg-tertiary light:bg-tertiary-light p-5 rounded-2xl w-full h-full relative overflow-hidden transition-colors duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 z-10" />
          <div className="relative w-full h-[230px]">
            <img
              src={image}
              alt="project_image"
              className="w-full h-full object-cover rounded-2xl"
            />

            <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
              >
                <img
                  src="https://raw.githubusercontent.com/adrianhajdin/project_3d_portfolio/main/src/assets/github.png"
                  alt="source code"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          </div>

          <div className="mt-5">
            <h3
              className="text-gray-900 dark:text-white font-bold text-[24px] transition-colors duration-300"
              style={{
                textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
              }}
            >
              {name}
            </h3>
            <p
              className="mt-2 text-gray-700 dark:text-gray-200 text-[14px] transition-colors duration-300"
              style={{
                textShadow: "1px 1px 1px rgba(0,0,0,0.2)",
              }}
            >
              {description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p
                key={`${name}-${tag.name}`}
                className={`text-[14px] ${tag.color}`}
              >
                #{tag.name}
              </p>
            ))}
          </div>
        </Tilt>
      </motion.div>
    </FloatingCard>
  );
};

const Works = () => {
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
          Projects
        </p>
        <p
          className="text-center text-[20px] text-gray-700 dark:text-gray-200 mb-8 transition-colors duration-300"
          style={{
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
          }}
        >
          Each project is a unique piece of development
        </p>
      </motion.div>

      <div className="w-full flex">
        <motion.div
          variants={fadeIn("right", "tween", 0.2, 1)}
          className="flex-[0.75] flex flex-col"
        >
          <p
            className="text-gray-800 dark:text-white font-medium text-[16px] leading-[30px] transition-colors duration-300"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            Following projects showcases my skills and experience through
            real-world examples of my work. Each project is briefly described
            with live demos in it. It reflects my ability to solve complex
            problems, work with different technologies, and manage projects
            effectively.
          </p>
        </motion.div>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Works;
