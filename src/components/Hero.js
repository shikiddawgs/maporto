"use client";

import { motion } from "framer-motion";

const EASE_APPLE = [0.22, 1, 0.36, 1];

const STATS = [
  { value: "5+ Years", label: "After Effects" },
  { value: "40+", label: "AMV Projects" },
  { value: "2.5M+", label: "Cumulative Views" },
];

export default function Hero() {
  return (
    <section className="bg-transparent pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8">
      <div className="max-w-[1080px] mx-auto">
        {/* Centered Editorial Headline */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_APPLE }}
            className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7]/90 border border-black/[0.06] px-4 py-1.5 text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-4 tracking-[0.01em]"
          >
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
            </span>
            <span>SHIKID · AMV Editor · Web &amp; UI Designer</span>
          </motion.div>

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
            AMV edits, clean After Effects project files, and modern Figma &amp;
            web design crafted with precision.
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
              className="rounded-full bg-[#f5f5f7] text-[#1d1d1f] px-6 py-3 text-[15px] font-medium hover:bg-[#e8e8ed] border border-black/[0.05] transition-colors min-h-[44px] inline-flex items-center"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Clean Apple Showcase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE_APPLE }}
          className="mt-12 sm:mt-16 rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#f5f5f7] border border-black/[0.06] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.14)]"
        >
          <img
            src="/hero-banner.jpg?v=4"
            alt="Welcome to My Portfolio — Kidoskie"
            className="w-full h-auto block"
          />
        </motion.div>

        {/* Minimal 3-Column Stat Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_APPLE }}
          className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 max-w-[640px] mx-auto text-center border-t border-black/[0.06] pt-6"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-[20px] sm:text-[26px] font-semibold tracking-[-0.03em] text-[#1d1d1f]">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-[13px] text-[#6e6e73] mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
