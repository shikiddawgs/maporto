"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  RotateCw,
} from "lucide-react";

const EASE_APPLE = [0.22, 1, 0.36, 1];

const FAN_CARD_VARIANTS = {
  deckHidden: {
    opacity: 0,
    rotateY: -40,
    rotate: -2,
    x: -64,
    y: 12,
    scale: 0.9,
  },
  enter: ({ direction: dir, restRotate }) => ({
    opacity: 0,
    rotateY: dir > 0 ? 60 : -60,
    rotate: restRotate + (dir > 0 ? 6 : -6),
    x: dir > 0 ? 36 : -40,
    y: 8,
    scale: 0.92,
  }),
  visible: ({ rotate, x, y, scale, slotIndex, dealt, isHovered }) => ({
    opacity: 1,
    rotateY: 0,
    rotate,
    x,
    y,
    scale,
    transition: {
      duration: isHovered ? 0.28 : 0.52,
      delay: !dealt && !isHovered ? 0.1 + slotIndex * 0.09 : 0,
      ease: EASE_APPLE,
    },
  }),
  exit: ({ direction: dir, restRotate }) => ({
    opacity: 0,
    rotateY: dir > 0 ? -55 : 55,
    rotate: restRotate + (dir > 0 ? -8 : 8),
    x: dir > 0 ? -40 : 36,
    y: 12,
    scale: 0.9,
    transition: { duration: 0.36, ease: EASE_APPLE },
  }),
};

