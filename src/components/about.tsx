"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-16 py-24">
      {/* 🔹 Background image with dark overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/about-bg.jpg" // 👉 replace with your dark fitness image
          alt="About background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* 🔹 Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center text-white">
        {/* Left side: text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-extrabold mb-6">About Us</h2>
          <p className="text-lg mb-8">
            Our mission is to help you achieve peak fitness with expert
            programs, personal guidance, and a community that pushes you
            forward.
          </p>
          <Button size="lg">Learn More</Button>
        </motion.div>

        {/* Right side: supporting image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden shadow-lg"
        >
          <img
            src="/about-side.jpg" // 👉 replace with another fitness image
            alt="Fitness transformation"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
