"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("https://formspree.io/f/xzzdaynw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // Clear form after submission
      } else {
        setStatus("Error sending message. Try again!");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("Something went wrong. Try again!");
    }
  };

  return (
    <section id="contact" className="min-h-screen pt-6 md:pt-0 flex flex-col items-center justify-center text-center px-6">
      <motion.h2
        className="text-4xl font-bold text-accent mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Let&apos;s Connect
      </motion.h2>

      <motion.p
        className="max-w-xl text-gray-300 text-lg mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Have a project idea or just want to say hello?  
        Feel free to drop me a message below!
      </motion.p>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="w-full max-w-md flex flex-col gap-4 bg-gray-800 p-6 rounded-lg shadow-lg"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-accent"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-accent"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          required
          className="p-3 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-accent"
        ></textarea>
        <button
          type="submit"
          className="mt-3 px-6 py-3 bg-accent text-primary font-semibold rounded-lg shadow-lg hover:bg-teal-500 transition"
        >
          Send Message
        </button>
        {status && <p className="text-gray-300 mt-2">{status}</p>}
      </motion.form>

      {/* Social Links */}
      <motion.div
        className="mt-6 flex space-x-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <a href="https://github.com/huzaif2006" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition">
          <Github size={25} />
        </a>
        <a href="https://www.linkedin.com/in/huzaif-naeem-53b811279/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition">
          <Linkedin size={25} />
        </a>
        <a href="mailto:huzaifnaeem30@gmail.com" className="text-gray-300 hover:text-white transition">
          <Mail size={25} />
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;
