"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useInView, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { X, ExternalLink } from "lucide-react";

// Format price as IDR
function formatPrice(price) {
  if (!price || price <= 0) return "Free";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function ProjectCard({ item, index, onOpenDetail }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: false, margin: "-80px" });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.05);
    y.set((e.clientY - cy) * 0.05);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  const variants = {
    hidden: { opacity: 0, y: 60, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: (index % 4) * 0.1,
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
        scale: 1.03,
        boxShadow: "0 20px 50px rgba(0, 242, 254, 0.5), 0 0 20px rgba(0, 242, 254, 0.4)"
      }}
      whileTap={{ scale: 0.98 }}
      className="group relative rounded-xl overflow-hidden cursor-pointer transition-colors duration-300"
      id={`project-card-${item.id}`}
      style={{
        background: "#ffffff",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        x: springX,
        y: springY,
      }}
    >
      {/* Thumbnail — 1:1 square */}
      <div className="relative w-full" style={{ paddingBottom: "100%" }}>
        <div className="absolute inset-0 bg-gray-100">
          <img
            src={item.thumbnailUrl || item.url}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Card Info */}
      <div className="px-3 py-3">
        <p className="font-semibold text-xs sm:text-sm text-gray-800 leading-snug mb-1 line-clamp-2">{item.title}</p>
        <p
          className="text-xs sm:text-sm font-bold"
          style={{ color: item.price && item.price > 0 ? "#16a34a" : "#9ca3af" }}
        >
          {formatPrice(item.price)}
        </p>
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
    <section id="works" ref={sectionRef} className="relative z-10 overflow-hidden">
      {/* HEADER SECTION WITH BACKGROUND */}
      <div className="relative pt-28 pb-4 w-full">
        {/* Background Image */}
        <div className="absolute inset-0 z-[-1]">
          <img 
            src="/shop-bg.png" 
            alt="Shop Background" 
            className="w-full h-full object-cover opacity-30"
            style={{ maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0c0c14]/60 to-[#0c0c14]"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6">
          {/* Store Header — Section Style */}
          <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-label mb-3"
          >
            ✦ SHOP ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-black text-white drop-shadow-md mb-4"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Project
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 128 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mograph-divider mx-auto mb-8"
          />

          {/* Profile Avatar */}
          <motion.div
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={inView ? { scale: 1, rotate: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 200, damping: 15 }}
            className="mx-auto mb-4"
          >
            <div
              className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 shadow-lg"
              style={{
                borderColor: "rgba(255,255,255,0.15)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
            >
              <img src="/profile.png" alt="KID" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Name — per-character reveal */}
          <div className="overflow-hidden mb-1 flex justify-center">
            <motion.div
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                className="text-2xl font-black text-white flex drop-shadow-md"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {"KID".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: 30, opacity: 0 }}
                    animate={inView ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {char}
                  </motion.span>
                ))}
              </h2>
            </motion.div>
          </div>

          {/* Subtitle — per-character reveal */}
          <div className="overflow-hidden flex justify-center">
            <motion.div
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-slate-400 text-sm font-medium flex">
                {"Welcome To My Store".split("").map((char, i) => (
                  <motion.span
                    key={`w-${i}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={inView ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.85 + i * 0.02, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>

    <div className="max-w-5xl mx-auto px-6 pb-28">
        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-10" />

        {/* Grid */}
        {videos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-slate-400 text-sm font-medium">
              {loading ? "Loading projects..." : "No projects yet."}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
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

        {/* Detail Modal — via portal */}
        {typeof document !== "undefined" &&
          createPortal(
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                  style={{ touchAction: "none" }}
                  onWheel={(e) => e.stopPropagation()}
                  onClick={() => setSelectedProject(null)}
                >
                  {/* Backdrop */}
                  <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

                  {/* Modal Window */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 30 }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="relative z-10 w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col md:flex-row"
                    style={{
                      boxShadow: "0 25px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)",
                      background: "#0c0c14",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Left: Image */}
                    <div className="md:w-1/2 relative bg-black flex-shrink-0">
                      <div className="relative w-full h-64 md:h-full md:min-h-[500px]">
                        <img
                          src={selectedProject.thumbnailUrl || selectedProject.url}
                          alt={selectedProject.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Right: Info */}
                    <div className="md:w-1/2 flex flex-col overflow-y-auto">
                      {/* Title bar with close */}
                      <div
                        className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] shrink-0"
                        style={{ background: "rgba(15,15,25,0.98)" }}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => setSelectedProject(null)}
                              className="w-3 h-3 rounded-full bg-[#ff5f57] hover:bg-[#ff3b30] transition-colors cursor-pointer"
                            />
                            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                          </div>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      {/* Content */}
                      <div className="flex-1 px-6 py-6 space-y-5 overflow-y-auto">
                        {/* Title */}
                        <div>
                          <h3
                            className="text-xl font-black text-white mb-1"
                            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                          >
                            {selectedProject.title}
                          </h3>
                          {selectedProject.category && (
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/10">
                              {selectedProject.category}
                            </span>
                          )}
                        </div>

                        {/* Price */}
                        <div>
                          <p
                            className="text-2xl font-black"
                            style={{
                              color: selectedProject.price && selectedProject.price > 0 ? "#22c55e" : "rgba(255,255,255,0.5)",
                            }}
                          >
                            {formatPrice(selectedProject.price)}
                          </p>
                        </div>

                        {/* Buy Button → Discord */}
                        <a
                          href={discordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                          style={{
                            background: "linear-gradient(135deg, #5865F2 0%, #4752C4 100%)",
                            boxShadow: "0 4px 20px rgba(88,101,242,0.3)",
                          }}
                          id="buy-now-btn"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
                          </svg>
                          Beli Sekarang
                        </a>

                        {/* How to Buy / Cara Beli */}
                        {selectedProject.orderInfo && (
                          <div>
                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2">Cara Beli / Cara Order</p>
                            <div
                              className="rounded-xl p-4 text-sm text-white/70 whitespace-pre-wrap leading-relaxed font-medium break-words"
                              style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.06)",
                              }}
                            >
                              {selectedProject.orderInfo}
                            </div>
                          </div>
                        )}

                        {/* Description */}
                        {selectedProject.description && (
                          <div>
                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2">Description</p>
                            <div
                              className="rounded-xl p-4 text-sm text-white/70 whitespace-pre-wrap leading-relaxed font-medium max-h-48 overflow-y-auto break-words"
                              style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.06)",
                              }}
                            >
                              {selectedProject.description}
                            </div>
                          </div>
                        )}

                        {/* Preview Links — IG & TikTok */}
                        {(selectedProject.tiktokUrl || selectedProject.igUrl) && (
                          <div>
                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-3">Preview Links</p>
                            <div className="flex flex-col gap-2">
                              {selectedProject.tiktokUrl && (
                                <a
                                  href={selectedProject.tiktokUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 hover:bg-white/5 group"
                                  style={{
                                    background: "rgba(255,255,255,0.02)",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                  }}
                                >
                                  <div
                                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{ background: "rgba(0,242,254,0.1)", border: "1px solid rgba(0,242,254,0.2)" }}
                                  >
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#00f2fe">
                                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                    </svg>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-white/80 group-hover:text-white transition-colors">Watch on TikTok</p>
                                    <p className="text-[10px] text-white/30 truncate">{selectedProject.tiktokUrl}</p>
                                  </div>
                                  <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors flex-shrink-0" />
                                </a>
                              )}

                              {selectedProject.igUrl && (
                                <a
                                  href={selectedProject.igUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 hover:bg-white/5 group"
                                  style={{
                                    background: "rgba(255,255,255,0.02)",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                  }}
                                >
                                  <div
                                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{ background: "rgba(225,48,108,0.1)", border: "1px solid rgba(225,48,108,0.2)" }}
                                  >
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#E1306C">
                                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                    </svg>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-white/80 group-hover:text-white transition-colors">Watch on Instagram</p>
                                    <p className="text-[10px] text-white/30 truncate">{selectedProject.igUrl}</p>
                                  </div>
                                  <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors flex-shrink-0" />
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
