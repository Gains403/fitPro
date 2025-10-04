// src/components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-center text-center md:text-left"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-image.png"
          alt="Fitness training"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6 md:px-12 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Train Smarter, <br className="hidden md:block" /> Get Stronger
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-gray-200"
        >
          Personalized workouts, nutrition plans, and progress tracking —
          all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <Button className="rounded-2xl px-6 py-3 text-lg bg-white text-black hover:bg-gray-200">
            Get Started
          </Button>
          <Button
            variant="outline"
            className="rounded-2xl px-6 py-3 text-lg border-white text-black hover:bg-white hover:text-black"
          >
            Learn More
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
