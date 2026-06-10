"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

export default function Hero({ scrollYProgress }) {
  const heroRef = useRef(null);
  
  return (
    <section 
      id="home" 
      ref={heroRef} 
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      <div className="max-w-[1000px] w-full mx-auto px-6 flex flex-col items-center text-center z-10 pt-32 pb-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium tracking-wide backdrop-blur-md mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
          <span className="text-white/80">Video Editor & Motion Designer</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
        >
          Hello! I&apos;m <span className="text-white">KIDOSKIEE</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-white/60 max-w-xl text-base sm:text-lg leading-relaxed mb-10"
        >
          I just like making casual Anime Music Videos and messing around with edits for fun in my free time. Let&apos;s create something amazing.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a 
            href="#works" 
            className="w-full sm:w-auto px-8 py-3.5 bg-white/10 border border-white/10 text-white rounded-full font-bold text-sm backdrop-blur-md hover:bg-white/20 transition-all duration-300"
          >
            View My Works
          </a>
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-black rounded-full font-bold text-sm shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 transition-all duration-300"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Floating tech nodes mimicking the screenshot UI */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute inset-0 pointer-events-none hidden md:block"
        >
          {/* Top Left: AMV */}
          <div className="absolute top-[25%] left-[10%] flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center relative shadow-[0_0_20px_rgba(6,182,212,0.2)]">
              <div className="w-2 h-2 rounded-full bg-accent-secondary" />
              <div className="absolute top-1/2 left-full w-24 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-sm font-semibold tracking-wide flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-white/50" /> AMV
              </span>
              <span className="text-white/40 text-xs font-mono pl-3">99.9%</span>
            </div>
          </div>
          
          {/* Bottom Left: GFX */}
          <div className="absolute bottom-[30%] left-[15%] flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center relative shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              <div className="w-2 h-2 rounded-full bg-accent-primary" />
              <div className="absolute top-1/2 left-full w-16 h-[1px] bg-gradient-to-r from-white/20 to-transparent transform rotate-12 origin-left" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white text-sm font-semibold tracking-wide flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-white/50" /> GFX
              </span>
              <span className="text-white/40 text-xs font-mono pl-3">85.0%</span>
            </div>
          </div>

          {/* Top Right: VFX */}
          <div className="absolute top-[30%] right-[12%] flex items-center gap-4 flex-row-reverse">
            <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center relative shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              <div className="w-2 h-2 rounded-full bg-white/80" />
              <div className="absolute top-1/2 right-full w-20 h-[1px] bg-gradient-to-l from-white/20 to-transparent" />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white text-sm font-semibold tracking-wide flex items-center justify-end gap-2">
                VFX <span className="w-1 h-1 rounded-full bg-white/50" />
              </span>
              <span className="text-white/40 text-xs font-mono pr-3">90.5%</span>
            </div>
          </div>

          {/* Bottom Right: Motion */}
          <div className="absolute bottom-[25%] right-[20%] flex items-center gap-4 flex-row-reverse">
            <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center relative shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              <div className="w-2 h-2 rounded-full bg-accent-primary" />
              <div className="absolute top-1/2 right-full w-16 h-[1px] bg-gradient-to-l from-white/20 to-transparent transform -rotate-12 origin-right" />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white text-sm font-semibold tracking-wide flex items-center justify-end gap-2">
                Motion <span className="w-1 h-1 rounded-full bg-white/50" />
              </span>
              <span className="text-white/40 text-xs font-mono pr-3">95.0%</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
