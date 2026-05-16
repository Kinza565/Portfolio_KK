"use client";

import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Senior Coding Instructor",
    company: "Tech Academy",
    period: "2022 - Present",
    description: "Mentoring over 50+ students in modern frontend technologies including React, Next.js, and TypeScript. Designing comprehensive curriculum and project-based learning modules.",
  },
  {
    title: "Freelance Frontend Developer",
    company: "Global Clients",
    period: "2020 - 2022",
    description: "Delivered high-quality web solutions for international startups. Focused on performance optimization, responsive design, and premium UI/UX implementations.",
  },
  {
    title: "UI/UX Designer & Developer",
    company: "Local Agency",
    period: "2019 - 2020",
    description: "Collaborated with design teams to translate Figma prototypes into pixel-perfect, interactive web applications.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-card/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Professional <span className="text-gradient">Timeline</span>
          </motion.h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            A journey of continuous learning, teaching, and building exceptional digital products.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center justify-between ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="w-full md:w-[45%] ml-8 md:ml-0">
                  <div className="glass p-8 rounded-3xl border-border/50 hover:border-primary/30 transition-colors group">
                    <span className="text-primary font-bold text-sm mb-2 block">{exp.period}</span>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{exp.title}</h3>
                    <p className="text-foreground/80 font-medium mb-4">{exp.company}</p>
                    <p className="text-foreground/60 leading-relaxed text-sm">{exp.description}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-[-6px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-shadow" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
