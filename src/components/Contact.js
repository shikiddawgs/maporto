"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Plasma from "./Plasma";

const socialLinks = [
  {
    id: "discord",
    label: "Discord",
    href: "https://discord.gg/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
      </svg>
    ),
    brandColor: "#5865F2",
  },
  {
    id: "spotify",
    label: "Spotify",
    href: "https://open.spotify.com/user/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
    brandColor: "#1DB954",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com/@kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
      </svg>
    ),
    brandColor: "#ff0050",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
    brandColor: "#E4405F",
  },
  {
    id: "linktree",
    label: "Linktree",
    href: "https://linktr.ee/kidoskiee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="m13.736 5.853 4.005-4.117 2.325 2.38-4.2 4.005h5.908v3.305h-5.937l4.229 4.108-2.325 2.334-5.74-5.769-5.741 5.769-2.325-2.325 4.229-4.108H2.226V8.121h5.909l-4.2-4.005 2.324-2.38 4.005 4.117V0h3.472zm-3.472 10.306h3.472V24h-3.472z" />
      </svg>
    ),
    brandColor: "#43E55E",
  },
  {
    id: "roblox",
    label: "Roblox",
    href: "https://www.roblox.com/users/profile",
    icon: (
      <svg viewBox="0 0 512 512" fill="currentColor" className="w-6 h-6">
        <path d="M118.9 0L0 393.2 393.1 512 512 118.8 118.9 0zm167 337.9l-97.5-25.5 25.5-97.5 97.5 25.5-25.5 97.5z" />
      </svg>
    ),
    brandColor: "#393939",
    darkBrandColor: "#e0e0e0",
  },
];

