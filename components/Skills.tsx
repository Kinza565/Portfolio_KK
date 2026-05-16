"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, 
  SiReact, SiNextdotjs, SiTailwindcss, SiFigma, 
  SiVercel, SiGit, SiGithub,
  SiSanity
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Tools & Ecosystem",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#181717" },
      { name: "VS Code", icon: VscCode, color: "#007ACC" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Vercel", icon: SiVercel, color: "#000000" },
    ],
  },
  {
    title: "CMS & Auth",
    skills: [
      { name: "Sanity", icon: SiSanity, color: "#F43F5E" },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Technical <span className="text-gradient">Arsenal</span>
          </motion.h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            A comprehensive set of modern technologies I use to build scalable and high-performance applications.
          </p>
        </div>

        <div className="space-y-12">
          {skillCategories.map((category, idx) => (
            <div key={category.title}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-xl font-bold mb-6 text-foreground/80 flex items-center gap-4"
              >
                {category.title}
                <div className="h-[1px] flex-1 bg-border/50" />
              </motion.h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ 
                      y: -10, 
                      transition: { duration: 0.2 } 
                    }}
                    viewport={{ once: true }}
                    transition={{ delay: (idx * category.skills.length + sIdx) * 0.05 }}
                    className="group relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
                    <div className="glass p-6 rounded-2xl border-border/50 flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors relative z-10">
                      <skill.icon 
                        className="text-4xl transition-transform group-hover:scale-110" 
                        style={{ color: skill.color }} 
                      />
                      <span className="text-sm font-semibold text-center">{skill.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
