"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Timeline", href: "#journey" },
  { label: "Project", href: "#works" },
  { label: "Socials", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: auto-detect which section is in view
  useEffect(() => {
    const sectionIds = ["home", "skills", "journey", "works", "contact"];
    const labelMap = { home: "Home", skills: "Skills", journey: "Timeline", works: "Project", contact: "Socials" };

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry most visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (labelMap[id]) setActive(labelMap[id]);
        }
      },
      { threshold: [0.2, 0.4, 0.6], rootMargin: "-80px 0px -20% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-6"
      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between pointer-events-auto">

        {/* ── Left: Logo & Admin Dropdown ── */}
        <div className="flex-1 flex items-center justify-start">
          <div className="relative flex flex-col group/profile py-2">
            <a href="#home" onClick={() => setActive("Home")} className="flex items-center gap-3 relative z-10">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white/10 flex items-center justify-center transition-transform group-hover/profile:scale-110 border-2 border-[var(--accent-primary)]/50 shadow-[0_0_10px_var(--accent-primary)]">
                <img src="/profile.png" alt="KID" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col leading-tight mt-0.5">
                <span className="font-black text-xl tracking-[0.1em] text-white drop-shadow-md transition-colors group-hover/profile:text-[var(--accent-primary)]">KID</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/90">キッド</span>
              </div>
            </a>
            
            {/* Admin Dropdown Button (Hidden + animation) */}
            <div className="absolute left-2 top-0 pt-[48px] opacity-0 -translate-y-4 group-hover/profile:opacity-100 group-hover/profile:translate-y-0 transition-all duration-400 pointer-events-none group-hover/profile:pointer-events-auto z-0 flex flex-col items-center">
              <div className="w-0.5 h-3 bg-white/20 mb-1 rounded-full" />
              <a 
                href="/admin-portal"
                className="w-7 h-7 rounded-full bg-[#0a0515]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-purple-500 hover:border-transparent hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] hover:scale-110 transition-all"
                title="Admin Portal"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ── Center: Pill Nav ── */}
        <nav 
          className={`hidden md:flex items-center rounded-full p-1.5 transition-all duration-300 ${
            scrolled 
              ? "bg-white/10 backdrop-blur-md border border-white/10 shadow-lg" 
              : "bg-white/95 backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          }`}
        >
          <div className="flex items-center px-2 space-x-1">
            {navLinks.map((link) => {
              const isActive = active === link.label;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActive(link.label)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide rounded-full transition-colors duration-200 ${
                    isActive 
                      ? "text-white" 
                      : (scrolled ? "text-white/60 hover:text-white" : "text-black/60 hover:text-black")
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-black shadow-md"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              );
            })}
          </div>
        </nav>

        {/* ── Right: Mobile Burger ── */}
        <div className="flex-1 flex items-center justify-end">
          {/* Mobile Burger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              className="w-9 h-9 flex items-center justify-center text-white bg-white/10 rounded-full"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-6 mt-4 rounded-2xl overflow-hidden border border-white/10 bg-[#0a0515]/90 backdrop-blur-xl pointer-events-auto"
          >
            <div className="p-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => { setActive(link.label); setMenuOpen(false); }}
                  className={`px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    active === link.label ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
