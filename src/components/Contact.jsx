import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Earth } from "./canvas";
import ErrorBoundary from "./ErrorBoundary";

const Contact = () => {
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
          Contact
        </p>
        <p
          className="text-center text-[20px] text-gray-700 dark:text-gray-200 mb-8 transition-colors duration-300"
          style={{
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
          }}
        >
          Get in touch with me
        </p>
      </motion.div>

      <div className="mt-20 flex flex-col items-center justify-center">
        <motion.div
          variants={fadeIn("up", "tween", 0.2, 1)}
          className="w-full max-w-4xl bg-gray-100 dark:bg-gray-800 p-12 rounded-3xl text-center transition-colors duration-300 shadow-2xl"
        >
          <p
            className="text-gray-900 dark:text-white font-black text-[48px] mb-4 transition-colors duration-300"
            style={{
              textShadow:
                "2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.2)",
            }}
          >
            Get in touch
          </p>
          <p
            className="text-gray-800 dark:text-white font-medium text-[16px] leading-[30px] mt-4 mb-8 transition-colors duration-300"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            I'm interested in freelance opportunities - especially ambitious or
            large projects. However, if you have other request or question,
            don't hesitate to contact me.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center space-y-4 p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">📧</span>
              </div>
              <div className="text-center">
                <p
                  className="text-gray-900 dark:text-white font-bold text-xl mb-2 transition-colors duration-300"
                  style={{
                    textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
                  }}
                >
                  Email
                </p>
                <p
                  className="text-gray-700 dark:text-gray-200 text-lg transition-colors duration-300"
                  style={{
                    textShadow: "1px 1px 1px rgba(0,0,0,0.1)",
                  }}
                >
                  risgho21@gmail.com
                </p>
              </div>
            </div>

            {/* Phone number section - commented out
            <div className="flex flex-col items-center space-y-4 p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">📱</span>
              </div>
              <div className="text-center">
                <p
                  className="text-gray-900 dark:text-white font-bold text-xl mb-2 transition-colors duration-300"
                  style={{
                    textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
                  }}
                >
                  Phone
                </p>
                <p
                  className="text-gray-700 dark:text-gray-200 text-lg transition-colors duration-300"
                  style={{
                    textShadow: "1px 1px 1px rgba(0,0,0,0.1)",
                  }}
                >
                  +91-8910574516
                </p>
              </div>
            </div>
            */}

            <div className="flex flex-col items-center space-y-4 p-6 bg-white dark:bg-gray-700 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">📍</span>
              </div>
              <div className="text-center">
                <p
                  className="text-gray-900 dark:text-white font-bold text-xl mb-2 transition-colors duration-300"
                  style={{
                    textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
                  }}
                >
                  Location
                </p>
                <p
                  className="text-gray-700 dark:text-gray-200 text-lg transition-colors duration-300"
                  style={{
                    textShadow: "1px 1px 1px rgba(0,0,0,0.1)",
                  }}
                >
                  Kolkata, India
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
