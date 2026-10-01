"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Plasma from "./Plasma";

const socialLinks = [
  {
    id: "discord",
    label: "Discord",
    command: "ALL-OUT ATTACK",
    href: "https://discord.gg/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
      </svg>
    ),
    brandColor: "#5865F2",
  },
  {
    id: "spotify",
    label: "Spotify",
    command: "BGM SELECT",
    href: "https://open.spotify.com/user/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
    brandColor: "#1DB954",
  },
  {
    id: "tiktok",
    label: "TikTok",
    command: "GUN / REELS",
    href: "https://tiktok.com/@kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
      </svg>
    ),
    brandColor: "#ff0050",
  },
  {
    id: "instagram",
    label: "Instagram",
    command: "PERSONA",
    href: "https://instagram.com/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
    brandColor: "#E4405F",
  },
  {
    id: "linktree",
    label: "Linktree",
    command: "ITEMS / LINKS",
    href: "https://linktr.ee/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="m13.736 5.853 4.005-4.117 2.325 2.38-4.2 4.005h5.908v3.305h-5.937l4.229 4.108-2.325 2.334-5.74-5.769-5.741 5.769-2.325-2.325 4.229-4.108H2.226V8.121h5.909l-4.2-4.005 2.324-2.38 4.005 4.117V0h3.472zm-3.472 10.306h3.472V24h-3.472z" />
      </svg>
    ),
    brandColor: "#43E55E",
  },
  {
    id: "roblox",
    label: "Roblox",
    command: "CO-OP REALM",
    href: "https://www.roblox.com/users/profile",
    icon: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="w-5 h-5">
        <path d="M118.9 0L0 393.2 393.1 512 512 118.8 118.9 0zm167 337.9l-97.5-25.5 25.5-97.5 97.5 25.5-25.5 97.5z" />
      </svg>
    ),
    brandColor: "#ffffff",
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-80px" });
  const [dynamicLinks, setDynamicLinks] = useState(socialLinks);
  const [elapsed, setElapsed] = useState(16);

  // Fetch social links from API
  useEffect(() => {
    fetch("/api/socials")
      .then((r) => r.json())
      .then((data) => {
        const merged = socialLinks.map((s) => {
          const match = data.find((d) => d.id === s.id);
          return match ? { ...s, href: match.href } : s;
        });
        setDynamicLinks(merged);
      })
      .catch(() => {});
  }, []);

  // Update elapsed time for the Spotify player
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => (prev >= 191 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 py-24 px-6 overflow-hidden">
      {/* Background Halftone */}
      <div className="absolute inset-0 pointer-events-none p5-halftone opacity-20" />

      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-3">
            <span className="section-label">★ TRANSMISSION &amp; CALLING CARD ★</span>
          </div>

          <h2
            className="text-4xl sm:text-6xl font-black text-white italic tracking-wider -skew-x-12 uppercase drop-shadow-[3px_3px_0px_#e60012] mb-3 font-p5"
          >
            DISPATCH CALLING CARD
          </h2>

          <div className="w-32 h-1 bg-[#e60012] mx-auto mb-4 -skew-x-12" />

          <p className="text-white/70 text-sm sm:text-base font-medium">
            Ready to collaborate or commission a high-octane edit? Reach out through cognitive frequencies.
          </p>
        </motion.div>

        {/* Persona 5 Calling Card Profile Box */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full relative text-left bg-[#0f0f14] border-3 border-[#e60012] -skew-x-4 shadow-[8px_8px_0px_#000000] overflow-hidden"
        >
          {/* Top Red Caution Ribbon */}
          <div className="bg-[#e60012] px-5 py-2.5 flex items-center justify-between border-b-2 border-black">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#ffe600] animate-ping" />
              <span
                className="font-black text-sm text-white uppercase tracking-widest skew-x-4 font-p5"
              >
                PHANTOM THIEVES CALLING CARD
              </span>
            </div>
            <span className="text-black font-mono text-xs font-black tracking-wider uppercase bg-[#ffe600] px-2 py-0.5 border border-black font-p5">
              TARGET LOCKED
            </span>
          </div>

          {/* Banner Media / Video */}
          <div className="h-32 w-full relative bg-[#181822] overflow-hidden border-b-2 border-white/20">
            <video
              src="/banner.mp4"
              className="w-full h-full object-cover opacity-75"
              autoPlay
              muted
              loop
              playsInline
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f14] via-transparent to-transparent" />
          </div>

          {/* Profile Area */}
          <div className="p-6 relative">
            <div className="flex justify-between items-start -mt-16 mb-4">
              {/* Slanted Avatar with Red Comic Frame */}
              <div className="relative">
                <div className="absolute inset-0 bg-[#e60012] translate-x-1.5 translate-y-1.5" />
                <div className="w-22 h-22 bg-black border-3 border-white overflow-hidden relative shadow-[4px_4px_0px_#000]">
                  <img src="/profile.png" alt="KID" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Status / Level Tag */}
              <div className="bg-black border-2 border-[#ffe600] px-3 py-1.5 text-right shadow-[3px_3px_0px_#e60012]">
                <span className="text-[10px] text-white/50 block font-mono font-bold">STATUS</span>
                <span
                  className="text-sm font-black text-[#ffe600] uppercase tracking-wider font-p5"
                >
                  ★ READY TO STEAL HEARTS
                </span>
              </div>
            </div>

            {/* Profile Name & Title */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <h3
                  className="text-3xl font-black text-white uppercase italic tracking-wider drop-shadow-[2px_2px_0px_#e60012] font-p5"
                >
                  KIDOSKIEE
                </h3>
                <span className="bg-[#e60012] text-white text-[11px] font-black px-2 py-0.5 border border-black">
                  LVL 99
                </span>
              </div>
              <p className="text-xs font-mono text-white/60 font-semibold tracking-wider uppercase">
                AMV CRAFTSMAN // COGNITIVE MOTION DESIGNER
              </p>
            </div>

            {/* Spotify Activity Overlay (Persona 5 Velvet Radio Style) */}
            <div className="bg-black p-3.5 border-2 border-white/20 mb-6 shadow-[4px_4px_0px_#000]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#1DB954]">●</span>
                  <span
                    className="text-xs font-black text-white uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    PHANTOM VELVET RADIO // SPOTIFY
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#ffe600] font-bold">NOW PLAYING</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#181822] border border-[#e60012] overflow-hidden flex-shrink-0">
                  <img
                    src="/spotify-cover.jpg"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop";
                    }}
                    alt="Japanese Lofi Vibe"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-black text-white uppercase truncate tracking-wide">
                    Japanese Lofi Vibe
                  </h4>
                  <p className="text-[11px] text-white/60 truncate font-mono">Ambient Cognitive Track</p>
                  
                  {/* Gauge */}
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[10px] font-mono text-white/40">{formatTime(elapsed)}</span>
                    <div className="flex-1 h-1.5 bg-[#202026] overflow-hidden border border-white/20">
                      <div
                        className="h-full bg-[#e60012]"
                        style={{ width: `${(elapsed / 191) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-white/40">03:11</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Battle Command Social Links */}
            <div>
              <p
                className="text-xs font-black text-[#ffe600] uppercase tracking-wider mb-3"
                style={{ fontFamily: "var(--font-bebas)" }}
              >
                SELECT BATTLE COMMAND // SOCIAL FREQUENCIES:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {dynamicLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`social-icon-${link.id}`}
                    className="flex items-center gap-2 p-2.5 bg-black border border-white/20 hover:border-[#e60012] hover:bg-[#e60012] hover:text-white transition-all group"
                  >
                    <div className="text-[#ffe600] group-hover:text-white transition-colors">
                      {link.icon}
                    </div>
                    <div className="flex flex-col min-w-0 leading-tight">
                      <span
                        className="text-xs font-black uppercase tracking-wider text-white group-hover:text-white truncate"
                        style={{ fontFamily: "var(--font-bebas)" }}
                      >
                        {link.label}
                      </span>
                      <span className="text-[9px] font-mono text-white/50 group-hover:text-black font-bold uppercase truncate">
                        {link.command}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </motion.div>

        {/* Footer note */}
        <p
          className="text-center text-[#ffe600] text-xs font-mono font-bold tracking-widest mt-8 uppercase"
        >
          ★ CLICK ANY COMMAND FREQUENCY TO INITIATE CONTACT ★
        </p>
      </div>
    </section>
  );
}
