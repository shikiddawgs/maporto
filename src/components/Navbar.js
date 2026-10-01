"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useSlide, SLIDES } from "./SlideContext";

// Nav links (skip landing slide)
const navLinks = SLIDES.slice(1).map((s) => ({
  label: s.label,
  slideId: s.id,
  code: s.code,
}));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentSlide, goToSlideById } = useSlide();

  // Get active label from current slide
  const activeSlideData = SLIDES[currentSlide];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (slideId) => {
    goToSlideById(slideId);
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-4"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between pointer-events-auto">

        {/* ── Left: Persona 5 Phantom Badge & Profile ── */}
        <div className="flex-1 flex items-center justify-start">
          <div className="relative flex items-center group/profile py-2">
            <button
              onClick={() => handleNavClick("landing")}
              className="flex items-center gap-3 relative z-10 group cursor-pointer"
            >
              {/* Slanted Avatar Frame */}
              <div className="relative">
                <div className="absolute inset-0 bg-[#e60012] -skew-x-12 translate-x-1 translate-y-1 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform" />
                <div className="w-11 h-11 bg-black border-2 border-white -skew-x-12 overflow-hidden relative shadow-[4px_4px_0px_#000000]">
                  <img
                    src="/profile.png"
                    alt="KID"
                    className="w-full h-full object-cover skew-x-12 scale-110"
                  />
                </div>
              </div>

              {/* Title & Calling Card Callout */}
              <div className="flex flex-col leading-none">
                <div className="flex items-center gap-1.5">
                  <span className="bg-[#e60012] text-white text-[10px] font-black px-1.5 py-0.5 -skew-x-12 tracking-widest uppercase border border-black shadow-[2px_2px_0px_#000]">
                    P5
                  </span>
                  <span
                    className="font-black text-2xl tracking-wider text-white italic drop-shadow-[2px_2px_0px_#e60012] transition-colors group-hover:text-[#ffe600] font-p5"
                  >
                    KIDOSKIEE
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#ff4d5a] uppercase font-bold pl-0.5">
                  PHANTOM THIEF ★
                </span>
              </div>
            </button>

            {/* Admin shortcut */}
            <div className="ml-3">
              <a
                href="/admin-portal"
                className="inline-flex items-center justify-center w-7 h-7 bg-black text-[#ffe600] border border-[#e60012] -skew-x-12 hover:bg-[#e60012] hover:text-white hover:scale-110 transition-all shadow-[2px_2px_0px_#000]"
                title="Meta-Nav Admin Portal"
              >
                <span className="text-[11px] font-black skew-x-12">◈</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── Center: Persona 5 Slanted Ribbon Nav ── */}
        <nav
          className={`hidden md:flex items-center px-3 py-1.5 -skew-x-12 transition-all duration-300 ${
            scrolled
              ? "bg-[#0c0c0e]/95 border-2 border-[#e60012] shadow-[6px_6px_0px_#000000]"
              : "bg-[#141419]/90 border-2 border-white/40 shadow-[4px_4px_0px_#e60012]"
          }`}
        >
          <div className="flex items-center space-x-1 skew-x-12">
            {navLinks.map((link) => {
              const isActive = activeSlideData?.id === link.slideId;
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.slideId)}
                  className={`relative px-3.5 py-1.5 text-sm font-bold uppercase tracking-wider transition-all duration-150 font-p5 cursor-pointer ${
                    isActive
                      ? "text-black bg-[#ffe600] -skew-x-12 shadow-[3px_3px_0px_#e60012] border border-black font-black"
                      : "text-white/80 hover:text-white hover:bg-[#e60012]/30 hover:-skew-x-12"
                  }`}
                  style={{ fontSize: "1.25rem" }}
                >
                  <span className={isActive ? "skew-x-12 inline-flex items-center gap-1" : "inline-flex items-center gap-1"}>
                    {isActive && <span className="text-[#e60012] text-xs">★</span>}
                    {link.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* ── Right: Calling Card Status & Mobile Burger ── */}
        <div className="flex-1 flex items-center justify-end gap-3">
          {/* Persona "Take Your Time" HUD Tag */}
          <div className="hidden lg:flex items-center gap-2 bg-black px-3 py-1 -skew-x-12 border border-[#e60012] shadow-[3px_3px_0px_#ffffff]">
            <span className="w-2 h-2 rounded-full bg-[#ffe600] animate-ping" />
            <span
              className="text-xs font-black text-white tracking-widest skew-x-12 uppercase font-p5"
            >
              TAKE YOUR TIME
            </span>
          </div>

          {/* Mobile Burger */}
          <div className="md:hidden flex items-center">
            <button
              className="w-10 h-10 flex items-center justify-center bg-[#e60012] text-white border-2 border-black -skew-x-12 shadow-[3px_3px_0px_#ffffff] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <div className="skew-x-12">
                {menuOpen ? <X size={22} className="stroke-[3]" /> : <Menu size={22} className="stroke-[3]" />}
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Menu Persona 5 Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-3 p-4 bg-[#0e0e12] border-3 border-[#e60012] shadow-[8px_8px_0px_#000000] pointer-events-auto relative overflow-hidden"
          >
            {/* Top red header ribbon */}
            <div className="bg-[#e60012] text-black px-3 py-1 -skew-x-12 font-black text-sm uppercase tracking-wider mb-4 inline-block border border-black shadow-[2px_2px_0px_#fff]">
              <span className="skew-x-12 inline-block">PHANTOM THIEVES MENU</span>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.slideId)}
                  className={`flex items-center justify-between px-4 py-2.5 text-base font-bold uppercase transition-all -skew-x-12 border cursor-pointer ${
                    activeSlideData?.id === link.slideId
                      ? "bg-[#ffe600] text-black border-black shadow-[4px_4px_0px_#e60012]"
                      : "bg-[#181820] text-white border-white/20 hover:bg-[#e60012] hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", fontSize: "1.3rem" }}
                >
                  <span className="skew-x-12 flex items-center gap-2">
                    <span className="text-[#e60012] font-mono text-xs">#{link.code}</span>
                    {link.label}
                  </span>
                  <span className="skew-x-12 text-xs">➔</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
