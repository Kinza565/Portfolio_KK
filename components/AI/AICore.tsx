"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";

const RoboticAssistant = ({ mouseX, mouseY, glitch }: { mouseX: any, mouseY: any, glitch: boolean }) => {
  // Parallax transforms for the robot's parts
  const headRotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const headRotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
  const eyeMoveX = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);
  const eyeMoveY = useTransform(mouseY, [-0.5, 0.5], [-3, 3]);
  const bodyTranslateX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const bodyTranslateY = useTransform(mouseY, [-0.5, 0.5], [-5, 5]);

  return (
    <motion.div
      style={{
        x: bodyTranslateX,
        y: bodyTranslateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative w-48 h-64 md:w-64 md:h-80 flex flex-col items-center justify-center transition-all duration-300 ${glitch ? "skew-x-6 blur-[1px] opacity-70" : ""}`}
    >
      {/* --- ROBOT HEAD --- */}
      <motion.div
        style={{
          rotateX: headRotateX,
          rotateY: headRotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-20"
      >
        {/* Helmet / Head Shell */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-[3rem] bg-gradient-to-b from-primary/20 via-primary/5 to-black/40 backdrop-blur-xl border border-white/20 shadow-[0_0_50px_rgba(var(--primary-rgb),0.2)] overflow-hidden">
          {/* Internal Wiring/Circuit Effect */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px]" />
          
          {/* Visor Area */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-12 bg-black/60 flex items-center justify-center gap-8 overflow-hidden">
            {/* Cyber Eyes */}
            <motion.div
              style={{ x: eyeMoveX, y: eyeMoveY }}
              className="flex gap-10"
            >
              {[1, 2].map((i) => (
                <div key={i} className="relative">
                  {/* Outer Glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-[-10px] bg-cyan-400/20 blur-lg rounded-full"
                  />
                  {/* Eye Line */}
                  <motion.div
                    animate={{
                      scaleY: [1, 0.1, 1], // Blink effect
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      times: [0, 0.05, 0.1],
                      delay: i * 0.5
                    }}
                    className="w-8 h-1 md:w-10 md:h-1.5 bg-cyan-400 shadow-[0_0_15px_#22d3ee] rounded-full"
                  />
                </div>
              ))}
            </motion.div>

            {/* Scanning Line Effect */}
            <motion.div
              animate={{ x: [-100, 200] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute w-20 h-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent skew-x-12"
            />
          </div>
          
          {/* Reflective Highlights */}
          <div className="absolute top-2 left-8 w-1/2 h-1/2 bg-white/10 rounded-full blur-2xl -rotate-45" />
        </div>

        {/* Side Antennas / Tech Ears */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-6 h-12 bg-primary/20 backdrop-blur-md border border-white/10 rounded-l-full" />
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-12 bg-primary/20 backdrop-blur-md border border-white/10 rounded-r-full" />
      </motion.div>

      {/* --- ROBOT BODY --- */}
      <motion.div
        animate={{
          y: [0, -10, 0], // Floating animation
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative mt-2 z-10"
      >
        {/* Neck Connection */}
        <div className="w-8 h-4 bg-primary/30 border-x border-white/10 mx-auto" />
        
        {/* Torso / Core */}
        <div className="relative w-24 h-28 md:w-32 md:h-36 rounded-t-[2rem] rounded-b-[4rem] bg-gradient-to-b from-primary/10 to-black/60 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden">
          {/* Internal Energy Heart */}
          <motion.div
            animate={{
              scale: [0.8, 1.2, 0.8],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-cyan-400/20 blur-2xl"
          />
          <div className="w-8 h-8 rounded-full border border-cyan-400/50 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-full h-full border-t-2 border-cyan-400 rounded-full"
            />
          </div>
          
          {/* Holographic Chest UI */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
            {[1, 2, 3, 4].map(i => (
              <motion.div
                key={i}
                animate={{ height: [4, 12, 4] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                className="w-1 bg-cyan-400/40 rounded-full"
              />
            ))}
          </div>
        </div>

        {/* Floating Shoulders */}
        <motion.div animate={{ rotate: 5 }} className="absolute -left-12 top-4 w-10 h-6 bg-primary/20 border border-white/10 rounded-full blur-[1px]" />
        <motion.div animate={{ rotate: -5 }} className="absolute -right-12 top-4 w-10 h-6 bg-primary/20 border border-white/10 rounded-full blur-[1px]" />
      </motion.div>

      {/* --- HOLOGRAPHIC RINGS (Center of the Being) --- */}
      <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ rotate: { duration: 15, repeat: Infinity, ease: "linear" }, scale: { duration: 5, repeat: Infinity } }}
          className="w-[120%] h-[120%] border border-cyan-400/10 rounded-full border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[140%] h-[140%] border border-primary/5 rounded-full border-dashed"
        />
      </div>
    </motion.div>
  );
};

const AICore = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [glitch, setGlitch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  const bootSequence = useMemo(() => [
    "LOG: Awakening Neural Matrix...",
    "SYS: Syncing Synaptic Nodes...",
    "NET: Protocol SECURE-X established.",
    "AI: Robot Identity Active.",
    "INF: Initializing JARVIS Protocol...",
    "SUCCESS: Assistant ONLINE."
  ], []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < bootSequence.length) {
        setBootLogs(prev => [...prev, bootSequence[logIndex]]);
        logIndex++;
      }
    }, 500);

    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(logInterval);
          setTimeout(() => setIsInitialized(true), 800);
          return 100;
        }
        return prev + 1;
      });
    }, 25);

    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.94) {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 120);
      }
    }, 2500);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(progressInterval);
      clearInterval(logInterval);
      clearInterval(glitchInterval);
    };
  }, [bootSequence, mouseX, mouseY]);

  return (
    <div className="relative w-full h-[550px] md:h-[700px] flex items-center justify-center pointer-events-none select-none overflow-hidden rounded-[2rem] md:rounded-[4rem]">
      {/* Futuristic Background */}
      <div className="absolute inset-0 bg-[#020205] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:30px_30px] md:bg-[size:40px_40px]" />
        {/* Dynamic Glow Spots */}
        <motion.div
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.2, 1] 
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full"
        />
      </div>

      <AnimatePresence mode="wait">
        {!isInitialized ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
            className="z-10 flex flex-col items-center gap-6 md:gap-8 px-6"
          >
            {/* Cyber Terminal */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-[300px] md:max-w-md bg-black/80 backdrop-blur-2xl border border-white/10 p-5 md:p-8 rounded-[2rem] font-mono text-[9px] md:text-[11px] text-cyan-400/80 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="flex gap-2 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
              </div>
              <div className="space-y-2 min-h-[140px]">
                {bootLogs.map((log, i) => (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={i}
                    className={i === bootLogs.length - 1 ? "text-white" : ""}
                  >
                    <span className="text-primary mr-3 tracking-tighter">[{new Date().toLocaleTimeString([], {hour12: false})}]</span>
                    {log}
                  </motion.div>
                ))}
                <motion.div
                  animate={{ opacity: [0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-2 h-4 bg-cyan-400 inline-block align-middle"
                />
              </div>
            </motion.div>

            <div className="relative w-64 md:w-80 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${loadingProgress}%` }}
                className="h-full bg-gradient-to-r from-primary via-cyan-400 to-purple-500 shadow-[0_0_20px_rgba(var(--primary-rgb),0.8)]"
              />
            </div>
            
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[10px] font-mono uppercase tracking-[0.5em] text-white/40"
            >
              Syncing Identity: {loadingProgress}%
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="robot-assistant"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(30px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative perspective-1000"
          >
            {/* Radial HUD Elements */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full opacity-10"
                style={{
                  background: "conic-gradient(from 0deg, transparent 0deg, rgba(var(--primary-rgb), 0.5) 30deg, transparent 60deg)"
                }}
              />
            </div>

            {/* The Animated Robot AI Character */}
            <RoboticAssistant mouseX={mouseX} mouseY={mouseY} glitch={glitch} />

            {/* Orbiting Skill Data Tags */}
            {[
              { text: "CORE_AI", x: -160, y: -120, delay: 0 },
              { text: "UX_SYNAPSE", x: 160, y: 120, delay: 1 },
              { text: "REACT_DRIVE", x: -140, y: 100, delay: 2 },
              { text: "NEXT_GEN", x: 140, y: -100, delay: 3 },
            ].map((tag, idx) => (
              <motion.div
                key={tag.text}
                animate={{
                  y: [tag.y, tag.y - 15, tag.y],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 5 + idx,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: tag.delay
                }}
                className="absolute text-[8px] md:text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-400/5 px-3 py-1 border border-cyan-400/20 rounded-md backdrop-blur-sm"
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${tag.x}px), calc(-50% + ${tag.y}px))`
                }}
              >
                {tag.text}
              </motion.div>
            ))}

            {/* Assistant Metadata Footer */}
            <div className="absolute -bottom-24 md:-bottom-32 left-1/2 -translate-x-1/2 w-full flex flex-col items-center gap-4">
               <motion.div 
                 animate={{ opacity: [0.4, 1, 0.4] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="flex items-center gap-4 font-mono text-[7px] md:text-[9px] text-primary/60 tracking-[0.3em] uppercase"
               >
                 <span>Neural Link: 98.4%</span>
                 <div className="w-1 h-1 rounded-full bg-green-500" />
                 <span>Latency: 12ms</span>
               </motion.div>
               <h3 className="text-white/80 font-mono text-[10px] md:text-xs tracking-[1em] uppercase bg-white/5 px-6 py-2 rounded-full border border-white/5 backdrop-blur-md">
                 Kinza Assistant V2.0
               </h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AICore;
