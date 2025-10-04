"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const programs = [
  {
    title: "Beginner Fitness",
    description:
      "Get started with tailored beginner workouts to build a solid foundation.",
  },
  {
    title: "Strength Training",
    description: "Build muscle and strength with structured lifting programs.",
  },
  {
    title: "HIIT Workouts",
    description: "Burn calories fast with high-intensity interval training routines.",
  },
  {
    title: "Yoga & Flexibility",
    description:
      "Improve balance, flexibility, and mindfulness with guided yoga.",
  },
];

// Responsive widths for desktop cascade
// Mobile: always full width
// Desktop: cascade shrink (100% → 80% → 60% → 40%)
const widths = [
  "w-full md:w-full", // first card
  "w-full md:w-4/5",  // second card
  "w-full md:w-3/5",  // third card
  "w-full md:w-2/5",  // fourth card
];

// Different card background styles (Wix-like colors)
const cardColors = [
  "bg-[rgba(0,0,0,0.65)] backdrop-blur-lg border border-white/20",
  "bg-[rgba(0,0,0,0.60)] backdrop-blur-lg border border-white/15",
  "bg-[rgba(0,0,0,0.55)] backdrop-blur-lg border border-white/12",
  "bg-[rgba(0,0,0,0.50)] backdrop-blur-lg border border-white/10",
];

export default function Programs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  // Detect desktop width (kept from your code)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll hijack setup
  const total = programs.length;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundImage: "url('/programme-bg-image.png')",
        height: `${total * 100}vh`, // hijack: extend section height
      }}
      className="relative bg-cover bg-center bg-fixed"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-end">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-20">
          Our Programs
        </h2>

        <div className="relative w-full flex items-center bottom-0 justify-center">
          {programs.map((program, index) => {
            const start = index / total;
            const end = (index + 1) / total;

            const y = useTransform(scrollYProgress, [start, end], ["100%", "0%"]);
            const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);

            return (
              <motion.div
                key={index}
                style={{
                  y,
                  opacity,
                  zIndex: index + 1,
                  left: isDesktop ? `${index * 20}%` : "0",
                }}
                className={`absolute bottom-0 h-[60vh] w-full  rounded-3xl shadow-2xl p-8 border border-white/20 text-white 
                 ${widths[index % widths.length]} ${cardColors[index % cardColors.length]}`}
              >
                <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
                <p className="text-white/90 mb-6">{program.description}</p>
                <Button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold">
                  Join Now
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
