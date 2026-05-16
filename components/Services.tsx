"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiLayout, FiCode, FiSmartphone, FiMonitor } from "react-icons/fi";

const services = [
  {
    title: "Frontend Development",
    description: "Building scalable, high-performance web applications using modern frameworks like Next.js and React.",
    icon: FiCode,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "UI/UX Design",
    description: "Creating intuitive and visually stunning user interfaces with a focus on user experience and accessibility.",
    icon: FiLayout,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Responsive Web Design",
    description: "Ensuring your website looks and works perfectly on all devices, from desktops to smartphones.",
    icon: FiSmartphone,
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Landing Pages",
    description: "High-converting landing pages designed to capture attention and drive business growth.",
    icon: FiMonitor,
    color: "from-green-500/20 to-emerald-500/20",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            My <span className="text-gradient">Expertise</span>
          </motion.h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            I offer a wide range of services to help you build and scale your digital presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`} />
              <div className="glass p-8 rounded-3xl border-border/50 h-full flex flex-col items-start gap-6 hover:border-primary/50 transition-colors relative z-10">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <service.icon size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">{service.description}</p>
                </div>
                
                <div className="mt-auto pt-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    className="h-[2px] bg-gradient-to-r from-primary to-transparent"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
