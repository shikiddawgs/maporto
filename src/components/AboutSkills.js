"use client";

import { motion } from "framer-motion";

const EASE_APPLE = [0.22, 1, 0.36, 1];

const SKILLS = [
  {
    id: "ae",
    title: "After Effects",
    meta: "5+ Years",
    subtitle: "Keyframe Dynamics & Graph Velocity",
    highlight:
      "40+ AMV projects with 2.5M+ cumulative views. Precision speed ramping, custom shakes, and 3D camera projection.",
    tags: ["Sapphire", "Deep Glow", "RSMB", "Trapcode", "Boris FX"],
    span: "sm:col-span-2 lg:col-span-4",
    featured: true,
  },
  {
    id: "am",
    title: "Alight Motion",
    meta: "Mobile & Motion",
    subtitle: "Keyframe Curves & Mobile AMV Craft",
    highlight:
      "Graph-based transitions, null-object shakes, clean masking, and XML motion presets on mobile.",
    tags: ["Graph Curves", "Null Objects", "XML Presets"],
    span: "lg:col-span-2",
  },
  {
    id: "capcut",
    title: "CapCut",
    meta: "Fast Cuts & Sync",
    subtitle: "Beat-Synced Edits & Velocity Flow",
    highlight:
      "Snappy beat cuts, smooth velocity timing, and quick short-form reel assembly.",
    tags: ["Velocity", "Beat Sync", "Color Filters"],
    span: "lg:col-span-2",
  },
  {
    id: "mg",
    title: "Motion Graphics",
    meta: "4+ Years",
    subtitle: "Kinetic Type, UI & Expressions",
    highlight:
      "Clean HUDs, title cards, and expressive typography animated with custom curves.",
    tags: ["Overlord", "Flow", "Expressions"],
    span: "lg:col-span-2",
  },
  {
    id: "vfx",
    title: "Visual Effects",
    meta: "3.5 Years",
    subtitle: "Color Grading & Optical Compositing",
    highlight:
      "Atmospheric color setups, optical flares, halation glow, and clean scene blending.",
    tags: ["Magic Bullet Looks", "FilmConvert", "Optical Flares"],
    span: "lg:col-span-2",
  },
  {
    id: "sound",
    title: "Sound Design",
    meta: "3+ Years",
    subtitle: "Sub-Bass Risers & Combat SFX",
    highlight:
      "Layered impacts, risers, and spatial transitions synced tightly to motion.",
    tags: ["iZotope RX", "FabFilter Pro-Q3", "Soundly"],
    span: "lg:col-span-3",
  },
];

export default function AboutSkills() {
  return (
    <section
      id="skills"
      className="bg-transparent py-20 sm:py-28 lg:py-32 px-5 sm:px-8"
    >
      <div className="max-w-[1080px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_APPLE }}
          className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-2">
              Skills &amp; Tools
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1d1d1f]">
              Built on precision.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#6e6e73] max-w-sm leading-relaxed">
            The software, plugins, and craft behind every edit and release.
          </p>
        </motion.div>

        {/* 3D Liquid Glass Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.06, 0.36),
                ease: EASE_APPLE,
              }}
              className={`${skill.span} liquid-bubble ${
                skill.featured ? "g-ring" : "g-ring-soft"
              } rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5`}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[11px] font-medium text-[#6e6e73] liquid-bubble-inner px-3 py-1 rounded-full">
                    {skill.meta}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1 h-6 rounded-full bg-white shadow-[0_0_10px_rgba(66,133,244,0.55)] shrink-0"
                  />
                  <h3
                    className={`${
                      skill.featured
                        ? "text-2xl sm:text-[28px]"
                        : "text-xl sm:text-[22px]"
                    } font-semibold tracking-[-0.025em] text-[#1d1d1f]`}
                  >
                    {skill.title}
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#1d1d1f]/80 mt-1.5">
                  {skill.subtitle}
                </p>
                <p className="text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed mt-3 max-w-xl">
                  {skill.highlight}
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-3.5">
                <div aria-hidden="true" className="liquid-divider" />
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-[#1d1d1f]/80 liquid-bubble-inner px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Off the Timeline — MLBB Trophy Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: 0.36,
              ease: EASE_APPLE,
            }}
            className="lg:col-span-3 liquid-bubble g-ring-soft rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium text-[#6e6e73] liquid-bubble-inner px-3 py-1 rounded-full">
                Off the Timeline
              </span>
              <span className="text-[11px] font-medium text-[#1d1d1f]/80 liquid-bubble-inner px-3 py-1 rounded-full">
                232 ★
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-3">
              <div aria-hidden="true" className="liquid-divider" />
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1 h-6 rounded-full bg-white shadow-[0_0_10px_rgba(251,188,5,0.65)] shrink-0"
                  />
                  <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.025em] text-[#1d1d1f]">
                    Mythic Immortal
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#1d1d1f]/80 mt-1.5">
                  232 Stars Peak · Mobile Legends
                </p>
                <p className="text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed mt-3">
                  Competitive peak rank outside of motion work — macro
                  discipline and split-second timing.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
