"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useInView, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { X, ExternalLink, Flame } from "lucide-react";

// Format price as IDR
function formatPrice(price) {
  if (!price || price <= 0) return "FREE REWARD";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function ProjectCard({ item, index, onOpenDetail }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: false, margin: "-50px" });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.06);
    y.set((e.clientY - cy) * 0.06);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });

  const variants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      onClick={() => onOpenDetail(item)}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      whileHover={{
        scale: 1.04,
        skewX: -4,
        y: -6,
      }}
      whileTap={{ scale: 0.98 }}
      className="group relative cursor-pointer -skew-x-3 transition-all duration-200 border-2 border-white/20 hover:border-[#e60012] bg-[#141419] overflow-hidden"
      id={`project-card-${item.id}`}
      style={{
        boxShadow: "6px 6px 0px #000000",
        x: springX,
        y: springY,
      }}
    >
      {/* Top red danger accent line */}
      <div className="h-1.5 w-full bg-[#e60012]" />

      {/* Thumbnail */}
      <div className="relative w-full overflow-hidden" style={{ paddingBottom: "100%" }}>
        <div className="absolute inset-0 bg-[#0c0c0e]">
          <img
            src={item.thumbnailUrl || item.url}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
        </div>

        {/* Target Dossier badge */}
        <div className="absolute top-2 left-2 z-10">
          <span
            className="px-2 py-0.5 bg-black/90 text-[#ffe600] text-[10px] font-black uppercase tracking-wider -skew-x-12 border border-[#e60012] shadow-[2px_2px_0px_#000]"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            TARGET #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Click to inspect overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/40">
          <span
            className="px-3 py-1 bg-[#e60012] text-white font-black text-xs uppercase tracking-widest -skew-x-12 border border-black shadow-[3px_3px_0px_#ffffff]"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            ★ ALL-OUT ATTACK ★
          </span>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-3.5 bg-[#141419] flex flex-col justify-between">
        <p
          className="font-black text-sm text-white leading-snug mb-2 line-clamp-2 uppercase italic tracking-wide group-hover:text-[#ffe600] transition-colors font-p5"
          style={{ fontSize: "1.25rem" }}
        >
          {item.title}
        </p>

        <div className="flex items-center justify-between mt-1">
          <span
            className="text-xs font-mono font-black px-2 py-0.5 -skew-x-6 border"
            style={{
              background: item.price && item.price > 0 ? "#ffe600" : "#24242e",
              color: item.price && item.price > 0 ? "#000000" : "#ffffff",
              borderColor: item.price && item.price > 0 ? "#000000" : "rgba(255,255,255,0.2)",
            }}
          >
            {formatPrice(item.price)}
          </span>

          <span className="text-[#e60012] font-black text-xs group-hover:translate-x-1 transition-transform">
            ➔
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [discordUrl, setDiscordUrl] = useState("https://discord.com/users/1073982991082209330");

  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-100px" });

  // Lock body scroll when detail modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      if (window.__lenis) window.__lenis.stop();
    } else {
      document.body.style.overflow = "";
      if (window.__lenis) window.__lenis.start();
    }
    return () => {
      document.body.style.overflow = "";
      if (window.__lenis) window.__lenis.start();
    };
  }, [selectedProject]);

  // Fetch data
  useEffect(() => {
    fetch("/api/videos")
      .then((r) => r.json())
      .then((data) => {
        setVideos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    // Fetch discord URL from socials
    fetch("/api/socials")
      .then((r) => r.json())
      .then((data) => {
        const discord = data.find((s) => s.id === "discord");
        if (discord?.href) setDiscordUrl(discord.href);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="works" ref={sectionRef} className="relative z-10 overflow-hidden py-20">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none p5-halftone opacity-20" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative"
        >
          <div className="inline-block mb-3">
            <span className="section-label">★ MISSION DOSSIER &amp; STORE ★</span>
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white italic tracking-wider -skew-x-12 uppercase drop-shadow-[3px_3px_0px_#e60012] mb-3 font-p5"
          >
            TARGET ARCHIVE // PROJECTS
          </h2>

          <div className="w-36 h-1 bg-[#e60012] mx-auto mb-4 -skew-x-12" />

          {/* Subtitle / Calling Card Vibe */}
          <div className="inline-block bg-[#141419] px-6 py-2 border border-white/20 -skew-x-6 shadow-[4px_4px_0px_#000]">
            <p className="text-white/80 text-xs sm:text-sm font-medium tracking-wide skew-x-6">
              Official catalog of cinematic AMVs, client commissions &amp; motion graphics projects.
            </p>
          </div>
        </motion.div>

        {/* Grid of Projects */}
        {videos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-[#141419] border-2 border-white/20 -skew-x-6 p-8 shadow-[6px_6px_0px_#000]"
          >
            <p
              className="text-[#ffe600] text-xl font-black uppercase italic tracking-wider"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              {loading ? "SEARCHING FOR TARGETS..." : "NO TARGETS DETECTED."}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {videos.map((item, index) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={index}
                onOpenDetail={setSelectedProject}
              />
            ))}
          </div>
        )}

        {/* Persona 5 Detail Modal */}
        {typeof document !== "undefined" &&
          createPortal(
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                  style={{ touchAction: "none" }}
                  onWheel={(e) => e.stopPropagation()}
                  onClick={() => setSelectedProject(null)}
                >
                  {/* Backdrop */}
                  <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

                  {/* Modal Window */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row bg-[#0e0e12] border-3 border-[#e60012] shadow-[10px_10px_0px_#000000]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Left: Thumbnail & Visual Preview */}
                    <div className="md:w-1/2 relative bg-black flex-shrink-0 border-b-2 md:border-b-0 md:border-r-2 border-white/20">
                      <div className="relative w-full h-64 md:h-full md:min-h-[480px]">
                        <img
                          src={selectedProject.thumbnailUrl || selectedProject.url}
                          alt={selectedProject.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                        {/* Slanted stamp */}
                        <div className="absolute top-4 left-4">
                          <span
                            className="bg-[#e60012] text-white text-xs font-black uppercase px-3 py-1 -skew-x-12 border border-black shadow-[3px_3px_0px_#fff]"
                            style={{ fontFamily: "var(--font-bebas)" }}
                          >
                            ★ CONFIRMED TARGET ★
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Dossier & Actions */}
                    <div className="md:w-1/2 flex flex-col overflow-y-auto bg-[#121218]">
                      {/* Title bar with Persona 5 styling */}
                      <div className="flex items-center justify-between px-6 py-4 bg-black border-b-2 border-[#e60012] shrink-0">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-[#ffe600] animate-pulse" />
                          <span
                            className="text-xs font-black text-white uppercase tracking-widest"
                            style={{ fontFamily: "var(--font-bebas)" }}
                          >
                            MISSION BRIEFING
                          </span>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="w-8 h-8 flex items-center justify-center bg-[#e60012] text-white border border-black shadow-[2px_2px_0px_#fff] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                        >
                          <X size={18} className="stroke-[3]" />
                        </button>
                      </div>

                      {/* Content */}
                      <div className="flex-1 px-6 py-6 space-y-5 overflow-y-auto">
                        {/* Title */}
                        <div>
                          <h3
                            className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wide mb-1"
                            style={{ fontFamily: "var(--font-bebas), Impact, sans-serif" }}
                          >
                            {selectedProject.title}
                          </h3>
                          {selectedProject.category && (
                            <span className="inline-block text-xs font-black tracking-wider uppercase px-2 py-0.5 bg-black text-[#ffe600] border border-[#ffe600] -skew-x-12">
                              {selectedProject.category}
                            </span>
                          )}
                        </div>

                        {/* Price Badge */}
                        <div className="inline-block p-3 bg-black border-2 border-white/20 -skew-x-6 shadow-[4px_4px_0px_#e60012]">
                          <span className="text-[10px] font-mono text-white/50 block font-bold">REWARD / BOUNTY:</span>
                          <p
                            className="text-2xl font-black text-[#ffe600]"
                            style={{ fontFamily: "var(--font-bebas)" }}
                          >
                            {formatPrice(selectedProject.price)}
                          </p>
                        </div>

                        {/* Order / Discord Button */}
                        <a
                          href={discordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p5-btn w-full text-center"
                          id="buy-now-btn"
                        >
                          <span>★ INITIATE COMMISSION / BUY ★</span>
                        </a>

                        {/* How to Order Info */}
                        {selectedProject.orderInfo && (
                          <div className="bg-[#181822] p-4 border border-white/20 -skew-x-3 shadow-[4px_4px_0px_#000]">
                            <p className="text-[11px] font-black text-[#ffe600] uppercase tracking-wider mb-2" style={{ fontFamily: "var(--font-bebas)" }}>
                              INFILTRATION / ORDER INSTRUCTIONS:
                            </p>
                            <div className="text-xs text-white/80 whitespace-pre-wrap leading-relaxed font-medium">
                              {selectedProject.orderInfo}
                            </div>
                          </div>
                        )}

                        {/* Description */}
                        {selectedProject.description && (
                          <div className="bg-[#181822] p-4 border border-white/20 -skew-x-3 shadow-[4px_4px_0px_#000]">
                            <p className="text-[11px] font-black text-[#ffe600] uppercase tracking-wider mb-2" style={{ fontFamily: "var(--font-bebas)" }}>
                              DOSSIER DETAILS:
                            </p>
                            <div className="text-xs text-white/80 whitespace-pre-wrap leading-relaxed font-medium max-h-40 overflow-y-auto">
                              {selectedProject.description}
                            </div>
                          </div>
                        )}

                        {/* Preview Links */}
                        {(selectedProject.tiktokUrl || selectedProject.igUrl) && (
                          <div>
                            <p className="text-[11px] font-black text-white/60 uppercase tracking-wider mb-2" style={{ fontFamily: "var(--font-bebas)" }}>
                              COGNITIVE PREVIEWS:
                            </p>
                            <div className="flex flex-col gap-2">
                              {selectedProject.tiktokUrl && (
                                <a
                                  href={selectedProject.tiktokUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between p-3 bg-black border border-white/20 hover:border-[#e60012] transition-colors -skew-x-6 group"
                                >
                                  <span className="text-xs font-black text-white group-hover:text-[#ffe600] uppercase tracking-wider">
                                    WATCH ON TIKTOK
                                  </span>
                                  <ExternalLink className="w-4 h-4 text-[#e60012]" />
                                </a>
                              )}
                              {selectedProject.igUrl && (
                                <a
                                  href={selectedProject.igUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between p-3 bg-black border border-white/20 hover:border-[#e60012] transition-colors -skew-x-6 group"
                                >
                                  <span className="text-xs font-black text-white group-hover:text-[#ffe600] uppercase tracking-wider">
                                    WATCH ON INSTAGRAM
                                  </span>
                                  <ExternalLink className="w-4 h-4 text-[#e60012]" />
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}
      </div>
    </section>
  );
}
