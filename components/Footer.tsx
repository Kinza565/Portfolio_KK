"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-bold tracking-tighter">
            <span className="text-gradient">KK.</span>
          </div>
          
          <p className="text-foreground/60 text-sm">
            © {new Date().getFullYear()} Kinza Khan. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FiArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
