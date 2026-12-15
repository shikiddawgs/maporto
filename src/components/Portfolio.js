"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  ArrowUpRight,
  RotateCw,
} from "lucide-react";

const EASE_APPLE = [0.22, 1, 0.36, 1];

function isShowcaseItem(item) {
  if (!item) return false;
  if (item.isShowcase) return true;
  const cat = (item.category || "").trim().toLowerCase();
  return (!item.price || Number(item.price) <= 0) && Boolean(cat) && cat !== "amv";
}

function formatPrice(price, item) {
  if (!price || price <= 0) return isShowcaseItem(item) ? "Showcase" : "Free";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatCompactPrice(price, item) {
  if (!price || price <= 0) return isShowcaseItem(item) ? "Showcase" : "Free";
  if (price >= 1000) {
    const thousands = price / 1000;
    const formatted = Number.isInteger(thousands)
      ? thousands
      : thousands.toFixed(1).replace(/\.0$/, "");
    return `Rp ${formatted}K`;
  }
  return formatPrice(price, item);
}

function extractIgHandle(url) {
  if (!url) return "kidoskiee";
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    return segment ? segment.replace(/^@/, "") : "kidoskiee";
  } catch {
    return "kidoskiee";
  }
}

function GoogleDriveMark({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 87.3 78" className={className} aria-hidden="true">
      <path
        d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5z"
        fill="#0066da"
      />
      <path
        d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3L1.2 48.5c-.8 1.4-1.2 2.95-1.2 4.5h27.5z"
        fill="#00ac47"
      />
      <path
        d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5z"
        fill="#ea4335"
      />
      <path
        d="M43.65 25L57.4 1.2c-1.35-.8-2.9-1.2-4.5-1.2H34.4c-1.6 0-3.15.45-4.5 1.2z"
        fill="#00832d"
      />
      <path
        d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
        fill="#2684fc"
      />
      <path
        d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25l16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
        fill="#ffba00"
      />
    </svg>
  );
}

const FOLDER_BACK_PATH =
  "M 0,14 C 0,6 5,0 12,0 L 38,0 C 44,0 47,3 50,8 C 53,13 56,16 62,16 L 88,16 C 95,16 100,22 100,30 L 100,86 C 100,94 95,100 88,100 L 12,100 C 5,100 0,94 0,86 Z";

const FOLDER_FLAP_PATH =
  "M 0,15 C 0,6 5,0 12,0 L 48,0 C 54,0 57,5 60,12 C 63,19 66,24 72,24 L 88,24 C 95,24 100,30 100,38 L 100,85 C 100,94 95,100 88,100 L 12,100 C 5,100 0,94 0,85 Z";

const FOLDER_FLAP_CLIP_PATH =
  "M 0,0.15 C 0,0.06 0.05,0 0.12,0 L 0.48,0 C 0.54,0 0.57,0.05 0.60,0.12 C 0.63,0.19 0.66,0.24 0.72,0.24 L 0.88,0.24 C 0.95,0.24 1,0.30 1,0.38 L 1,0.85 C 1,0.94 0.95,1 0.88,1 L 0.12,1 C 0.05,1 0,0.94 0,0.85 Z";

