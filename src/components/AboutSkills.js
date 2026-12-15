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
    id: "design",
    title: "UI/UX & Graphic Design",
    meta: "Figma & Visuals",
    subtitle: "Web Design, Layouts & Graphic Assets",
    highlight:
      "Designing clean web interfaces, typography hierarchies, banners, and visual layouts in Figma.",
    tags: ["Figma", "Web Design", "Graphic Design", "UI/UX"],
    span: "lg:col-span-2",
  },
  {
    id: "web",
    title: "Web Development",
    meta: "Basic Coding",
    subtitle: "HTML, CSS, JS & Modern Web UI",
    highlight:
      "Building responsive portfolio pages and interactive web experiences with clean frontend fundamentals.",
    tags: ["HTML / CSS", "JavaScript", "Tailwind CSS", "Next.js"],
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
          transition={{ duration: 0.55, ease: EASE_APPLE }}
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
            The editing, design, and coding tools behind every release and web build.
          </p>
        </motion.div>

        {/* Clean Apple Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.2),
                ease: EASE_APPLE,
              }}
              className={`${skill.span} ${
                skill.featured
                  ? "apple-card"
                  : "apple-card-subtle hover:bg-[#efeff4]"
              } rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 transition-colors flex flex-col justify-between gap-5`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`text-[11px] font-medium text-[#6e6e73] ${
                      skill.featured ? "bg-[#f5f5f7]" : "bg-white"
                    } px-2.5 py-1 rounded-full border border-black/[0.05]`}
                  >
                    {skill.meta}
                  </span>
                </div>

                <h3
                  className={`${
                    skill.featured
                      ? "text-2xl sm:text-[28px]"
                      : "text-xl sm:text-[22px]"
                  } font-semibold tracking-[-0.025em] text-[#1d1d1f]`}
                >
                  {skill.title}
                </h3>
                <p className="text-sm font-medium text-[#1d1d1f]/80 mt-1">
                  {skill.subtitle}
                </p>
                <p className="text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed mt-3 max-w-xl">
                  {skill.highlight}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[11px] font-medium text-[#1d1d1f]/80 ${
                      skill.featured ? "bg-[#f5f5f7]" : "bg-white"
                    } px-2.5 py-1 rounded-full border border-black/[0.05]`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Off the Timeline — MLBB Trophy Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: 0.2,
              ease: EASE_APPLE,
            }}
            className="lg:col-span-3 apple-card-subtle hover:bg-[#efeff4] rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 transition-colors flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium text-[#6e6e73] bg-white px-2.5 py-1 rounded-full border border-black/[0.05]">
                Off the Timeline
              </span>
              <span className="text-[11px] font-medium text-[#1d1d1f]/80 bg-white px-2.5 py-1 rounded-full border border-black/[0.05]">
                232 ★
              </span>
            </div>

            <div>
              <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.025em] text-[#1d1d1f]">
                Mythic Immortal
              </h3>
              <p className="text-sm font-medium text-[#1d1d1f]/80 mt-1">
                232 Stars Peak · Mobile Legends
              </p>
              <p className="text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed mt-3">
                Competitive peak rank outside of motion work — macro discipline
                and split-second timing.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
