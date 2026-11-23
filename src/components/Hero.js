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
            className="inline-flex items-center gap-2 rounded-full liquid-bubble-pill px-4 py-1.5 text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-4 tracking-[0.01em] g-ring-soft"
          >
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#4285F4] liquid-bead liquid-bead-shift" />
              <span className="w-2 h-2 rounded-full bg-[#EA4335] liquid-bead liquid-bead-shift" />
              <span className="w-2 h-2 rounded-full bg-[#FBBC05] liquid-bead liquid-bead-shift" />
              <span className="w-2 h-2 rounded-full bg-[#34A853] liquid-bead liquid-bead-shift" />
            </span>
            <span>SHIKID · AMV Editor &amp; Motion Designer</span>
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
              className="rounded-full bg-[#1d1d1f] liquid-bubble-cta g-ring-hover text-white px-6 py-3 text-[15px] font-medium transition-all min-h-[44px] inline-flex items-center"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="rounded-full liquid-bubble-pill g-ring-soft text-[#1d1d1f] px-6 py-3 text-[15px] font-medium hover:scale-[1.02] transition-all min-h-[44px] inline-flex items-center"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Showcase Banner Image inside 3D Water-Bubble Glass Window Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_APPLE }}
          className="relative mt-12 sm:mt-16 rounded-[28px] sm:rounded-[36px] p-2 sm:p-3.5 liquid-bubble g-ring"
        >
          <div className="relative z-10 flex items-center justify-between px-3 pt-1 pb-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335] liquid-bead liquid-bead-shift" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05] liquid-bead liquid-bead-shift" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] liquid-bead liquid-bead-shift" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] liquid-bead liquid-bead-shift" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.08em] text-[#6e6e73]">
              KIDOSKIEE · SHOWCASE.AEP
            </span>
          </div>

          <div className="relative z-10 rounded-[20px] sm:rounded-[26px] overflow-hidden shadow-[0_12px_32px_rgba(15,23,42,0.14)]">
            <img
              src="/hero-banner.jpg"
              alt="Welcome to My Portfolio — Kidoskie"
              className="w-full h-auto block"
            />
          </div>
        </motion.div>

        {/* Minimal 3-Column Liquid Bubble Stat Capsule */}
        <div className="relative mt-8 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-4 max-w-[680px] mx-auto text-center rounded-[28px] sm:rounded-full py-5 px-4 sm:px-8 liquid-bubble g-ring-soft">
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
              className="relative z-10"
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
