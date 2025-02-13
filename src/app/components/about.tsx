"use client"
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.h2
        className="text-4xl font-bold text-accent mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Me
      </motion.h2>
      
      <motion.p
        className="max-w-2xl text-gray-300 text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        I&apos;m a passionate  &quot;Frontend Developer&quot; specializing in Next.js, TypeScript, and Tailwind CSS.  
        I love crafting beautiful, responsive, and high-performance websites.  
        My goal is to build stunning web experiences that leave an impact!
      </motion.p>

      <motion.div
        className="mt-6 flex flex-wrap gap-4 justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"].map((skill) => (
          <span key={skill} className="bg-accent text-primary px-4 py-2 rounded-lg shadow-lg font-semibold">
            {skill}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default About;
