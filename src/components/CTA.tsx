// src/components/CTA.tsx
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="relative py-24 px-6 md:px-16 text-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/cta-bg.jpg" // 👉 replace with your dark fitness background
          alt="CTA background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
          Ready to Harvest these Gainss?
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          Join thousands of others taking control of their fitness journey.
          Get started today with a program that fits you best.
        </p>
        <Button
          size="lg"
          className="rounded-2xl px-8 py-4 text-lg font-semibold shadow-lg"
        >
          Join Now
        </Button>
      </motion.div>
    </section>
  );
}
