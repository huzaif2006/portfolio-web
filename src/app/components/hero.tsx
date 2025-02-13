import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-screen">
      <motion.h1
        className="text-5xl md:text-6xl font-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I&apos;m <span className="text-accent">Huzaif</span>
      </motion.h1>
      <motion.p
        className="mt-4 text-lg max-w-2xl text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        I&apos;m a passionate Frontend Developer who loves building beautiful web
        experiences with Next.js, TypeScript, and Tailwind CSS.
      </motion.p>
      <motion.a
        href="#projects"
        className="mt-6 px-6 py-3 bg-accent text-primary font-semibold rounded-lg shadow-lg hover:bg-teal-500 transition"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        View Projects
      </motion.a>
    </section>
  );
};

export default Hero;
