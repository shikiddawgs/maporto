"use client";

import { useRef } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";

const skills = [
  {
    id: "ae",
    name: "After Effects",
    level: 92,
    icon: "Ae",
    element: "PSY",
    iconBg: "#0c0c12",
    iconColor: "#31a8ff",
    category: "Main Weapon",
  },
  {
    id: "am",
    name: "Alight Motion",
    level: 88,
    icon: "AM",
    element: "WIND",
    iconBg: "#0c0c12",
    iconColor: "#00d293",
    category: "Mobile Rig",
  },
  {
    id: "cc",
    name: "CapCut",
    level: 90,
    icon: "CC",
    element: "SLASH",
    iconBg: "#0c0c12",
    iconColor: "#25f4ee",
    category: "Quick Strike",
  },
  {
    id: "amv",
    name: "AMV Editing",
    level: 95,
    icon: "★",
    element: "FIRE",
    iconBg: "#e60012",
    iconColor: "#ffffff",
    category: "All-Out Attack",
  },
  {
    id: "mg",
    name: "Motion Graphics",
    level: 85,
    icon: "◈",
    element: "ELEC",
    iconBg: "#0c0c12",
    iconColor: "#c084fc",
    category: "Visual Magic",
  },
  {
    id: "vfx",
    name: "Visual Effects",
    level: 80,
    icon: "✦",
    element: "NUKE",
    iconBg: "#0c0c12",
    iconColor: "#f59e0b",
    category: "Cognitive VFX",
  },
  {
    id: "sapphire",
    name: "Sapphire FX",
    level: 78,
    icon: "◆",
    element: "BLESS",
    iconBg: "#0c0c12",
    iconColor: "#00a3ff",
    category: "Accessory",
  },
  {
    id: "mbl",
    name: "Magic Bullet",
    level: 82,
    icon: "◉",
    element: "CURSE",
    iconBg: "#0c0c12",
    iconColor: "#ff8800",
    category: "Color Grading",
  },
  {
    id: "mlbb",
    name: "Mythic Immortal",
    level: 100,
    stars: 232,
    element: "ALMIGHTY",
    isTrophy: true,
    iconSize: "w-20 h-20",
    icon: <img src="/ml-immortal-232.png" alt="Mythic Immortal 232 Stars" className="w-full h-full object-cover" />,
    iconBg: "#000000",
    iconColor: "#ffe600",
    category: "Max Confidant",
  },
];



function SkillBadge({ skill, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.1);
    y.set((e.clientY - cy) * 0.1);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });

  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-50px" });

  const isSpecial = skill.isTrophy;

  return (
    <motion.div
      ref={ref}
      id={`skill-${skill.id}`}
      initial={{ opacity: 0, y: 30, skewX: -6 }}
      animate={inView ? { opacity: 1, y: 0, skewX: -6 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      whileHover={{
        scale: 1.05,
        skewX: -8,
        y: -6,
      }}
      whileTap={{ scale: 0.98 }}
      className={`relative p-4 flex flex-col items-center text-center cursor-pointer transition-all duration-200 border-2 ${
        isSpecial
          ? "bg-[#181800] border-[#ffe600] shadow-[5px_5px_0px_#e60012]"
          : "bg-[#141419] border-white/20 hover:border-[#e60012] shadow-[5px_5px_0px_#000000] hover:shadow-[5px_5px_0px_#e60012]"
      }`}
      style={{
        x: springX,
        y: springY,
      }}
    >
      {/* Element Affinity Tag (Persona 5 style) */}
      <div className="absolute top-2 right-2 flex items-center gap-1">
        <span
          className={`text-[9px] font-black px-1.5 py-0.5 tracking-wider uppercase border ${
            isSpecial
              ? "bg-[#ffe600] text-black border-black"
              : "bg-black text-[#e60012] border-[#e60012]"
          }`}
          style={{ fontFamily: "var(--font-bebas)" }}
        >
          {skill.element}
        </span>
      </div>

      {/* Icon Badge */}
      <div
        className={`${skill.iconSize || "w-13 h-13"} mt-2 mb-3 flex items-center justify-center text-xl font-black border-2 border-white/40 shadow-[3px_3px_0px_#000] overflow-hidden`}
        style={{
          background: skill.iconBg,
          color: skill.iconColor,
        }}
      >
        <div className="w-full h-full flex items-center justify-center">
          {skill.icon}
        </div>
      </div>

      {/* Skill Name */}
      <p
        className="font-black text-sm text-white uppercase tracking-wider mb-0.5 font-p5"
        style={{ fontSize: "1.25rem" }}
      >
        {skill.name}
      </p>

      {/* Category badge */}
      <span className="text-[10px] tracking-widest uppercase font-mono font-bold text-[#ffe600] mb-3">
        {skill.category}
      </span>

      {/* Persona HP/SP Style Progress Gauge */}
      <div className="w-full h-2.5 bg-black border border-white/40 relative overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 0.9, delay: index * 0.05 + 0.2, ease: "easeOut" }}
          className={`h-full ${isSpecial ? "bg-[#ffe600]" : "bg-[#e60012]"}`}
        />
      </div>

      <div className="w-full flex justify-between items-center text-[10px] font-mono mt-1 text-white/70 font-bold">
        <span>RANK</span>
        <span style={{ color: isSpecial ? "#ffe600" : "#ff4d5a" }}>
          {skill.stars ? `${skill.stars} STARS ★` : `${skill.level} / 100`}
        </span>
      </div>
    </motion.div>
  );
}

export default function AboutSkills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-60px" });

  return (
    <section id="skills" ref={sectionRef} className="relative z-10 py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-3">
            <span className="section-label">★ ARSENAL &amp; CONFIDANT ★</span>
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white italic tracking-wider -skew-x-12 uppercase drop-shadow-[3px_3px_0px_#e60012] mb-3 font-p5"
          >
            SKILLSET &amp; COGNITIVE STATS
          </h2>

          <div className="w-32 h-1 bg-[#e60012] mx-auto mb-4 -skew-x-12" />

          <p className="text-white/70 max-w-lg mx-auto text-sm sm:text-base font-medium">
            Combat disciplines, software mastery, and editing arsenals tuned for maximum cinematic impact.
          </p>
        </motion.div>

        {/* ── Skills Grid ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {skills.map((skill, i) => (
            <SkillBadge key={skill.id} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
