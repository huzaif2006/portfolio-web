"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-primary shadow-lg z-50">
      <div className="container mx-auto flex justify-between items-center py-5 px-8">
        {/* Logo */}
        <motion.div
          className="text-2xl font-bold text-accent"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Portfolio
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-16">
          <Link className="text-gray-300 hover:text-white transition font-medium" href="/">Home</Link>
          <Link className="text-gray-300 hover:text-white transition font-medium" href="/about">About</Link>
          <Link className="text-gray-300 hover:text-white transition font-medium" href="/contact">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          className="md:hidden flex flex-col items-center bg-primary border-t border-gray-600 py-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          <Link className="py-2 text-gray-300 hover:text-white transition font-medium" onClick={() => setIsOpen(false)} href="/">Home</Link>
          <Link className="py-2 text-gray-300 hover:text-white transition font-medium" onClick={() => setIsOpen(false)}  href="/about">About</Link>
          <Link className="py-2 text-gray-300 hover:text-white transition font-medium" onClick={() => setIsOpen(false)}  href="/contact">Contact</Link>
          
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
