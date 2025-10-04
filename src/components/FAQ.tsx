// src/components/FAQ.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I get started?",
    answer:
      "Simply create an account, choose a program that fits your goals, and start your first workout today.",
  },
  {
    question: "Do I need equipment?",
    answer:
      "Some programs require minimal equipment like dumbbells or resistance bands, while others are bodyweight only.",
  },
  {
    question: "Can I track my progress?",
    answer:
      "Yes! You’ll get personalized progress tracking for workouts, nutrition, and performance.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "We offer a 7-day free trial so you can explore our programs before committing.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative bg-[url('/faq-bg.jpg')] bg-cover bg-center bg-no-repeat py-24 px-6 md:px-16">
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-4xl mx-auto text-white">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-900/80 border border-gray-700 rounded-2xl shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full text-left px-6 py-4 focus:outline-none"
              >
                <span className="text-lg font-medium">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4 text-gray-300"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
