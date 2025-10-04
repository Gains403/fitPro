// src/components/VideoSection.tsx
"use client";

import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <section className="relative w-full h-[80vh] overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/arnoldVideo2.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Text content */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-left text-white"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Push Your Limits
          </h2>
          <p className="mt-4 text-lg md:text-xl text-gray-200">
            Join our fitness programs designed to transform your body and mind.
          </p>
          <button className="mt-6 px-6 py-3 rounded-2xl bg-primary text-white text-lg font-semibold shadow-lg hover:bg-primary/90 transition">
            Join Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
