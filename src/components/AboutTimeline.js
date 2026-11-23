"use client";

import { motion } from "framer-motion";

const EASE_APPLE = [0.22, 1, 0.36, 1];

const MILESTONES = [
  {
    year: "2020",
    label: "Beginnings",
    title: "Started editing for fun",
    desc: "First experiments cutting anime clips on mobile and entry-level PC editors — discovering how rhythm and timing shape mood.",
  },
  {
    year: "2022",
    label: "Foundation",
    title: "Stepping into After Effects",
    desc: "Moved full-time into After Effects. Learned graph editor velocity, custom easing curves, and smooth speed ramps for dynamic AMVs.",
  },
  {
    year: "2023",
    label: "Craft",
    title: "Mastering plugins & VFX",
    desc: "Built deep compositing workflows with Sapphire, Boris FX, and Magic Bullet Looks — refining lighting, color correction, and heavy impacts.",
  },
  {
    year: "2024 — Present",
    label: "Releases",
    title: "Continuous mastery & project packs",
    desc: "Combining 3D camera projection, sound staging, and kinetic design while sharing organized .aep project files for other editors.",
  },
];

export default function AboutTimeline() {
  return (
    <section
      id="journey"
      className="bg-transparent py-20 sm:py-28 lg:py-32 px-5 sm:px-8"
    >
      <div className="max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Liquid Glass Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_APPLE }}
          className="lg:col-span-4 lg:sticky lg:top-24 rounded-[28px] p-6 sm:p-7 liquid-bubble g-ring-soft"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 mb-5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335] liquid-bead liquid-bead-shift" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05] liquid-bead liquid-bead-shift" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] liquid-bead liquid-bead-shift" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] liquid-bead liquid-bead-shift" />
            </div>

            <p className="text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-2">
              Journey
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1d1d1f]">
              How it started.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6e6e73] leading-relaxed mt-4 max-w-sm">
              From casual mobile edits to full After Effects motion workflows.
            </p>
          </div>
        </motion.div>

        {/* Right Milestones */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: EASE_APPLE,
              }}
              className={`rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 liquid-bubble ${
                idx === MILESTONES.length - 1 ? "g-ring" : "g-ring-soft"
              }`}
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1d1d1f] liquid-bubble-inner px-3.5 py-1 rounded-full">
                    {item.year}
                  </span>
                  <span className="text-xs font-medium text-[#86868b]">
                    {item.label}
                  </span>
                </div>

                <div aria-hidden="true" className="liquid-divider my-3.5" />

                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1 h-6 rounded-full bg-white shadow-[0_0_10px_rgba(66,133,244,0.55)] shrink-0"
                  />
                  <h3 className="text-lg sm:text-[21px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-[#6e6e73] leading-relaxed mt-2">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
