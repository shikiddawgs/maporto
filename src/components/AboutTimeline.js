"use client";

import { useRef } from "react";
import { motion, useInView, useSpring, useScroll } from "framer-motion";

const timeline = [
  {
    year: "2020",
    code: "AWAKENING",
    title: "Started Editing For Fun",
    desc: "First contact with AMV creation. Messing around with clips on mobile devices and basic PC software. The spark of the Phantom Thief awakens.",
  },
  {
    year: "2022",
    code: "PALACE INFILTRATION",
    title: "Stepping into After Effects",
    desc: "Switched to After Effects. Navigating graphs, keyframes, and speed ramps to forge dynamic anime music video transitions.",
  },
  {
    year: "2023",
    code: "PERSONA FUSION",
    title: "Mastering Plugins & VFX",
    desc: "Discovered Sapphire, Magic Bullet Looks, and deep compositing. Experimenting with lighting, color grades, and heavy impact cuts.",
  },
  {
    year: "2024",
    code: "ALL-OUT ATTACK",
    title: "Continuous Mastery",
    desc: "Pushing the boundaries of rhythm syncing, motion design, and visual storytelling. Ready to steal hearts with every frame.",
  },
];

export default function AboutTimeline() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section ref={sectionRef} className="relative z-10 py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-2">★ PALACE CHRONICLES ★</span>
          <h3 className="text-3xl sm:text-5xl font-black text-white italic tracking-wider -skew-x-12 uppercase drop-shadow-[3px_3px_0px_#e60012] mt-2 font-p5">
            INFILTRATION TIMELINE
          </h3>
        </motion.div>

        <div className="relative" ref={timelineRef}>
          {/* Center Background Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 bg-white/20" />

          {/* Active Persona 5 Red Line */}
          <motion.div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 origin-top bg-[#e60012] shadow-[0_0_12px_#e60012] z-10"
            style={{ scaleY }}
          />

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`md:flex items-center gap-8 ${isLeft ? "" : "md:flex-row-reverse"}`}
                >
                  <div className="md:w-1/2">
                    <div
                      className={`p-6 bg-[#14141a] border-2 border-white/20 -skew-x-6 hover:-skew-x-8 shadow-[6px_6px_0px_#000000] hover:shadow-[6px_6px_0px_#e60012] transition-all duration-200 ${
                        isLeft ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <div
                        className={`skew-x-6 flex items-center gap-2 mb-2 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span className="bg-[#e60012] text-white px-2 py-0.5 text-xs font-black -skew-x-12 border border-black shadow-[2px_2px_0px_#fff] font-p5">
                          MISSION {item.year}
                        </span>
                        <span className="text-[#ffe600] font-mono text-xs font-black tracking-widest">
                          [{item.code}]
                        </span>
                      </div>

                      <div className="skew-x-6">
                        <h4 className="font-black text-xl sm:text-2xl text-white uppercase italic tracking-wide mb-2 font-p5">
                          {item.title}
                        </h4>
                        <p className="text-white/70 text-sm leading-relaxed font-medium">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center Persona Star Marker */}
                  <div className="hidden md:flex w-9 h-9 bg-black border-2 border-[#e60012] -skew-x-12 items-center justify-center flex-shrink-0 z-20 shadow-[3px_3px_0px_#ffffff]">
                    <span className="text-[#ffe600] text-sm font-black skew-x-12">★</span>
                  </div>

                  <div className="md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
