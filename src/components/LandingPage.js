"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSlide } from "./SlideContext";

// Animated floating star component
function FloatingStar({ delay, x, y, size, color, duration }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0, 1.2, 1, 0.5],
        rotate: [0, 180, 360],
        y: [0, -40, -80],
      }}
      transition={{
        duration: duration || 4,
        delay: delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ left: x, top: y }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </motion.div>
  );
}

export default function LandingPage() {
  const [showContent, setShowContent] = useState(false);
  const { goToSlideById } = useSlide();

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleGoToPortfolio = () => {
    goToSlideById("home");
  };

  // Deterministic stars for background (avoids hydration mismatch)
  const stars = [
    { id: 0, x: "12%", y: "15%", size: 14, color: "#e60012", delay: 0.2, duration: 4.2 },
    { id: 1, x: "85%", y: "22%", size: 18, color: "#ffffff", delay: 1.1, duration: 5.1 },
    { id: 2, x: "28%", y: "78%", size: 12, color: "#000000", delay: 0.8, duration: 3.8 },
    { id: 3, x: "92%", y: "65%", size: 20, color: "#e60012", delay: 2.3, duration: 4.6 },
    { id: 4, x: "7%", y: "60%", size: 16, color: "#ffffff", delay: 1.7, duration: 3.5 },
    { id: 5, x: "50%", y: "10%", size: 15, color: "#000000", delay: 0.5, duration: 4.8 },
    { id: 6, x: "75%", y: "85%", size: 22, color: "#e60012", delay: 2.0, duration: 5.5 },
    { id: 7, x: "35%", y: "30%", size: 10, color: "#ffffff", delay: 1.4, duration: 3.2 },
    { id: 8, x: "65%", y: "40%", size: 13, color: "#000000", delay: 2.7, duration: 4.0 },
    { id: 9, x: "18%", y: "90%", size: 17, color: "#e60012", delay: 0.9, duration: 5.0 },
    { id: 10, x: "82%", y: "8%", size: 11, color: "#ffffff", delay: 3.1, duration: 3.9 },
    { id: 11, x: "42%", y: "92%", size: 19, color: "#000000", delay: 1.8, duration: 4.4 },
    { id: 12, x: "94%", y: "42%", size: 14, color: "#e60012", delay: 2.5, duration: 4.7 },
    { id: 13, x: "5%", y: "35%", size: 12, color: "#ffffff", delay: 0.6, duration: 3.6 },
    { id: 14, x: "60%", y: "75%", size: 16, color: "#e60012", delay: 1.9, duration: 5.2 },
  ];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      {/* ── DEEP BLACK BASE WITH RED VIGNETTE ── */}
      <div className="absolute inset-0 bg-[#0a0a0c]" />

      {/* ── DIAGONAL SPEED LINES (Persona 5 Signature) ── */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-35deg, transparent, transparent 20px, rgba(230,0,18,0.3) 20px, rgba(230,0,18,0.3) 22px)",
        }}
      />

      {/* ── HALFTONE DOT PATTERN OVERLAY ── */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #000000 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* ── CONCENTRIC STAR BURST TOP-LEFT ── */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] opacity-15 pointer-events-none">
        <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[250, 200, 150, 100, 50].map((r, i) => (
            <polygon
              key={i}
              points={Array.from({ length: 10 }, (_, j) => {
                const angle = (j * 36 - 90) * (Math.PI / 180);
                const radius = j % 2 === 0 ? r : r * 0.45;
                const px = (250 + radius * Math.cos(angle)).toFixed(2);
                const py = (250 + radius * Math.sin(angle)).toFixed(2);
                return `${px},${py}`;
              }).join(" ")}
              fill={i % 2 === 0 ? "#ffffff" : "#0a0a0c"}
              stroke={i % 2 === 0 ? "#0a0a0c" : "#ffffff"}
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      {/* ── CONCENTRIC STAR BURST BOTTOM-RIGHT ── */}
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] opacity-12 pointer-events-none">
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[300, 240, 180, 120, 60].map((r, i) => (
            <polygon
              key={i}
              points={Array.from({ length: 10 }, (_, j) => {
                const angle = (j * 36 - 90 + 18) * (Math.PI / 180);
                const radius = j % 2 === 0 ? r : r * 0.45;
                const px = (300 + radius * Math.cos(angle)).toFixed(2);
                const py = (300 + radius * Math.sin(angle)).toFixed(2);
                return `${px},${py}`;
              }).join(" ")}
              fill={i % 2 === 0 ? "#ffffff" : "#0a0a0c"}
              stroke={i % 2 === 0 ? "#0a0a0c" : "#ffffff"}
              strokeWidth="2.5"
            />
          ))}
        </svg>
      </div>

      {/* ── RED GLOW VIGNETTE ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(230,0,18,0.15) 0%, transparent 70%)",
        }}
      />

      {/* ── FLOATING ANIMATED STARS ── */}
      {stars.map((star) => (
        <FloatingStar
          key={star.id}
          x={star.x}
          y={star.y}
          size={star.size}
          color={star.color}
          delay={star.delay}
          duration={star.duration}
        />
      ))}

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        {/* Top calling card badge */}
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.8 }}
          animate={showContent ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-black text-[#ffe600] -skew-x-12 border-2 border-white shadow-[4px_4px_0px_#e60012,7px_7px_0px_#000]">
            <span className="skew-x-12 text-xs sm:text-sm font-black tracking-[0.2em] uppercase font-p5">
              ★ PHANTOM THIEF PORTFOLIO ★
            </span>
          </div>
        </motion.div>

        {/* ── THE CUTOUT TITLE: TEST PORTOFOLIO ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={showContent ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          {/* Big P5 cutout letters — TEST */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-4">
            {"TEST".split("").map((char, idx) => (
              <motion.div
                key={`test-${idx}`}
                initial={{ opacity: 0, y: 40, rotate: -15 }}
                animate={showContent ? { opacity: 1, y: 0, rotate: [-6, 4, -3, 5][idx] } : {}}
                transition={{ duration: 0.5, delay: 0.6 + idx * 0.08 }}
                whileHover={{ scale: 1.2, rotate: 0 }}
                className="p5-cutout-tile text-4xl sm:text-6xl md:text-8xl font-black cursor-pointer"
              >
                <span>{char}</span>
              </motion.div>
            ))}
          </div>

          {/* Big P5 cutout letters — PORTOFOLIO */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3">
            {"PORTOFOLIO".split("").map((char, idx) => {
              const rotations = [-5, 3, -6, 4, -3, 5, -4, 6, -5, 3];
              const yOffsets = ["-translate-y-1", "translate-y-1", "-translate-y-2", "translate-y-0.5", "-translate-y-1", "translate-y-1.5", "-translate-y-0.5", "translate-y-1", "-translate-y-1.5", "translate-y-0.5"];
              const tileStyle =
                idx % 3 === 0
                  ? "p5-cutout-tile"
                  : idx % 3 === 1
                  ? "p5-cutout-tile p5-cutout-tile-white"
                  : "p5-cutout-tile p5-cutout-tile-red";
              return (
                <motion.div
                  key={`porto-${idx}`}
                  initial={{ opacity: 0, y: 50, rotate: -20 }}
                  animate={
                    showContent
                      ? { opacity: 1, y: 0, rotate: rotations[idx] }
                      : {}
                  }
                  transition={{ duration: 0.5, delay: 0.9 + idx * 0.06 }}
                  whileHover={{ scale: 1.2, rotate: 0 }}
                  className={`${tileStyle} text-3xl sm:text-5xl md:text-7xl font-black cursor-pointer ${yOffsets[idx]}`}
                >
                  <span>{char}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Jagged Lightning Banner subtitle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={showContent ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mb-10"
        >
          <div className="p5-lightning-banner text-base sm:text-xl font-black">
            <span>★ KIDOSKIEE — AMV EDITOR & MOTION DESIGNER ★</span>
          </div>
        </motion.div>

        {/* ── GO TO PORTFOLIO BUTTON ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={showContent ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          <button
            onClick={handleGoToPortfolio}
            className="p5-btn text-lg sm:text-2xl px-10 py-4 group"
            id="go-to-portfolio-btn"
          >
            <span className="flex items-center gap-3">
              GO TO PORTFOLIO
              <motion.span
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                ➔
              </motion.span>
            </span>
          </button>
        </motion.div>

        {/* Hint text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={showContent ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 2.2 }}
          className="mt-8 text-white/40 text-[10px] font-mono tracking-[0.2em] uppercase"
        >
          PRESS ENTER OR CLICK TO CONTINUE
        </motion.p>
      </div>

      {/* ── BOTTOM TORN PAPER EDGE ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <div className="p5-torn-bottom opacity-80" />
      </div>
    </div>
  );
}
