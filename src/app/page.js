"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlideProvider, useSlide, SLIDES } from "@/components/SlideContext";
import CanvasBackground from "@/components/CanvasBackground";
import LandingPage from "@/components/LandingPage";
import Hero from "@/components/Hero";
import AboutSkills from "@/components/AboutSkills";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import AboutTimeline from "@/components/AboutTimeline";
import MusicPlayer from "@/components/MusicPlayer";

// ── Persona 5 Slide Transition Variants ──
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    skewX: direction > 0 ? -8 : 8,
    scale: 0.92,
  }),
  center: {
    x: 0,
    opacity: 1,
    skewX: 0,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    skewX: direction > 0 ? 8 : -8,
    scale: 0.92,
  }),
};

const slideTransition = {
  type: "tween",
  duration: 0.55,
  ease: [0.76, 0, 0.24, 1],
};

// ── BACK Button Component ──
function BackButton() {
  const { currentSlide, goToSlideById } = useSlide();

  // Don't show on landing (slide 0)
  if (currentSlide === 0) return null;

  const handleBack = () => {
    if (currentSlide === 1) {
      goToSlideById("landing");
    } else {
      goToSlideById("home");
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      onClick={handleBack}
      className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-2 bg-black border-2 border-white -skew-x-12 shadow-[4px_4px_0px_#e60012] hover:bg-[#e60012] hover:border-black hover:shadow-[4px_4px_0px_#fff] transition-all duration-200 cursor-pointer group"
      id="p5-back-button"
    >
      <span className="skew-x-12 flex items-center gap-2 font-black text-sm sm:text-base tracking-wider uppercase font-p5 text-white">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        {currentSlide === 1 ? "TITLE" : "BACK"}
      </span>
    </motion.button>
  );
}

// ── Red slash transition overlay ──
function TransitionOverlay({ isTransitioning }) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Diagonal red slash wipe */}
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
            animate={{
              clipPath: [
                "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
                "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                "polygon(0 0, 0 0, 0 100%, 0 100%)",
              ],
            }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            style={{ background: "#e60012" }}
          />

          {/* Black border accent */}
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: "polygon(105% 0, 105% 0, 105% 100%, 105% 100%)" }}
            animate={{
              clipPath: [
                "polygon(105% 0, 105% 0, 105% 100%, 105% 100%)",
                "polygon(-5% 0, 105% 0, 105% 100%, -5% 100%)",
                "polygon(-5% 0, -5% 0, -5% 100%, -5% 100%)",
              ],
            }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
            style={{ background: "#000000" }}
          />

          {/* Center star flash */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0, rotate: -180 }}
            animate={{ scale: [0, 2, 0], opacity: [0, 1, 0], rotate: [0, 360] }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <svg width="80" height="80" viewBox="0 0 24 24" fill="#ffe600">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Slide content renderer ──
function SlideContent() {
  const { currentSlide, direction, isTransitioning, nextSlide, prevSlide, goToSlideById } = useSlide();

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "Escape") {
        e.preventDefault();
        // ESC goes back to home from any slide, or to landing from home
        if (currentSlide > 1) {
          goToSlideById("home");
        } else if (currentSlide === 1) {
          goToSlideById("landing");
        }
      } else if (e.key === "Enter") {
        // Enter on landing goes to home
        if (currentSlide === 0) {
          goToSlideById("home");
        }
      }
    },
    [nextSlide, prevSlide, currentSlide, goToSlideById]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const renderSlide = () => {
    switch (SLIDES[currentSlide].id) {
      case "landing":
        return <LandingPage />;
      case "home":
        return <Hero />;
      case "skills":
        return <SkillsSlide />;
      case "works":
        return <ProjectSlide />;
      case "journey":
        return <AboutSlide />;
      case "contact":
        return <ContactSlide />;
      default:
        return null;
    }
  };

  return (
    <>
      <TransitionOverlay isTransitioning={isTransitioning} />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={slideTransition}
          className="absolute inset-0 w-full h-full overflow-y-auto overflow-x-hidden"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

// ── Wrapper slides ──
function SkillsSlide() {
  return (
    <div className="min-h-screen flex flex-col pt-16 pb-10">
      <AboutSkills />
    </div>
  );
}

function ProjectSlide() {
  return (
    <div className="min-h-screen flex flex-col pt-16 pb-10">
      <Portfolio />
    </div>
  );
}

function AboutSlide() {
  return (
    <div className="min-h-screen flex flex-col pt-16 pb-10">
      <AboutTimeline />
    </div>
  );
}

function ContactSlide() {
  return (
    <div className="min-h-screen flex flex-col pt-16 pb-10">
      <Contact />

      {/* Footer */}
      <footer className="py-14 text-center relative z-10 bg-[#08080a] border-t-3 border-[#e60012] overflow-hidden mt-auto">
        <div className="max-w-4xl mx-auto px-6 relative">
          <div className="inline-block bg-[#e60012] text-white px-5 py-1 -skew-x-12 font-black text-xs uppercase tracking-widest border border-black shadow-[3px_3px_0px_#fff] mb-4">
            <span className="skew-x-12 inline-block">★ THE PHANTOM THIEVES OF HEARTS ★</span>
          </div>
          <p className="font-black text-3xl sm:text-5xl text-white italic tracking-wider uppercase mb-2 drop-shadow-[2px_2px_0px_#e60012] font-p5">
            MISSION ACCOMPLISHED
          </p>
          <p className="text-white/50 text-xs font-mono tracking-widest uppercase mb-4">
            SHIKID // KIDOSKIEE — AMV CRAFTSMAN
          </p>
          <div className="w-24 h-0.5 bg-[#e60012] mx-auto mb-4" />
          <p className="text-white/40 text-xs font-mono">
            © {new Date().getFullYear()} KIDOSKIEE. Crafted with passion, motion, and Phantom Thief style.
          </p>
        </div>
      </footer>
    </div>
  );
}

// ── Main App ──
export default function Home() {
  return (
    <SlideProvider>
      <main className="relative w-full h-screen bg-p5-theme text-white selection:bg-[#e60012] selection:text-white overflow-hidden">
        {/* Fixed Canvas Background */}
        <CanvasBackground />

        {/* Slide Content */}
        <SlideContent />

        {/* BACK button (visible on skills/project/about/contact) */}
        <BackButton />

        {/* Music Player */}
        <MusicPlayer />
      </main>
    </SlideProvider>
  );
}
