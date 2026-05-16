"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import AICore from "./AI/AICore";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Shapes */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left lg:max-w-2xl relative z-30"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full glass text-sm font-medium mb-6"
            >
              Available for Freelance Projects
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
              Hi, I&apos;m <br />
              <span className="text-gradient">Kinza Khan</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/70 mb-16 leading-relaxed">
              Frontend Web Developer specializing in building premium, 
              interactive, and modern digital experiences with <span className="font-semibold text-foreground">Next.js & Framer Motion</span>.
            </p>

            {/* Buttons centered on mobile, but maintaining layout integrity */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-white rounded-full font-semibold flex items-center gap-2 glow-shadow hover:bg-primary/90 transition-all w-full sm:w-auto justify-center"
              >
                View Projects <FiArrowRight />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-border rounded-full font-semibold glass transition-all w-full sm:w-auto justify-center"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <AICore />
          </motion.div>
        </div>
      </div>

      {/* Floating Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute top-20 left-8 md:left-12 hidden lg:block z-40"
      >
        <div className="glass px-5 py-2.5 rounded-full shadow-[0_0_30px_rgba(var(--primary-rgb),0.2)] border-white/10 flex items-center gap-4 group hover:border-primary/50 transition-colors duration-500">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(var(--primary-rgb),1)]" />
            </div>
            {/* Spinning Tech Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-primary/40 scale-125"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-[0.2em] text-primary/60 uppercase">Verified Level</span>
            <div className="text-sm font-bold tracking-wide text-white/90">Top 1% Developer</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
