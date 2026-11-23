"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE_APPLE = [0.22, 1, 0.36, 1];

const INITIAL_SOCIAL_LINKS = [
  {
    id: "discord",
    label: "Discord",
    href: "https://discord.com/users/1073982991082209330",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    id: "spotify",
    label: "Spotify",
    href: "https://open.spotify.com/user/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com/@kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/kitdd._/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    id: "linktree",
    label: "Linktree",
    href: "https://linktr.ee/shikidouu",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
        <path d="m13.736 5.853 4.005-4.117 2.325 2.38-4.2 4.005h5.908v3.305h-5.937l4.229 4.108-2.325 2.334-5.74-5.769-5.741 5.769-2.325-2.325 4.229-4.108H2.226V8.121h5.909l-4.2-4.005 2.324-2.38 4.005 4.117V0h3.472zm-3.472 10.306h3.472V24h-3.472z" />
      </svg>
    ),
  },
  {
    id: "roblox",
    label: "Roblox",
    href: "https://www.roblox.com/users/profile",
    icon: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="w-4 h-4 shrink-0">
        <path d="M118.9 0L0 393.2 393.1 512 512 118.8 118.9 0zm167 337.9l-97.5-25.5 25.5-97.5 97.5 25.5-25.5 97.5z" />
      </svg>
    ),
  },
];

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function Contact() {
  const [dynamicLinks, setDynamicLinks] = useState(INITIAL_SOCIAL_LINKS);
  const [elapsed, setElapsed] = useState(16);

  useEffect(() => {
    fetch("/api/socials")
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const merged = INITIAL_SOCIAL_LINKS.map((item) => {
          const match = data.find((d) => d.id === item.id);
          return match?.href ? { ...item, href: match.href } : item;
        });
        setDynamicLinks(merged);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => (prev >= 191 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const spotifyLink =
    dynamicLinks.find((l) => l.id === "spotify")?.href ||
    "https://open.spotify.com";

  return (
    <section
      id="contact"
      className="bg-transparent py-20 sm:py-28 lg:py-32 px-5 sm:px-8"
    >
      <div className="max-w-[760px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_APPLE }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs sm:text-[13px] font-medium text-[#6e6e73] mb-2">
            Contact
          </p>
          <h2 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1d1d1f]">
            Let&apos;s work together.
          </h2>
          <p className="text-sm sm:text-[15px] text-[#6e6e73] mt-3 max-w-md mx-auto leading-relaxed">
            Reach out on Discord or Instagram for commissions, collaborations, or
            After Effects project files.
          </p>
        </motion.div>

        {/* 3D Water-Bubble Glass Window Panel */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_APPLE }}
          className="rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 liquid-bubble g-ring"
        >
          <div className="relative z-10">
            {/* Window Header Bar with Water-Droplet Beads */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335] liquid-bead liquid-bead-shift" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05] liquid-bead liquid-bead-shift" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] liquid-bead liquid-bead-shift" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] liquid-bead liquid-bead-shift" />
              </div>
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.08em] text-[#6e6e73]">
                CONTACT · DIRECT
              </span>
            </div>

            {/* Top Profile Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-[2px] rounded-full g-ring shrink-0">
                  <img
                    src="/profile.png"
                    alt="KIDOSKIEE"
                    className="w-16 h-16 rounded-full object-cover block"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#1d1d1f]">
                    KIDOSKIEE
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6e6e73]">
                    AMV Editor · Motion Designer
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 self-start sm:self-center liquid-bubble-inner px-3.5 py-1.5 rounded-full text-xs font-medium text-[#1d1d1f]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 liquid-bead" />
                <span>Open for commissions</span>
              </div>
            </div>

            <div aria-hidden="true" className="liquid-divider my-5" />

            {/* Compact Spotify Strip */}
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_APPLE }}
              href={spotifyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-bubble-inner g-ring-hover rounded-2xl p-3.5 flex items-center gap-3.5 group"
            >
              <span
                aria-hidden="true"
                className="w-1 h-8 rounded-full bg-white shadow-[0_0_10px_rgba(52,168,83,0.7)] shrink-0"
              />
              <img
                src="/spotify-cover.jpg"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/profile.png";
                }}
                alt="Japanese Lofi Vibe"
                className="w-12 h-12 rounded-xl object-cover shrink-0 bg-white/60"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs sm:text-sm font-semibold text-[#1d1d1f] truncate">
                    Japanese Lofi Vibe
                  </p>
                  <span className="text-[10px] font-medium text-[#86868b] shrink-0">
                    Spotify
                  </span>
                </div>
                <p className="text-[11px] text-[#6e6e73] truncate">
                  Ambient Playlist
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] text-[#86868b] tabular-nums">
                    {formatTime(elapsed)}
                  </span>
                  <div className="flex-1 h-1 bg-black/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1d1d1f] rounded-full transition-all duration-1000 linear"
                      style={{ width: `${(elapsed / 191) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#86868b] tabular-nums">
                    03:11
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#86868b] group-hover:text-[#1d1d1f] transition-colors shrink-0" />
            </motion.a>

            <div aria-hidden="true" className="liquid-divider my-5" />

            {/* Translucent Liquid Bubble Social Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {dynamicLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.05,
                    ease: EASE_APPLE,
                  }}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`social-icon-${link.id}`}
                  className="group liquid-bubble-inner g-ring-hover text-[#1d1d1f] rounded-2xl px-4 py-3.5 transition-all duration-200 flex items-center justify-between min-h-[48px]"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[#6e6e73] group-hover:text-[#1d1d1f] transition-colors">
                      {link.icon}
                    </span>
                    <span className="text-xs sm:text-[13px] font-medium truncate">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868b] group-hover:text-[#1d1d1f] shrink-0 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
