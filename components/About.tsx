"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import Image from "next/image";

const Counter = ({ value, label }: { value: string; label: string }) => {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl md:text-5xl font-bold text-gradient">{value}</span>
      <span className="text-sm md:text-base text-foreground/60 font-medium">{label}</span>
    </div>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Driven by <span className="text-primary">Passion</span>, <br />
              Defined by <span className="text-secondary">Code</span>.
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Based in Karachi, Pakistan, I am a dedicated Frontend Web Developer with a mission 
              to transform complex problems into elegant, user-centric digital solutions. 
              My expertise lies in crafting high-performance, accessible, and visually 
              stunning websites that leave a lasting impression.
            </p>
            <p className="text-lg text-foreground/70 mb-10 leading-relaxed">
              With over 4 years of experience in the tech ecosystem, I combine technical 
              proficiency with a keen eye for design to deliver products that not only 
              work perfectly but also feel alive.
            </p>
            
            <div className="grid grid-cols-3 gap-8 p-8 glass rounded-3xl border-border/50">
              <Counter value="4+" label="Years Exp." />
              <Counter value="20+" label="Projects" />
              <Counter value="50+" label="Students" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="w-full max-w-md aspect-square rounded-[3rem] overflow-hidden glass p-4 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20" />
              <Image
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800&h=800"
                alt="Success and Passion"
                width={600}
                height={600}
                className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl transition-transform hover:scale-105 duration-700"
              />
            </div>
            
            {/* Experience Badge */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-10 -right-6 md:right-0 glass p-6 rounded-2xl shadow-2xl border-white/10 hidden sm:block"
            >
              <div className="text-sm font-semibold uppercase tracking-wider text-primary mb-1">Current Focus</div>
              <div className="text-xl font-bold">Next.js & AI</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
