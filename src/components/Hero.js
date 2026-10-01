"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useSlide } from "./SlideContext";

const menuItems = [
  { label: "SKILL", slideId: "skills", code: "01" },
  { label: "PROJECT", slideId: "works", code: "02" },
  { label: "ABOUT", slideId: "journey", code: "03" },
  { label: "SOCIAL / CONTACT", slideId: "contact", code: "04" },
];

export default function Hero() {
  const { goToSlideById } = useSlide();
  const [hoveredIdx, setHoveredIdx] = useState(0);

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden">
      {/* ── BACKGROUND: FULL RED ZONE WITH HALFTONE ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#c5000d] via-[#e60012] to-[#8f000b] z-0">
        {/* Halftone dots */}
        <div className="absolute inset-0 p5-halftone-heavy opacity-30" />
        {/* Diagonal speed lines */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-35deg, transparent, transparent 18px, rgba(0,0,0,0.35) 18px, rgba(0,0,0,0.35) 36px)",
          }}
        />
      </div>

      {/* ── TOP BAR ── */}
      <div className="relative z-30 flex items-center justify-between px-6 sm:px-10 py-4 bg-black/60 border-b-2 border-white/20">
        <div className="flex items-center gap-2">
          <span className="bg-[#e60012] text-white text-[10px] font-black px-2 py-0.5 -skew-x-12 tracking-widest uppercase border border-black shadow-[2px_2px_0px_#000] font-p5">
            P5
          </span>
          <span className="font-black text-sm sm:text-lg tracking-widest text-white uppercase font-p5">
            PORTFOLIO // KIDOSKIEE
          </span>
        </div>
        <span className="text-white/60 text-xs font-mono tracking-wider uppercase hidden sm:block">
          AMV EDITOR · MOTION DESIGNER
        </span>
      </div>

      {/* ── MAIN CONTENT AREA ── */}
      <div className="relative z-20 flex-1 flex flex-col lg:flex-row items-stretch">
        {/* ── LEFT SIDE: Name + Menu ── */}
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-14 py-10 relative z-10">
          {/* Take a look subtitle */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-2"
          >
            <span className="text-white/70 text-xs sm:text-sm font-black tracking-[0.2em] uppercase font-p5">
              TAKE A LOOK AT MY WORK
            </span>
          </motion.div>

          {/* ── NAME: KIDOSKIEE in cutout tiles ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4"
          >
            {"KIDOSKIEE".split("").map((char, idx) => {
              const rotations = [-5, 3, -4, 6, -3, 5, -6, 3, -5];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20, rotate: -15 }}
                  animate={{ opacity: 1, y: 0, rotate: rotations[idx] }}
                  transition={{ duration: 0.4, delay: 0.3 + idx * 0.04 }}
                  className="p5-cutout-tile text-3xl sm:text-5xl md:text-6xl font-black"
                >
                  <span>{char}</span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* ── BIO TEXT BOX ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="max-w-md mb-10 p-3 bg-black/80 border-l-4 border-white"
          >
            <p className="text-white/90 text-xs sm:text-sm font-medium leading-relaxed">
              AMV Editor & Motion Designer. Crafting cinematic Anime Music Videos with high-octane transitions, rhythmic sync edits, and visual storytelling. <span className="text-[#ffe600] font-black">TAKE YOUR TIME</span> to explore.
            </p>
          </motion.div>

          {/* ── PERSONA 5 VERTICAL MENU ── */}
          <div className="flex flex-col gap-2 sm:gap-3">
            {menuItems.map((item, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <motion.button
                  key={item.slideId}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + idx * 0.1 }}
                  onClick={() => goToSlideById(item.slideId)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="group relative flex items-center cursor-pointer text-left"
                >
                  {/* Selection Arrow */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      x: isHovered ? 0 : -10,
                      scale: isHovered ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.15 }}
                    className="mr-3 flex-shrink-0"
                  >
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[16px] border-l-white drop-shadow-[2px_2px_0px_#000]" />
                  </motion.div>

                  {/* Menu Item Label */}
                  <div
                    className={`relative inline-block transition-all duration-150 ${
                      isHovered ? "translate-x-2" : "translate-x-0"
                    }`}
                  >
                    {/* Black offset shadow */}
                    <div
                      className={`absolute inset-0 bg-black translate-x-1 translate-y-1 transition-all duration-150 ${
                        isHovered ? "translate-x-2 translate-y-2" : ""
                      }`}
                      style={{
                        clipPath: "polygon(0% 10%, 3% 0%, 100% 0%, 97% 50%, 100% 90%, 96% 100%, 0% 100%, 4% 55%)",
                      }}
                    />

                    {/* Main label block */}
                    <div
                      className={`relative px-5 sm:px-8 py-2 sm:py-3 font-black text-2xl sm:text-4xl md:text-5xl uppercase tracking-wider font-p5 transition-all duration-150 border-2 ${
                        isHovered
                          ? "bg-white text-black border-black shadow-[4px_4px_0px_#e60012]"
                          : "bg-black/70 text-white border-white/40 shadow-[3px_3px_0px_#000]"
                      }`}
                      style={{
                        clipPath: "polygon(0% 10%, 3% 0%, 100% 0%, 97% 50%, 100% 90%, 96% 100%, 0% 100%, 4% 55%)",
                      }}
                    >
                      {item.label}
                    </div>
                  </div>

                  {/* Hover star indicator */}
                  <motion.span
                    initial={false}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      scale: isHovered ? 1 : 0,
                      rotate: isHovered ? 0 : -180,
                    }}
                    transition={{ duration: 0.2 }}
                    className="ml-4 text-[#ffe600] text-2xl sm:text-3xl"
                  >
                    ★
                  </motion.span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT SIDE: Joker Silhouette / Character Art ── */}
        <div className="hidden lg:flex flex-1 items-end justify-end relative overflow-hidden">
          {/* Concentric star pattern background */}
          <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
            <svg viewBox="0 0 600 600" fill="none" className="absolute -top-20 -right-20 w-[700px] h-[700px]">
              {[280, 230, 180, 130, 80, 40].map((r, i) => (
                <polygon
                  key={i}
                  points={Array.from({ length: 10 }, (_, j) => {
                    const angle = (j * 36 - 90) * (Math.PI / 180);
                    const radius = j % 2 === 0 ? r : r * 0.45;
                    return `${300 + radius * Math.cos(angle)},${300 + radius * Math.sin(angle)}`;
                  }).join(" ")}
                  fill={i % 2 === 0 ? "#ffffff" : "#0a0a0c"}
                  stroke={i % 2 === 0 ? "#0a0a0c" : "#ffffff"}
                  strokeWidth="3"
                />
              ))}
            </svg>
          </div>

          {/* Halftone pattern on the right */}
          <div
            className="absolute right-0 top-0 w-3/4 h-full opacity-40 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #000000 2.5px, transparent 2.5px)",
              backgroundSize: "10px 10px",
            }}
          />

          {/* Profile image / Joker character area */}
          <div className="relative z-10 w-full h-full flex items-end justify-center">
            <img
              src="/profile2.png"
              alt="KID"
              className="max-h-[85vh] w-auto object-contain drop-shadow-[0_0_40px_rgba(0,0,0,0.8)]"
              style={{ filter: "contrast(1.2) brightness(1.1)" }}
              onError={(e) => {
                // Fallback: hide if no profile2 image
                e.target.style.display = "none";
              }}
            />
          </div>
        </div>
      </div>

      {/* ── BOTTOM HUD BAR ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="relative z-30 flex items-center justify-between px-6 sm:px-10 py-3 bg-black/80 border-t-2 border-white/20"
      >
        {/* Navigation hints */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-1.5">
            <span className="bg-white text-black text-[10px] font-black px-2 py-0.5 border border-black font-mono">
              ↕
            </span>
            <span className="text-white/70 text-[10px] sm:text-xs font-black tracking-wider uppercase font-p5">
              SELECT
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="bg-[#e60012] text-white text-[10px] font-black px-2 py-0.5 border border-black font-mono">
              ENTER
            </span>
            <span className="text-white/70 text-[10px] sm:text-xs font-black tracking-wider uppercase font-p5">
              CONFIRM
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="bg-white/20 text-white text-[10px] font-black px-2 py-0.5 border border-white/40 font-mono">
              ESC
            </span>
            <span className="text-white/70 text-[10px] sm:text-xs font-black tracking-wider uppercase font-p5">
              BACK
            </span>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ffe600] animate-pulse" />
          <span className="text-white/50 text-[10px] sm:text-xs font-mono tracking-wider uppercase">
            TAKE YOUR TIME
          </span>
        </div>
      </motion.div>
    </div>
  );
}
