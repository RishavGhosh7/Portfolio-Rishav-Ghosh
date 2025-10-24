import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import { feedbacks } from "../constants";
import { Tilt } from "react-tilt";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    variants={fadeIn("right", "spring", index * 0.5, 0.75)}
    className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
  >
    <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
      <img
        src={image}
        alt={`feedback_by-${name}`}
        className="w-16 h-16 rounded-full object-cover"
      />
      <p className="text-white font-black text-[48px]">"</p>
      <div className="flex-1 flex flex-col justify-center items-center">
        <p className="text-white font-medium text-center text-[18px] leading-[32px]">
          {testimonial}
        </p>
        <div className="mt-7 flex justify-center items-center gap-1">
          <p className="text-white font-medium text-[16px]">
            <span className="blue-text-gradient">@</span> {name}
          </p>
          <p className="text-secondary text-[16px]">|</p>
          <p className="text-secondary text-[16px]">{designation}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        <p className="text-center text-[40px] font-bold text-white mb-4">
          Testimonials
        </p>
        <p className="text-center text-[20px] text-secondary mb-8">
          What others say about my work
        </p>
      </motion.div>

      <div className="mt-20 flex flex-wrap gap-7">
        {feedbacks.map((testimonial, index) => (
          <FeedbackCard key={testimonial.name} index={index} {...testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Feedbacks;