// Floating decorative particles
function FloatingParticles() {
  const particles = [
    { size: 6, x: "10%", y: "15%", delay: 0, duration: 4 },
    { size: 4, x: "85%", y: "20%", delay: 1.5, duration: 5 },
    { size: 8, x: "75%", y: "70%", delay: 0.8, duration: 4.5 },
    { size: 5, x: "20%", y: "80%", delay: 2, duration: 3.5 },
    { size: 3, x: "50%", y: "10%", delay: 0.5, duration: 5.5 },
    { size: 6, x: "90%", y: "50%", delay: 1, duration: 4 },
  ];

  return (
    <>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
            background: "var(--accent-primary)",
            opacity: 0.15,
          }}
          animate={{
            y: [0, -15, 0, 10, 0],
            x: [0, 8, 0, -8, 0],
            scale: [1, 1.3, 1, 0.8, 1],
            opacity: [0.15, 0.3, 0.15, 0.1, 0.15],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [dynamicLinks, setDynamicLinks] = useState(socialLinks);

  // Fetch social links from API
  useEffect(() => {
    fetch("/api/socials")
      .then((r) => r.json())
      .then((data) => {
        // Merge API hrefs with static icon data
        const merged = socialLinks.map((s) => {
          const match = data.find((d) => d.id === s.id);
          return match ? { ...s, href: match.href } : s;
        });
        setDynamicLinks(merged);
      })
      .catch(() => {});
  }, []);

  // Listen to global music player state
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(16); // Start at 00:16

  useEffect(() => {
    // Check initial state
    if (typeof window !== 'undefined' && window.__isMusicPlaying) {
      setIsMusicPlaying(true);
    }

    const handlePlay = () => setIsMusicPlaying(true);
    const handlePause = () => setIsMusicPlaying(false);

    window.addEventListener('global-music-play', handlePlay);
    window.addEventListener('global-music-pause', handlePause);

    return () => {
      window.removeEventListener('global-music-play', handlePlay);
      window.removeEventListener('global-music-pause', handlePause);
    };
  }, []);

  // Update elapsed time for the Spotify overlay (always running for aesthetic)
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(prev => prev >= 191 ? 0 : prev + 1); // 191 is 03:11
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Staggered container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 py-28 px-6">
      <div className="max-w-md mx-auto">
        {/* Header with stagger */}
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
            ✦ Connect ✦
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-black text-white drop-shadow-md mb-4"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Find Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 128 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mograph-divider mx-auto mb-6"
          />
        </motion.div>

        {/* Main Profile Card (Discord Style) */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[380px] mx-auto rounded-[2rem] text-left relative overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
          style={{ background: "linear-gradient(180deg, rgba(20,20,40,0.9) 0%, rgba(10,10,20,0.9) 100%)" }}
        >
          {/* Plasma Background */}
          <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
            <Plasma 
              color="#a855f7"
              speed={0.5}
              direction="forward"
              scale={1.2}
              opacity={0.8}
              mouseInteractive={false}
            />
          </div>

          {/* Banner */}
          <div className="h-32 w-full relative z-10 bg-[#4c1d95] overflow-hidden">
            <video 
              src="/banner.mp4" 
              className="w-full h-full object-cover opacity-80" 
              autoPlay 
              muted 
              loop 
              playsInline
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }} 
            />
            {/* Fallback Gradient if video fails */}
            <div className="absolute inset-0" style={{ display: 'none', background: "linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)" }}>
              <FloatingParticles />
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_100%)]"></div>
            </div>
          </div>

          {/* Avatar & Profile Top */}
          <div className="relative px-6 pb-8">
            {/* Ambient Body Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-b-[2rem]">
              <FloatingParticles />
              
              {/* Mograph Shapes Overlay */}
              {/* Rotating Square Outline */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -right-8 top-20 w-32 h-32 border-2 border-[#4cc9f0]/30 rounded-xl shadow-[0_0_15px_#4cc9f0]"
              />
              {/* Floating Grid pattern */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 bottom-16 grid grid-cols-3 gap-2 opacity-60"
              >
                 {[...Array(9)].map((_,i) => <div key={i} className="w-2 h-2 rounded-[2px] bg-[#4cc9f0] shadow-[0_0_5px_#4cc9f0]" />)}
              </motion.div>
              {/* Dashed Line */}
              <div className="absolute left-1/4 top-32 flex gap-2 opacity-50">
                 {[...Array(4)].map((_,i) => <div key={i} className="w-6 h-[2px] bg-white/70" />)}
              </div>
              {/* Glitchy Plus Sign */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-10 top-44 text-[#4cc9f0] text-4xl font-black select-none drop-shadow-[0_0_8px_#4cc9f0]"
              >
                +
              </motion.div>
              {/* Small Crosses */}
              <motion.div
                animate={{ rotate: -180, opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute right-20 bottom-32 text-white/70 text-2xl font-bold select-none"
              >
                ×
              </motion.div>
              <motion.div
                animate={{ rotate: 90, scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-1/4 bottom-12 w-10 h-10 border-2 border-white/40 rounded-md"
              />
            </div>
            <div className="flex justify-between items-start -mt-12 mb-3">
              {/* Avatar Container */}
              <motion.div 
                className="relative z-10"
                initial={{ scale: 0, rotate: -90, opacity: 0 }}
                animate={inView ? { scale: 1, rotate: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="w-[100px] h-[100px] rounded-full border-[6px] border-[#1e1e3c] overflow-hidden bg-[#111]">
                  <img src="/profile.png" alt="SsnowW" className="w-full h-full object-cover" />
                </div>
                {/* Moon Status */}
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#1e1e3c] rounded-full flex items-center justify-center">
                  <span className="text-lg leading-none -ml-0.5 mt-0.5">🌙</span>
                </div>
              </motion.div>

              {/* Status Bubble */}
              <motion.div 
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
                className="bg-[#2a2b30]/80 backdrop-blur-sm border border-white/5 rounded-2xl py-2 px-3 text-[11px] text-white/80 max-w-[140px] mt-14 shadow-md z-10 relative"
              >
                <span className="opacity-70 mr-1">💬</span> Pick a mythical creature as a pet
              </motion.div>
            </div>

            {/* Profile Info */}
            <div className="mb-6 relative z-10">
              {/* Name — per-character reveal from bottom */}
              <div className="overflow-hidden mb-1">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3
                    className="text-2xl font-black text-white flex"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {"SsnowW".split("").map((char, i) => (
                      <motion.span
                        key={i}
                        initial={{ y: 30, opacity: 0 }}
                        animate={inView ? { y: 0, opacity: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.6 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </h3>
                </motion.div>
              </div>
              {/* Name tag — slide up reveal */}
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-sm text-white/90 font-medium flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex">
                      {"kidoskiee".split("").map((char, i) => (
                        <motion.span
                          key={`k-${i}`}
                          initial={{ y: 20, opacity: 0 }}
                          animate={inView ? { y: 0, opacity: 1 } : {}}
                          transition={{ duration: 0.3, delay: 0.85 + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                    <span className="text-white/40">•</span>
                    <span className="inline-flex">
                      {"god".split("").map((char, i) => (
                        <motion.span
                          key={`g-${i}`}
                          initial={{ y: 20, opacity: 0 }}
                          animate={inView ? { y: 0, opacity: 1 } : {}}
                          transition={{ duration: 0.3, delay: 1.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={inView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.4, delay: 1.25, type: "spring", stiffness: 300 }}
                      className="bg-[#111214]/60 px-1.5 py-0.5 rounded text-xs ml-1 font-bold text-white flex items-center gap-1 border border-white/5"
                    >
                      🦋 KIT
                    </motion.span>
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Permanent Spotify Activity Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="relative z-10 mt-4 mb-2"
            >
              <div className="bg-[#111214]/40 rounded-xl p-3 border border-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-[#1DB954]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </span>
                  <span className="text-[11px] font-bold text-white/80 tracking-wider">Listening to Spotify</span>
                </div>
                <div className="flex gap-3">
                  <div className="w-[60px] h-[60px] rounded-md overflow-hidden flex-shrink-0 bg-[#1e1e3c] relative group">
                    <img 
                      src="/spotify-cover.jpg" 
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop"; }} 
                      alt="Japanese Lofi Vibe" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute top-1 right-1 w-4 h-4 bg-[#1DB954] rounded-full border-[2px] border-[#111214] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <h4 className="text-sm font-bold text-white truncate leading-tight hover:underline cursor-pointer">Japanese Lofi Vibe</h4>
                    <p className="text-xs text-white/70 truncate hover:underline cursor-pointer mt-0.5">Background Music</p>
                    
                    {/* Dynamic Progress Bar */}
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="text-[10px] text-white/50 w-8 text-right leading-none font-mono tracking-tighter">
                        {formatTime(elapsed)}
                      </span>
                      <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden relative">
                        <motion.div 
                          className="absolute top-0 left-0 h-full rounded-full shadow-[0_0_5px_rgba(255,255,255,0.5)]"
                          style={{ backgroundColor: "#ffffff" }}
                          animate={{ width: `${(elapsed / 191) * 100}%` }}
                          transition={{ duration: 1, ease: "linear" }}
                        />
                      </div>
                      <span className="text-[10px] text-white/50 leading-none">03:11</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="w-full h-[1px] bg-white/10 mb-6 mt-6" />

            {/* Socials / Connections */}
            <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider mb-3">Connect With Me</p>
            
            {/* Social Icons */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex items-center gap-3 flex-wrap"
            >
              {dynamicLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`social-icon-${link.id}`}
                  variants={{
                    hidden: { opacity: 0, scale: 0 },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      transition: {
                        duration: 0.4,
                        delay: 0.5 + i * 0.05,
                        type: "spring",
                        stiffness: 300,
                      },
                    },
                  }}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer"
                  style={{
                    color: link.brandColor,
                    background: `${link.brandColor}15`,
                    border: `1px solid ${link.brandColor}30`,
                  }}
                  title={link.label}
                >
                  <div style={{ transform: "scale(0.85)" }}>{link.icon}</div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Footer note — fade up */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="text-center text-slate-400 text-xs mt-8 font-medium"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            ✦ Click any icon to connect ✦
          </motion.span>
        </motion.p>
      </div>
    </section>
  );
}