export default function Portfolio() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [folderOpen, setFolderOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [isReturningToFolder, setIsReturningToFolder] = useState(false);
  const [folderHovered, setFolderHovered] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [flippedIds, setFlippedIds] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [discordUrl, setDiscordUrl] = useState(
    "https://discord.com/users/1073982991082209330"
  );
  const [igUrl, setIgUrl] = useState("https://www.instagram.com/kitdd._/");
  const [igHandle, setIgHandle] = useState("kitdd._");

  // Lock page scroll & Lenis when modal is open, close on Escape
  useEffect(() => {
    if (!selectedProject) {
      document.body.style.overflow = "";
      if (window.__lenis) window.__lenis.start();
      return;
    }

    document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (window.__lenis) window.__lenis.start();
    };
  }, [selectedProject]);

  useEffect(() => {
    fetch("/api/videos")
      .then((r) => r.json())
      .then((data) => {
        setVideos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch("/api/socials")
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const discord = data.find((s) => s.id === "discord");
        if (discord?.href) setDiscordUrl(discord.href);
        const ig = data.find((s) => s.id === "instagram");
        if (ig?.href) {
          setIgUrl(ig.href);
          setIgHandle(extractIgHandle(ig.href));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isReturningToFolder) return;
    const timer = setTimeout(() => setIsReturningToFolder(false), 550);
    return () => clearTimeout(timer);
  }, [isReturningToFolder]);

  const handleOpenFolder = useCallback(() => {
    setFolderHovered(false);
    setFlippedIds([]);
    setIsReturningToFolder(false);
    setHasOpenedOnce(true);
    setFolderOpen(true);
  }, []);

  const handleCloseFolder = useCallback(() => {
    setFlippedIds([]);
    setHasOpenedOnce(true);
    setIsReturningToFolder(true);
    setFolderOpen(false);
  }, []);

  const toggleCardFlip = useCallback((id) => {
    setFlippedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }, []);

  const peekVideos = videos.slice(0, 3);
  const uniqueCategories = Array.from(
    new Set(videos.map((v) => v.category?.trim()).filter(Boolean))
  );
  const categories = ["All", ...uniqueCategories];
  const effectiveCategory =
    activeCategory === "All" || uniqueCategories.includes(activeCategory)
      ? activeCategory
      : "All";
  const filteredVideos =
    effectiveCategory === "All"
      ? videos
      : videos.filter((v) => v.category?.trim() === effectiveCategory);

  const gridClassName =
    filteredVideos.length === 1
      ? "max-w-xs mx-auto grid-cols-1"
      : filteredVideos.length === 2
      ? "max-w-2xl mx-auto grid-cols-1 sm:grid-cols-2"
      : filteredVideos.length === 3
      ? "max-w-4xl mx-auto grid-cols-1 sm:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  // Arrange up to 3 peeking cards: center (newest [0]), left ([1]), right ([2])
  const peekSlots =
    peekVideos.length === 1
      ? [
          {
            item: peekVideos[0],
            posClass: "left-[21%] top-0 w-[58%]",
            zIndex: 22,
            restY: 0,
            hoverY: -18,
            restX: 0,
            hoverX: 0,
            restRotate: 0,
            hoverRotate: 0,
          },
        ]
      : peekVideos.length === 2
      ? [
          {
            item: peekVideos[1],
            posClass: "left-[-4%] top-[13%] w-[50%]",
            zIndex: 20,
            restY: 2,
            hoverY: -14,
            restX: 0,
            hoverX: -8,
            restRotate: -15,
            hoverRotate: -19,
          },
          {
            item: peekVideos[0],
            posClass: "left-[23%] top-0 w-[56%]",
            zIndex: 22,
            restY: 0,
            hoverY: -20,
            restX: 0,
            hoverX: 4,
            restRotate: 2,
            hoverRotate: 4,
          },
        ]
      : peekVideos.length >= 3
      ? [
          {
            item: peekVideos[1],
            posClass: "left-[-7%] top-[14%] w-[48%]",
            zIndex: 20,
            restY: 0,
            hoverY: -14,
            restX: 0,
            hoverX: -10,
            restRotate: -16,
            hoverRotate: -20,
          },
          {
            item: peekVideos[2],
            posClass: "right-[-6%] top-[17%] w-[47%]",
            zIndex: 20,
            restY: 0,
            hoverY: -14,
            restX: 0,
            hoverX: 10,
            restRotate: 14,
            hoverRotate: 18,
          },
          {
            item: peekVideos[0],
            posClass: "left-[21%] top-0 w-[58%]",
            zIndex: 22,
            restY: 0,
            hoverY: -20,
            restX: 0,
            hoverX: 0,
            restRotate: 0,
            hoverRotate: 0,
          },
        ]
      : [];

  return (
    <section
      id="projects"
      className="bg-transparent py-20 sm:py-28 lg:py-32 px-4 sm:px-8"
    >
      {/* Hidden SVG clipPath for folder front pocket */}
      <svg aria-hidden="true" className="pointer-events-none absolute w-0 h-0">
        <defs>
          <clipPath id="ios-folder-front-clip" clipPathUnits="objectBoundingBox">
            <path d={FOLDER_FLAP_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-[1080px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_APPLE }}
          className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 will-change-transform"
        >
          <div>
            <p className="text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-2">
              My Project
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1d1d1f]">
              Project Packs.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#6e6e73] max-w-sm leading-relaxed">
            {folderOpen
              ? "Click any card to flip it around and inspect details."
              : "Click the folder below to unpack all project files, web builds & Adobe scripts."}
          </p>
        </motion.div>

        {/* Centerpiece: White iOS Liquid Glass Bubble Stage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.14 }}
          transition={{ duration: 0.5, ease: EASE_APPLE }}
          className="relative rounded-[32px] sm:rounded-[40px] p-4 sm:p-8 md:p-10 overflow-hidden ios-clear-glass will-change-transform"
        >
          {/* Glossy Top Bubble Dome Sheen & Specular Rim */}
          <div className="ios-bubble-sheen" aria-hidden="true" />
          <div className="ios-clear-refract-ring" aria-hidden="true" />

          {/* Top Stage Header */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 sm:w-9 sm:h-9 text-[#1d1d1f]/25"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 1c1 9 6 14 15 15-9 1-14 6-15 15-1-9-6-14-15-15 9-1 14-6 15-15z" />
            </svg>

            <div className="flex items-center gap-2">
              {folderOpen && (
                <button
                  type="button"
                  onClick={handleCloseFolder}
                  className="ios-clear-pill inline-flex items-center gap-1.5 text-[#1d1d1f] hover:bg-white text-[11px] sm:text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close Folder</span>
                </button>
              )}
              <span className="ios-clear-pill text-[#1d1d1f] text-[11px] sm:text-xs font-medium px-3.5 py-1.5 rounded-full">
                {loading ? "Loading..." : `${videos.length} Releases`}
              </span>
            </div>
          </div>

          {/* Interactive Folder -> Cards Pull Upward Out of Folder & Folder Disappears */}
          <div className="relative z-10">
            <AnimatePresence mode="popLayout">
              {!folderOpen ? (
                <motion.div
                  key="folder-closed"
                  initial={
                    hasOpenedOnce
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.34, ease: EASE_APPLE },
                  }}
                  transition={{ duration: 0.45, ease: EASE_APPLE }}
                  className="py-6 sm:py-10 flex flex-col items-center justify-center"
                >
                  {/* Story-Style Folder Widget (Matching Reference SS1) */}
                  <motion.div
                    initial={
                      hasOpenedOnce
                        ? false
                        : { opacity: 0, y: 28 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: hasOpenedOnce ? 0 : 0.08,
                      ease: EASE_APPLE,
                    }}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={handleOpenFolder}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenFolder();
                        }
                      }}
                      onMouseEnter={() => setFolderHovered(true)}
                      onMouseLeave={() => setFolderHovered(false)}
                      aria-label={`Open Project Pack folder with ${videos.length} projects`}
                      style={{ perspective: "1200px" }}
                      className="group relative w-[248px] h-[232px] sm:w-[292px] sm:h-[268px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#0071e3] rounded-[24px]"
                    >
                    {/* Back Folder Tab Plate (rises up on close, drops down on exit) */}
                    <motion.div
                      initial={
                        hasOpenedOnce
                          ? { y: 45, scale: 0.9, opacity: 0 }
                          : false
                      }
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      variants={{
                        exit: {
                          y: 45,
                          scale: 0.9,
                          opacity: 0,
                          transition: { duration: 0.32, ease: EASE_APPLE },
                        },
                      }}
                      exit="exit"
                      transition={{
                        duration: 0.34,
                        delay: hasOpenedOnce ? 0.06 : 0,
                        ease: EASE_APPLE,
                      }}
                      className="absolute inset-x-1 top-[8%] bottom-[4%] z-10"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="w-full h-full"
                      >
                        <path d={FOLDER_BACK_PATH} fill="#e2e3e8" />
                      </svg>
                    </motion.div>

                    {/* Peeking Project Cards Inside Folder (pull UP on open, tuck DOWN on close) */}
                    <div className="absolute inset-0 z-20 pointer-events-none">
                      {loading && (
                        <>
                          <div
                            style={{ transform: "rotate(-16deg)", zIndex: 20 }}
                            className="absolute left-[-7%] top-[14%] w-[48%] aspect-square bg-white rounded-[16px] sm:rounded-[18px] p-1.5 shadow-[0_10px_24px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.05]"
                          >
                            <div className="w-full h-full rounded-[11px] sm:rounded-[13px] bg-[#ececef] animate-pulse" />
                          </div>
                          <div
                            style={{ transform: "rotate(14deg)", zIndex: 20 }}
                            className="absolute right-[-6%] top-[17%] w-[47%] aspect-square bg-white rounded-[16px] sm:rounded-[18px] p-1.5 shadow-[0_10px_24px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.05]"
                          >
                            <div className="w-full h-full rounded-[11px] sm:rounded-[13px] bg-[#ececef] animate-pulse" />
                          </div>
                          <div
                            style={{ zIndex: 22 }}
                            className="absolute left-[21%] top-0 w-[58%] aspect-square bg-white rounded-[16px] sm:rounded-[18px] p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.16)] ring-1 ring-black/[0.05]"
                          >
                            <div className="w-full h-full rounded-[11px] sm:rounded-[13px] bg-[#e5e5ea] animate-pulse" />
                          </div>
                        </>
                      )}

                      {!loading && videos.length === 0 && (
                        <div className="absolute left-[21%] top-0 w-[58%] aspect-square bg-white rounded-[18px] p-3 shadow-[0_10px_24px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.06] flex items-center justify-center text-center">
                          <span className="text-xs font-medium text-[#6e6e73]">
                            No projects yet
                          </span>
                        </div>
                      )}

                      {!loading &&
                        peekSlots.map((slot, idx) => (
                          <motion.div
                            key={slot.item.id}
                            initial={
                              hasOpenedOnce
                                ? {
                                    y: -95,
                                    x: slot.hoverX * 1.8,
                                    scale: 1.08,
                                    rotate: slot.hoverRotate * 1.2,
                                    opacity: 0,
                                  }
                                : false
                            }
                            animate={{
                              opacity: 1,
                              x: folderHovered ? slot.hoverX : slot.restX,
                              y: folderHovered ? slot.hoverY : slot.restY,
                              rotate: folderHovered
                                ? slot.hoverRotate
                                : slot.restRotate,
                              scale: folderHovered ? 1.03 : 1,
                            }}
                            exit={{
                              y: -125,
                              x: slot.hoverX * 2.2,
                              scale: 1.12,
                              rotate: slot.hoverRotate * 1.3,
                              opacity: 0,
                              transition: {
                                duration: 0.34,
                                ease: EASE_APPLE,
                              },
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 260,
                              damping: 24,
                              delay:
                                isReturningToFolder && !folderHovered
                                  ? 0.14 + idx * 0.04
                                  : 0,
                            }}
                            style={{ zIndex: slot.zIndex }}
                            className={`absolute ${slot.posClass} aspect-square bg-white rounded-[16px] sm:rounded-[18px] p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.15)] ring-1 ring-black/[0.05] will-change-transform`}
                          >
                            <div className="w-full h-full rounded-[11px] sm:rounded-[13px] overflow-hidden bg-[#f5f5f7]">
                              <img
                                src={slot.item.thumbnailUrl || slot.item.url}
                                alt={slot.item.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </motion.div>
                        ))}
                    </div>

                    {/* Front Folder Pocket (rises & shuts on close, tilts open & drops away on open) */}
                    <motion.div
                      initial={
                        hasOpenedOnce
                          ? { rotateX: -28, y: 45, scale: 0.9, opacity: 0 }
                          : false
                      }
                      animate={{
                        rotateX: folderHovered ? -10 : 0,
                        y: 0,
                        scale: 1,
                        opacity: 1,
                      }}
                      exit={{
                        rotateX: -28,
                        y: 45,
                        scale: 0.9,
                        opacity: 0,
                        transition: { duration: 0.32, ease: EASE_APPLE },
                      }}
                      transition={
                        isReturningToFolder
                          ? {
                              duration: 0.42,
                              delay: 0.1,
                              ease: EASE_APPLE,
                            }
                          : { type: "spring", stiffness: 250, damping: 24 }
                      }
                      style={{ transformOrigin: "bottom center" }}
                      className="absolute inset-x-0 bottom-0 h-[58%] z-30 will-change-transform"
                    >
                      {/* Lightweight static bottom shadow under pocket */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 bottom-0 h-8 rounded-[20px] shadow-[0_16px_30px_rgba(15,23,42,0.16)]"
                      />

                      <div
                        style={{ clipPath: "url(#ios-folder-front-clip)" }}
                        className="relative w-full h-full bg-gradient-to-b from-[#5b606b]/90 via-[#8e93a0]/85 to-white/95"
                      >
                        {/* Top Glossy Meniscus Specular Sheen */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-white/40 to-transparent"
                        />

                        {/* White Lower Band Glow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-white via-white/95 to-transparent"
                        />

                        {/* Crisp White Rim Stroke */}
                        <svg
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 w-full h-full"
                        >
                          <path
                            d={FOLDER_FLAP_PATH}
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2.5"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>

                        {/* Pocket Content: Project Pack Title Inside, *Kidoskie. Bottom-Left, Circle Badge Bottom-Right */}
                        <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 pt-5 sm:pt-6">
                          {/* Center-Left Project Pack Title Inside Folder */}
                          <div className="text-left">
                            <h3 className="text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] text-white leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                              Project Pack
                            </h3>
                            <p className="text-[11px] sm:text-xs font-medium text-white/80 mt-0.5">
                              2026 · Projects &amp; .AEP
                            </p>
                          </div>

                          {/* Bottom Row: *Kidoskie. Left + Dark Circle Button Right */}
                          <div className="flex items-end justify-between gap-2">
                            <span className="text-[10px] sm:text-[11px] font-medium text-[#1d1d1f]/80 tracking-[-0.01em]">
                              *Kidoskie.
                            </span>

                            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#242427] border-[2.5px] border-white shadow-[0_6px_14px_rgba(0,0,0,0.18)] flex items-center justify-center group-hover:scale-105 transition-transform">
                              <GoogleDriveMark className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="folder-cards-tray"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 1,
                    transition: { duration: 0.42 },
                  }}
                  className="w-full py-5 sm:py-7"
                >
                  {/* Scalable Category Filter Pills (shown when 2+ categories exist) */}
                  {uniqueCategories.length >= 2 && (
                    <div className="mb-5 flex flex-wrap items-center justify-center gap-1.5">
                      {categories.map((cat) => {
                        const isSelected = effectiveCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setFlippedIds([]);
                              setActiveCategory(cat);
                            }}
                            className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#1d1d1f] text-white"
                                : "ios-clear-pill text-[#6e6e73] hover:text-[#1d1d1f]"
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Cards Pulled UPWARD From the Lower Folder Mouth Position */}
                  {filteredVideos.length === 0 ? (
                    <div className="py-12 text-center">
                      <p className="text-sm font-medium text-[#6e6e73]">
                        No projects in this folder yet.
                      </p>
                    </div>
                  ) : (
                    <div className={`grid gap-4 sm:gap-5 ${gridClassName}`}>
                      {filteredVideos.map((item, idx) => {
                        const isFlipped = flippedIds.includes(item.id);
                        const cols = Math.min(
                          Math.max(filteredVideos.length, 1),
                          4
                        );
                        const col = idx % cols;
                        const colMid = (cols - 1) / 2;
                        const fromX = (colMid - col) * 120;
                        const startTilt = (col - colMid) * 9;

                        return (
                          <motion.div
                            key={item.id}
                            initial={{
                              opacity: 0,
                              scale: 0.42,
                              x: fromX,
                              y: 110,
                              rotate: startTilt,
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              x: 0,
                              y: 0,
                              rotate: 0,
                            }}
                            exit={{
                              x: [0, fromX * 0.6, fromX],
                              y: [0, -22, 95],
                              scale: [1, 0.7, 0.38],
                              rotate: [0, startTilt * 0.6, startTilt],
                              opacity: [1, 1, 0],
                              transition: {
                                duration: 0.38,
                                times: [0, 0.65, 1],
                                delay: Math.min(idx * 0.03, 0.12),
                                ease: EASE_APPLE,
                              },
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 185,
                              damping: 20,
                              mass: 0.88,
                              delay: 0.08 + Math.min(idx * 0.065, 0.42),
                            }}
                            style={{ perspective: "1200px" }}
                          >
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={() => toggleCardFlip(item.id)}
                              onKeyDown={(e) => {
                                if (
                                  e.target === e.currentTarget &&
                                  (e.key === "Enter" || e.key === " ")
                                ) {
                                  e.preventDefault();
                                  toggleCardFlip(item.id);
                                }
                              }}
                              aria-label={
                                isFlipped
                                  ? `Flip ${item.title} back to cover`
                                  : `Flip ${item.title} card`
                              }
                              className="group cursor-pointer select-none rounded-[24px] focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                            >
                              {/* Dedicated 180° 3D Flip Surface */}
                              <motion.div
                                animate={{ rotateY: isFlipped ? 180 : 0 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 180,
                                  damping: 22,
                                  mass: 0.85,
                                }}
                                style={{ transformStyle: "preserve-3d" }}
                                className="relative w-full"
                              >
                                {/* Front Face: Uncropped Artwork Card */}
                                <div
                                  style={{
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                  }}
                                  className="relative rounded-[24px] bg-white p-2.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.06] flex flex-col justify-between"
                                >
                                  <div className="relative w-full aspect-square rounded-[18px] bg-[#f5f5f7] overflow-hidden">
                                    <img
                                      src={item.thumbnailUrl || item.url}
                                      alt={item.title}
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                    />

                                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-[#1d1d1f] text-[10px] font-medium px-2.5 py-0.5 rounded-full shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                      <span>Flip</span>
                                      <RotateCw className="w-3 h-3" />
                                    </span>
                                  </div>

                                  <div className="pt-3 px-1 pb-1 flex items-center justify-between gap-2">
                                    <h3 className="text-[13px] sm:text-sm font-semibold text-[#1d1d1f] tracking-[-0.015em] truncate">
                                      {item.title}
                                    </h3>
                                    <span className="shrink-0 bg-[#f5f5f7] text-[#1d1d1f] text-[11px] font-semibold px-2.5 py-1 rounded-full">
                                      {formatCompactPrice(item.price, item)}
                                    </span>
                                  </div>
                                </div>

                                {/* Back Face: Project Summary & Actions */}
                                <div
                                  style={{
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                    transform: "rotateY(180deg)",
                                  }}
                                  className="!absolute inset-0 rounded-[24px] bg-white p-5 shadow-[0_22px_46px_-14px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.08] flex flex-col justify-between text-left"
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center justify-between gap-2 mb-3">
                                      <span className="text-[10px] font-medium bg-[#f5f5f7] text-[#6e6e73] px-2.5 py-0.5 rounded-full truncate">
                                        {item.category || "AMV"}
                                      </span>
                                      <span className="text-xs font-semibold text-[#1d1d1f] shrink-0">
                                        {formatPrice(item.price, item)}
                                      </span>
                                    </div>

                                    <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#1d1d1f] leading-snug line-clamp-2">
                                      {item.title}
                                    </h3>

                                    <p className="text-xs text-[#6e6e73] leading-relaxed mt-2.5 line-clamp-4">
                                      {item.summary ||
                                        item.description ||
                                        "After Effects .AEP project file — organized layers, custom shake, color correction & plugins ready to study and reuse."}
                                    </p>
                                  </div>

                                  <div className="flex flex-col gap-1.5 pt-2">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedProject(item);
                                      }}
                                      className="w-full min-h-[40px] rounded-full bg-[#1d1d1f] hover:bg-[#333336] text-white text-xs font-medium py-2.5 px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                                    >
                                      <span>Open Full Details</span>
                                      <ArrowUpRight className="w-3.5 h-3.5" />
                                    </button>

                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setFlippedIds((prev) =>
                                          prev.filter((x) => x !== item.id)
                                        );
                                      }}
                                      className="inline-flex items-center justify-center gap-1 w-full text-[11px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] py-1 transition-colors cursor-pointer"
                                    >
                                      <RotateCw className="w-3 h-3" />
                                      <span>Flip back</span>
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Stage Bottom Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2">
            {/* Bottom Left: Instagram Link */}
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ios-clear-pill group inline-flex flex-col text-[#1d1d1f] px-3.5 py-2 rounded-2xl hover:opacity-85 transition-opacity"
            >
              <span className="text-[10px] sm:text-[11px] font-medium text-[#6e6e73]">
                Get link on Instagram
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold tracking-[-0.02em] mt-0.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{igHandle}</span>
              </span>
            </a>

            {/* Center Hint when Folder Open */}
            {folderOpen && filteredVideos.length > 0 && (
              <span className="hidden sm:inline-block text-xs font-medium text-[#6e6e73]">
                Click any card to flip
              </span>
            )}

            {/* Bottom Right: Micro Label */}
            <div className="ios-clear-pill px-3.5 py-2 rounded-2xl text-right text-[11px] sm:text-xs font-semibold leading-tight text-[#1d1d1f]">
              <p>Creative &amp; Dev</p>
              <p className="text-[#6e6e73] font-medium">.AEP · Web · Scripts</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Clean Apple Detail Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
                onWheel={(e) => e.stopPropagation()}
                onClick={() => setSelectedProject(null)}
              >
                <div className="absolute inset-0 bg-black/45 backdrop-blur-md" />

                <motion.div
                  initial={{ scale: 0.96, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.96, opacity: 0, y: 12 }}
                  transition={{ duration: 0.24, ease: EASE_APPLE }}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-modal-title"
                  className="relative z-10 bg-white rounded-[28px] sm:rounded-[32px] max-w-4xl w-full max-h-[88vh] overflow-hidden flex flex-col md:flex-row shadow-[0_32px_80px_-20px_rgba(0,0,0,0.35)] border border-black/[0.08]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Left Media Pane */}
                  <div className="md:w-[48%] bg-[#f5f5f7] p-4 sm:p-6 flex items-center justify-center shrink-0 border-b md:border-b-0 md:border-r border-black/[0.06]">
                    <img
                      src={selectedProject.thumbnailUrl || selectedProject.url}
                      alt={selectedProject.title}
                      className="w-full h-auto max-h-[340px] md:max-h-[calc(88vh-48px)] object-contain rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                    />
                  </div>

                  {/* Right Details Pane */}
                  <div className="md:w-[52%] flex-1 min-h-0 flex flex-col overflow-y-auto bg-white">
                    <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-black/[0.06]">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-[#6e6e73]">
                          {isShowcaseItem(selectedProject)
                            ? "Project Showcase"
                            : "Project File"}
                        </span>
                        {selectedProject.category && (
                          <span className="bg-[#f5f5f7] text-[#1d1d1f] text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                            {selectedProject.category}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        aria-label="Close project details"
                        className="min-w-[36px] min-h-[36px] rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-6 space-y-5">
                      <div>
                        <h3
                          id="project-modal-title"
                          className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight text-[#1d1d1f]"
                        >
                          {selectedProject.title}
                        </h3>
                        <p className="text-lg font-medium text-[#6e6e73] mt-1">
                          {formatPrice(selectedProject.price, selectedProject)}
                        </p>
                      </div>

                      {selectedProject.projectUrl ? (
                        <a
                          href={selectedProject.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          id="buy-now-btn"
                          className="w-full min-h-[44px] rounded-full bg-[#1d1d1f] hover:bg-[#333336] text-white text-sm font-medium px-5 py-3 flex items-center justify-center gap-2 transition-colors"
                        >
                          <span>View Project</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <a
                          href={discordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          id="buy-now-btn"
                          className="w-full min-h-[44px] rounded-full bg-[#1d1d1f] hover:bg-[#333336] text-white text-sm font-medium px-5 py-3 flex items-center justify-center gap-2 transition-colors"
                        >
                          <span>
                            {isShowcaseItem(selectedProject)
                              ? "Ask / Collaborate via Discord"
                              : "Order via Discord"}
                          </span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}

                      {(selectedProject.tiktokUrl || selectedProject.igUrl) && (
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tiktokUrl && (
                            <a
                              href={selectedProject.tiktokUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 min-w-[140px] min-h-[44px] rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-medium px-4 py-2.5 flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>Watch on TikTok</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#6e6e73]" />
                            </a>
                          )}
                          {selectedProject.igUrl && (
                            <a
                              href={selectedProject.igUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 min-w-[140px] min-h-[44px] rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-medium px-4 py-2.5 flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>Watch on Instagram</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#6e6e73]" />
                            </a>
                          )}
                        </div>
                      )}

                      {selectedProject.orderInfo && (
                        <div className="bg-[#f5f5f7] rounded-2xl p-4">
                          <p className="text-xs font-semibold text-[#1d1d1f] mb-1.5">
                            How to Order
                          </p>
                          <p className="text-xs sm:text-[13px] text-[#6e6e73] whitespace-pre-wrap leading-relaxed">
                            {selectedProject.orderInfo}
                          </p>
                        </div>
                      )}

                      {selectedProject.description && (
                        <div className="bg-[#f5f5f7] rounded-2xl p-4">
                          <p className="text-xs font-semibold text-[#1d1d1f] mb-1.5">
                            {isShowcaseItem(selectedProject)
                              ? "About & Tech Stack"
                              : "Included & Required Plugins"}
                          </p>
                          <p className="text-xs sm:text-[13px] text-[#6e6e73] whitespace-pre-wrap leading-relaxed">
                            {selectedProject.description}
                          </p>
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
    </section>
  );
}
