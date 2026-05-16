"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO at TechFlow",
    content: "Kinza's attention to detail and ability to translate complex requirements into beautiful, functional interfaces is truly impressive. A top-tier developer!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=john",
  },
  {
    name: "Sarah Smith",
    role: "Product Manager at Innovate",
    content: "Working with Kinza was a breeze. She's professional, highly skilled, and always delivers on time. Her Next.js expertise saved us weeks of development.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    name: "Alex Johnson",
    role: "Founder of StartupX",
    content: "The animations and UI/UX Kinza implemented for our platform received incredible feedback from our users. She has a real eye for premium design.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=alex",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-card/10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Client <span className="text-gradient">Voices</span>
          </motion.h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            Don&apos;t just take my word for it. Here&apos;s what others have to say about my work.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass p-8 md:p-12 rounded-[3rem] border-border/50 relative"
            >
              <FaQuoteLeft className="text-primary/20 text-6xl absolute top-8 left-8" />
              
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl font-medium mb-8 italic leading-relaxed">
                  &quot;{testimonials[current].content}&quot;
                </p>
                
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full border-2 border-primary/30"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-lg">{testimonials[current].name}</h4>
                    <p className="text-foreground/60 text-sm">{testimonials[current].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={prev}
              className="p-4 rounded-full glass hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FiChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="p-4 rounded-full glass hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FiChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
