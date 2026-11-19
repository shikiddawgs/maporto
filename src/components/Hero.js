"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";

const EASE_APPLE = [0.22, 1, 0.36, 1];

const STATS = [
  { value: "5+ Years", label: "After Effects" },
  { value: "40+", label: "AMV Projects" },
  { value: "2.5M+", label: "Cumulative Views" },
];

export default function Hero() {
  const videoRef = useRef(null);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const toggleVideoPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      vid.pause();
      setIsVideoPaused(true);
    }
  };

  return (
    <section className="bg-white pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8">
      <div className="max-w-[1080px] mx-auto">
        {/* Centered Editorial Headline */}
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_APPLE }}
            className="text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-3 tracking-[0.01em]"
          >
            SHIKID · AMV Editor &amp; Motion Designer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.07, ease: EASE_APPLE }}
            className="text-[clamp(2.5rem,7vw,5rem)] font-semibold tracking-[-0.04em] leading-[1.04] text-[#1d1d1f]"
          >
            Crafted frame by frame.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_APPLE }}
            className="max-w-[600px] mx-auto mt-5 text-[16px] sm:text-[20px] leading-[1.45] text-[#6e6e73] font-normal"
          >
            AMV edits, kinetic motion design, and clean After Effects project
            files built to study and reuse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_APPLE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#projects"
              className="rounded-full bg-[#1d1d1f] text-white px-6 py-3 text-[15px] font-medium hover:bg-[#333336] transition-colors min-h-[44px] inline-flex items-center"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="rounded-full bg-[#f5f5f7] text-[#1d1d1f] px-6 py-3 text-[15px] font-medium hover:bg-[#e8e8ed] transition-colors min-h-[44px] inline-flex items-center"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Showcase Media Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_APPLE }}
          className="mt-12 sm:mt-16 rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#f5f5f7] border border-black/[0.06] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.14)] relative aspect-[16/9] sm:aspect-[21/9]"
        >
          {!videoFailed ? (
            <video
              ref={videoRef}
              src="/banner.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src="/profile.png"
              alt="KIDOSKIEE motion showcase"
              className="w-full h-full object-cover"
            />
          )}

          {!videoFailed && (
            <button
              type="button"
              onClick={toggleVideoPlayback}
              aria-label={
                isVideoPaused ? "Play showcase video" : "Pause showcase video"
              }
              className="absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-colors flex items-center justify-center cursor-pointer"
            >
              {isVideoPaused ? (
                <Play className="w-4 h-4 fill-white ml-0.5" />
              ) : (
                <Pause className="w-4 h-4 fill-white" />
              )}
            </button>
          )}
        </motion.div>

        {/* Minimal 3-Column Stat Bar */}
        <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 max-w-[640px] mx-auto text-center border-t border-black/[0.06] pt-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: EASE_APPLE,
              }}
            >
              <p className="text-[20px] sm:text-[26px] font-semibold tracking-[-0.03em] text-[#1d1d1f]">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-[13px] text-[#6e6e73] mt-0.5">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