function formatPrice(price) {
  if (!price || price <= 0) return "Free";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatCompactPrice(price) {
  if (!price || price <= 0) return "Free";
  if (price >= 1000) {
    const thousands = price / 1000;
    const formatted = Number.isInteger(thousands)
      ? thousands
      : thousands.toFixed(1).replace(/\.0$/, "");
    return `Rp ${formatted}K`;
  }
  return formatPrice(price);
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

const FAN_SLOTS = [
  {
    posClass:
      "left-[72px] top-[24px] w-[112px] h-[162px] sm:left-[152px] sm:top-[42px] sm:w-[198px] sm:h-[284px] md:left-[190px] md:top-[52px] md:w-[242px] md:h-[346px]",
    baseZ: 30,
    restRotate: -7,
    hoverRotate: -3,
    hoverX: 0,
    hoverY: -12,
    hoverScale: 1.03,
  },
  {
    posClass:
      "left-[114px] top-[40px] w-[104px] h-[150px] sm:left-[250px] sm:top-[68px] sm:w-[186px] sm:h-[266px] md:left-[314px] md:top-[84px] md:w-[226px] md:h-[324px]",
    baseZ: 18,
    restRotate: 11,
    hoverRotate: 7,
    hoverX: 10,
    hoverY: -14,
    hoverScale: 1.02,
  },
  {
    posClass:
      "left-[134px] top-[60px] w-[96px] h-[138px] sm:left-[304px] sm:top-[102px] sm:w-[170px] sm:h-[244px] md:left-[396px] md:top-[128px] md:w-[206px] md:h-[296px]",
    baseZ: 10,
    restRotate: 24,
    hoverRotate: 19,
    hoverX: 12,
    hoverY: -14,
    hoverScale: 1.02,
  },
];

export default function Portfolio() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deckOffset, setDeckOffset] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [flippedId, setFlippedId] = useState(null);
  const [hasInitialDealt, setHasInitialDealt] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [discordUrl, setDiscordUrl] = useState(
    "https://discord.com/users/1073982991082209330"
  );
  const [igUrl, setIgUrl] = useState("https://www.instagram.com/kitdd._/");
  const [igHandle, setIgHandle] = useState("kitdd._");

  const gridRef = useRef(null);
  const stageRef = useRef(null);
  const stageInView = useInView(stageRef, { once: false, amount: 0.15 });

  useEffect(() => {
    if (!stageInView) {
      const resetTimer = setTimeout(() => {
        setHasInitialDealt(false);
        setFlippedId(null);
      }, 150);
      return () => clearTimeout(resetTimer);
    }
    if (loading || videos.length === 0 || hasInitialDealt) {
      return;
    }
    const timer = setTimeout(() => {
      setHasInitialDealt(true);
    }, 650);
    return () => clearTimeout(timer);
  }, [stageInView, loading, videos.length, hasInitialDealt]);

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

  const handlePrev = useCallback(() => {
    if (videos.length <= 1) return;
    setHasInitialDealt(true);
    setDirection(-1);
    setFlippedId(null);
    setDeckOffset((prev) => (prev - 1 + videos.length) % videos.length);
  }, [videos.length]);

  const handleNext = useCallback(() => {
    if (videos.length <= 1) return;
    setHasInitialDealt(true);
    setDirection(1);
    setFlippedId(null);
    setDeckOffset((prev) => (prev + 1) % videos.length);
  }, [videos.length]);

  const handleCardActivate = useCallback(
    (item, slotIndex) => {
      if (slotIndex === 0) {
        setFlippedId((prev) => (prev === item.id ? null : item.id));
        return;
      }
      if (videos.length <= 1) return;
      setHasInitialDealt(true);
      setDirection(1);
      setFlippedId(null);
      setDeckOffset((prev) => (prev + slotIndex) % videos.length);
    },
    [videos.length]
  );

  const scrollToGrid = () => {
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const fanCount = Math.min(3, videos.length);
  const visibleFanVideos = Array.from({ length: fanCount }, (_, idx) => {
    const item = videos[(deckOffset + idx) % videos.length];
    return { item, slotIndex: idx };
  });

  return (
    <section
      id="projects"
      className="bg-[#f5f5f7] py-20 sm:py-28 lg:py-32 px-4 sm:px-8"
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
              My Project
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1d1d1f]">
              Project Packs.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#6e6e73] max-w-sm leading-relaxed">
            After Effects .aep files, transitions, and color setups — click the
            front card to flip or inspect details.
          </p>
        </motion.div>

        {/* Centerpiece: Neutral Gray Fanned Card Deck Stage */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE_APPLE }}
          className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#c7c8cd] to-[#bcbdc2] p-4 sm:p-8 md:p-10 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]"
        >
          {/* Top Stage Header (4-point sparkle + pack counter) */}
          <div className="flex items-center justify-between">
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 sm:w-9 sm:h-9 text-white/95"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 1c1 9 6 14 15 15-9 1-14 6-15 15-1-9-6-14-15-15 9-1 14-6 15-15z" />
            </svg>

            <span className="bg-white/75 backdrop-blur-sm text-[#1d1d1f] text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full shadow-xs">
              {loading ? "Loading..." : `${videos.length} Releases`}
            </span>
          </div>

          {/* 3D Perspective Fanned Card Deck Container */}
          <div
            style={{ perspective: "1400px" }}
            className="relative mx-auto my-6 sm:my-8 w-[256px] h-[238px] sm:w-[520px] sm:h-[385px] md:w-[660px] md:h-[455px]"
          >
            {/* Anchor Card (Upright White Cover Card on Left) */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={
                stageInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              transition={{ duration: 0.55, ease: EASE_APPLE }}
              className="absolute left-0 top-[8px] w-[116px] h-[168px] sm:left-[12px] sm:top-[18px] sm:w-[208px] sm:h-[296px] md:left-[16px] md:top-[20px] md:w-[254px] md:h-[360px] z-20 bg-white rounded-[20px] sm:rounded-[28px] md:rounded-[32px] p-3.5 sm:p-6 md:p-7 flex flex-col justify-between shadow-[0_24px_50px_-14px_rgba(0,0,0,0.22),0_4px_12px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.05] select-none"
            >
              <div>
                <div className="flex items-center justify-between mb-2 sm:mb-4">
                  <span className="text-[10px] sm:text-xs md:text-[13px] font-semibold text-[#1d1d1f]">
                    New
                  </span>
                  <button
                    type="button"
                    onClick={scrollToGrid}
                    aria-label="Jump to all releases"
                    title="View all releases"
                    className="text-[#1d1d1f]/75 hover:text-[#1d1d1f] text-xs sm:text-sm tracking-widest leading-none px-1 py-0.5 rounded-full hover:bg-black/[0.05] transition-colors cursor-pointer"
                  >
                    •••
                  </button>
                </div>

                <h3 className="text-[18px] sm:text-[30px] md:text-[36px] font-bold tracking-[-0.035em] leading-[1.03] text-[#1d1d1f]">
                  Project
                  <br />
                  Pack
                </h3>
                <p className="text-[12px] sm:text-[18px] md:text-[21px] font-normal text-[#1d1d1f]/75 mt-0.5 sm:mt-1">
                  2026
                </p>
              </div>

              <div>
                <GoogleDriveMark className="w-4 h-4 sm:w-7 sm:h-7 md:w-8 md:h-8 mb-1 sm:mb-2" />
                <p className="text-[8px] sm:text-[11px] font-medium text-[#6e6e73] leading-tight">
                  Available Now on
                </p>
                <p className="text-[11px] sm:text-[16px] md:text-[18px] font-bold tracking-[-0.02em] text-[#1d1d1f] leading-tight">
                  Google Drive
                </p>
              </div>
            </motion.div>

            {/* Loading Placeholder Fan */}
            {loading &&
              FAN_SLOTS.map((slot, idx) => (
                <div
                  key={`skeleton-${idx}`}
                  style={{
                    zIndex: slot.baseZ,
                    transform: `rotate(${slot.restRotate}deg)`,
                  }}
                  className={`absolute ${slot.posClass} bg-white rounded-[18px] sm:rounded-[26px] md:rounded-[30px] p-1 sm:p-1.5 shadow-[0_20px_42px_-12px_rgba(0,0,0,0.2)] ring-1 ring-black/[0.05]`}
                >
                  <div className="w-full h-full rounded-[14px] sm:rounded-[21px] md:rounded-[24px] bg-[#ececef] animate-pulse" />
                </div>
              ))}

            {/* Empty State Card */}
            {!loading && videos.length === 0 && (
              <div
                style={{ zIndex: 30, transform: "rotate(-6deg)" }}
                className={`absolute ${FAN_SLOTS[0].posClass} bg-white rounded-[18px] sm:rounded-[26px] md:rounded-[30px] p-1.5 shadow-[0_20px_42px_-12px_rgba(0,0,0,0.22)] ring-1 ring-black/[0.05] flex items-center justify-center text-center`}
              >
                <p className="text-xs sm:text-sm text-[#6e6e73] font-medium px-4">
                  No projects published yet.
                </p>
              </div>
            )}

            {/* Dynamic Fanned Project Cards with 3D Deal, Shuffle & 180° Flip */}
            {!loading && videos.length > 0 && (
              <AnimatePresence initial={false} custom={{ direction }}>
                {visibleFanVideos.map(({ item, slotIndex }) => {
                  const slot = FAN_SLOTS[slotIndex];
                  const isHovered = hoveredSlot === slotIndex;
                  const isFront = slotIndex === 0;
                  const isFlipped = isFront && flippedId === item.id;
                  const cardCustom = {
                    direction,
                    restRotate: slot.restRotate,
                    rotate: isHovered ? slot.hoverRotate : slot.restRotate,
                    x: isHovered ? slot.hoverX : 0,
                    y: isHovered ? slot.hoverY : 0,
                    scale: isHovered ? slot.hoverScale : 1,
                    slotIndex,
                    dealt: hasInitialDealt,
                    isHovered,
                  };

                  return (
                    <motion.div
                      key={item.id}
                      custom={cardCustom}
                      variants={FAN_CARD_VARIANTS}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleCardActivate(item, slotIndex)}
                      onKeyDown={(e) => {
                        if (
                          e.target === e.currentTarget &&
                          (e.key === "Enter" || e.key === " ")
                        ) {
                          e.preventDefault();
                          handleCardActivate(item, slotIndex);
                        }
                      }}
                      onMouseEnter={() => setHoveredSlot(slotIndex)}
                      onMouseLeave={() => setHoveredSlot(null)}
                      initial={hasInitialDealt ? "enter" : "deckHidden"}
                      animate={stageInView ? "visible" : "deckHidden"}
                      exit="exit"
                      style={{
                        zIndex: slot.baseZ,
                        transformStyle: "preserve-3d",
                      }}
                      aria-label={
                        isFront
                          ? isFlipped
                            ? `Flip ${item.title} back to cover`
                            : `Flip ${item.title} card`
                          : `Bring ${item.title} to front`
                      }
                      className={`group absolute ${slot.posClass} transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none rounded-[18px] sm:rounded-[26px] md:rounded-[30px] focus-visible:outline-2 focus-visible:outline-[#0071e3]`}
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
                        className="relative w-full h-full"
                      >
                        {/* Front Face: Artwork */}
                        <div
                          style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                          }}
                          className="absolute inset-0 bg-white rounded-[18px] sm:rounded-[26px] md:rounded-[30px] p-1 sm:p-1.5 shadow-[0_20px_42px_-12px_rgba(0,0,0,0.26),0_4px_12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06]"
                        >
                          <div className="relative w-full h-full rounded-[14px] sm:rounded-[21px] md:rounded-[24px] overflow-hidden bg-[#f2f2f5]">
                            <img
                              src={item.thumbnailUrl || item.url}
                              alt={item.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                            {/* Subtle Flip Cue on Front Card Hover */}
                            {isFront && (
                              <span className="absolute top-2 right-2 sm:top-3 sm:right-3 inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-[#1d1d1f] text-[8px] sm:text-[10px] font-medium px-2 py-0.5 rounded-full shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <span>Flip</span>
                                <RotateCw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                              </span>
                            )}

                            <div className="absolute bottom-2 inset-x-2 sm:bottom-3 sm:inset-x-3 flex items-end justify-between gap-1.5">
                              <span
                                className={`text-[9px] sm:text-xs font-semibold text-white line-clamp-1 drop-shadow-sm transition-opacity duration-200 ${
                                  isFront || isHovered
                                    ? "opacity-100"
                                    : "opacity-0 sm:group-hover:opacity-100"
                                }`}
                              >
                                {item.title}
                              </span>
                              <span className="shrink-0 bg-white/95 text-[#1d1d1f] text-[8px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                                {formatCompactPrice(item.price)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Back Face: Flipped Apple Project Card */}
                        <div
                          style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            transform: "rotateY(180deg)",
                          }}
                          className="absolute inset-0 bg-white rounded-[18px] sm:rounded-[26px] md:rounded-[30px] p-2.5 sm:p-5 md:p-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.28),0_4px_12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.08] flex flex-col justify-between text-left"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center justify-between gap-1.5 mb-1.5 sm:mb-3">
                              <span className="text-[8px] sm:text-[10px] font-medium bg-[#f5f5f7] text-[#6e6e73] px-1.5 sm:px-2.5 py-0.5 rounded-full truncate">
                                {item.category || "AMV"}
                              </span>
                              <span className="text-[9px] sm:text-xs font-semibold text-[#1d1d1f] shrink-0">
                                {formatCompactPrice(item.price)}
                              </span>
                            </div>

                            <h3 className="text-[11px] sm:text-base md:text-lg font-semibold tracking-[-0.02em] text-[#1d1d1f] leading-tight line-clamp-2">
                              {item.title}
                            </h3>

                            <p className="hidden sm:block text-[11px] md:text-xs text-[#6e6e73] leading-relaxed mt-2 line-clamp-3">
                              After Effects .AEP project file — organized layers,
                              custom shakes, color correction &amp; plugins
                              ready to study.
                            </p>
                          </div>

                          <div className="flex flex-col gap-1 sm:gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(item);
                              }}
                              className="w-full rounded-full bg-[#1d1d1f] hover:bg-[#333336] text-white text-[9px] sm:text-xs font-medium py-1.5 sm:py-2.5 px-2 sm:px-3 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            >
                              <span className="sm:hidden">Details</span>
                              <span className="hidden sm:inline">
                                Open Full Details
                              </span>
                              <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setFlippedId(null);
                              }}
                              className="hidden sm:inline-flex items-center justify-center gap-1 w-full text-[10px] sm:text-[11px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] py-1 transition-colors cursor-pointer"
                            >
                              <RotateCw className="w-3 h-3" />
                              <span>Flip back</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
          </div>

          {/* Stage Bottom Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {/* Bottom Left: Instagram Link */}
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-col text-[#1d1d1f] hover:opacity-80 transition-opacity"
            >
              <span className="text-[10px] sm:text-[11px] font-medium text-[#1d1d1f]/65">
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

            {/* Bottom Center: Deck Cycle Controls */}
            {videos.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#1d1d1f] shadow-sm transition-all cursor-pointer flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium text-[#1d1d1f]/75 tabular-nums min-w-[44px] text-center">
                  {String((deckOffset % videos.length) + 1).padStart(2, "0")} /{" "}
                  {String(videos.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#1d1d1f] shadow-sm transition-all cursor-pointer flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Bottom Right: Micro Label */}
            <div className="text-right text-[11px] sm:text-xs font-semibold leading-tight text-[#1d1d1f]/80">
              <p>After Effects</p>
              <p className="text-[#1d1d1f]/60 font-medium">.AEP Files</p>
            </div>
          </div>
        </motion.div>

        {/* All Releases Clean Apple Grid */}
        {!loading && videos.length > 0 && (
          <div
            id="all-projects-grid"
            ref={gridRef}
            className="mt-10 sm:mt-14 scroll-mt-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_APPLE }}
              className="flex items-center justify-between mb-5"
            >
              <p className="text-xs font-medium text-[#6e6e73] uppercase tracking-wider">
                All Releases
              </p>
              <span className="text-xs text-[#86868b]">
                {videos.length} {videos.length === 1 ? "project" : "projects"}
              </span>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {videos.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min((idx % 4) * 0.06, 0.2),
                    ease: EASE_APPLE,
                  }}
                  onClick={() => setSelectedProject(item)}
                  id={`project-card-${item.id}`}
                  className="group text-left bg-white rounded-[22px] overflow-hidden border border-black/[0.06] hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.14)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                >
                  <div className="relative w-full aspect-square bg-[#f5f5f7] overflow-hidden">
                    <img
                      src={item.thumbnailUrl || item.url}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 flex-1 w-full flex flex-col justify-between gap-2.5">
                    <div>
                      {item.category && (
                        <span className="inline-block text-[10px] font-medium text-[#6e6e73] bg-[#f5f5f7] px-2 py-0.5 rounded-full mb-1.5">
                          {item.category}
                        </span>
                      )}
                      <h3 className="text-[15px] font-semibold text-[#1d1d1f] tracking-[-0.015em] line-clamp-1">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-black/[0.05]">
                      <span className="text-xs font-medium text-[#6e6e73]">
                        {formatPrice(item.price)}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#86868b] group-hover:text-[#1d1d1f] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}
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
                          Project File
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
                          {formatPrice(selectedProject.price)}
                        </p>
                      </div>

                      <a
                        href={discordUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        id="buy-now-btn"
                        className="w-full min-h-[44px] rounded-full bg-[#1d1d1f] hover:bg-[#333336] text-white text-sm font-medium px-5 py-3 flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>Order via Discord</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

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
                            Included &amp; Required Plugins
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
