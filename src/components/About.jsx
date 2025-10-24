import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { Tilt } from "react-tilt";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Earth } from "./canvas";
import ErrorBoundary from "./ErrorBoundary";

const About = () => {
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
          About Me
        </p>
        <p
          className="text-center text-[20px] text-gray-700 dark:text-gray-200 mb-8 transition-colors duration-300"
          style={{
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
          }}
        >
          As a results-driven Full Stack Developer with a foundation in modern
          web technologies, I specialize in crafting scalable, AI-driven, and
          high-performance applications. Proficient in the MERN stack (MongoDB,
          Express.js, React, Node.js) and skilled with tools like Redux, MySQL,
          and RESTful APIs, I focus on building engaging user interfaces and
          optimized backend systems.
        </p>
      </motion.div>

      <div className="mt-20 flex flex-col lg:flex-row gap-10">
        <motion.div
          variants={fadeIn("right", "tween", 0.2, 1)}
          className="flex-1 flex justify-center"
        >
          <Tilt
            options={{
              max: 45,
              scale: 1,
              speed: 450,
            }}
            className="w-full sm:w-[500px]"
          >
            <div className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card">
              <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-50" />
                <img
                  src="/assets/profile-photo.jpg"
                  alt="Rishav Ghosh - Full Stack Developer"
                  className="w-full h-full object-cover rounded-[20px] relative z-10"
                  style={{
                    filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))",
                  }}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div
                  className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-[20px] text-white text-center p-4"
                  style={{ display: "none" }}
                >
                  <div>
                    <div className="text-4xl mb-2">👨‍💻</div>
                    <div className="text-sm">
                      Add your photo as
                      <br />
                      profile-photo.jpg
                      <br />
                      in src/assets/
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-[20px] z-20" />
              </div>
            </div>
          </Tilt>
        </motion.div>

        <motion.div
          variants={fadeIn("left", "tween", 0.2, 1)}
          className="flex flex-col"
        >
          <h3
            className="text-gray-900 dark:text-white font-black text-[48px] transition-colors duration-300"
            style={{
              textShadow:
                "2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.2)",
            }}
          >
            Education
          </h3>
          <p
            className="mt-3 text-gray-700 dark:text-gray-200 text-[17px] max-w-3xl leading-[30px] transition-colors duration-300"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            I graduated with a BE/B.Tech degree in Electronics and Communication
            Engineering (ECE) from KIIT Bhubaneswar in 2024. My engineering
            background provided me with a strong foundation in problem-solving,
            logical thinking, and technical analysis, which I've successfully
            applied to build innovative web applications and solutions.
            <br />
            <br />
            Currently, I am actively upskilling in{" "}
            <strong>Scaler Academy</strong>, where I'm enhancing my technical
            expertise and staying updated with the latest industry trends and
            best practices in software development.
            <br />
            <br />
            <strong>Recent Project Achievements:</strong> I've developed an
            AI-powered Movie Recommendation Web App leveraging Google Gemini for
            mood-based personalization, achieving 35% faster load times and a
            40% boost in user engagement. Additionally, I created a Navigation
            Assistant that improved cold-start performance by 38% through Vite
            code-splitting and Node.js optimization, and developed a full-stack
            URL Shortener Service supporting high concurrency and real-time
            analytics.
            <br />
            <br />
            With a strong problem-solving mindset and an eye for performance
            optimization, I'm passionate about bringing ideas to life through
            clean code, AI integration, and intuitive design. Currently open to
            opportunities where I can contribute to impactful projects and
            collaborate on innovative solutions at scale.
          </p>

          <h3
            className="text-black dark:text-white font-black text-[48px] mt-8 transition-colors duration-300"
            style={{
              textShadow:
                "2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.2)",
            }}
          >
            Skills
          </h3>
          <p
            className="mt-3 text-gray-700 dark:text-gray-200 text-[17px] max-w-3xl leading-[30px] transition-colors duration-300"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            I am a <strong>MERN Full-Stack Developer</strong> with expertise in
            MongoDB, Express.js, React, and Node.js. My comprehensive skill set
            spans the entire web development lifecycle, from frontend user
            interfaces to backend server architecture and database management.
            <br />
            <br />
            <strong>Frontend Expertise:</strong> React.js with modern hooks and
            context API, responsive design with Tailwind CSS, state management
            with Redux, and interactive user interfaces with smooth animations
            and transitions.
            <br />
            <br />
            <strong>Backend Proficiency:</strong> Node.js and Express.js for
            scalable server-side development, RESTful API design and
            implementation, authentication and authorization systems, and
            database optimization with MongoDB and MySQL.
            <br />
            <br />
            <strong>Additional Skills:</strong> I'm passionate about Generative
            AI and have successfully integrated AI capabilities into my projects
            to enhance user experiences. I also have experience with modern
            development tools, version control with Git, and cloud deployment
            platforms.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
