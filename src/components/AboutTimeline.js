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
    year: "2024",
    label: "Releases",
    title: "Project packs & 3D motion",
    desc: "Combining 3D camera projection and visual storytelling while sharing organized .aep project files for other editors.",
  },
  {
    year: "2025 — Present",
    label: "Web & Design",
    title: "Exploring web design & coding",
    desc: "Started learning UI/UX in Figma, graphic design, and basic frontend coding — building custom web interfaces and creative portfolio experiences.",
  },
];

export default function AboutTimeline() {
  return (
    <section
      id="journey"
      className="bg-transparent py-20 sm:py-28 lg:py-32 px-5 sm:px-8"
    >
      <div className="max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_APPLE }}
          >
            <p className="text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-2">
              Journey
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1d1d1f]">
              How it started.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6e6e73] leading-relaxed mt-4 max-w-sm">
              From casual mobile edits to After Effects and modern web design.
            </p>
          </motion.div>
        </div>

        {/* Right Milestones */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: EASE_APPLE,
              }}
              className="rounded-[24px] apple-card p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] px-3 py-1 rounded-full">
                  {item.year}
                </span>
                <span className="text-xs font-medium text-[#86868b]">
                  {item.label}
                </span>
              </div>

              <h3 className="text-lg sm:text-[21px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                {item.title}
              </h3>
              <p className="text-sm text-[#6e6e73] leading-relaxed mt-2">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
