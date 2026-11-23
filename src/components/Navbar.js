"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, SlidersHorizontal } from "lucide-react";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-2.5 sm:top-3.5 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
      <div className="pointer-events-auto max-w-[1080px] mx-auto h-12 sm:h-14 px-4 sm:px-6 rounded-full liquid-bubble-navbar backdrop-blur-2xl bg-white/80 g-ring-soft flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#1d1d1f] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071e3] rounded-full"
        >
          <span className="p-[1.5px] rounded-full g-ring inline-flex shrink-0">
            <img
              src="/profile.png"
              alt="KIDOSKIEE"
              className="w-6 h-6 rounded-full object-cover block"
            />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em]">
            KIDOSKIEE
          </span>
        </a>

        {/* Center: Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-3">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-[13px] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071e3] ${
                  isActive
                    ? "liquid-bubble-inner px-3.5 py-1 rounded-full text-[#1d1d1f] font-medium inline-flex items-center gap-1.5"
                    : "px-3 py-1 rounded-full text-[#6e6e73] hover:text-[#1d1d1f] font-normal"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#4285F4] shadow-[0_0_6px_#4285F4]"
                  />
                )}
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center rounded-full bg-[#1d1d1f] liquid-bubble-cta g-ring-hover text-white text-xs font-medium px-4 py-1.5 transition-all"
          >
            Commission
          </a>

          <Link
            href="/admin-portal"
            aria-label="Admin Portal"
            title="Admin Portal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-white/60 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#1d1d1f] rounded-full hover:bg-white/60 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mt-2 max-w-[1080px] mx-auto rounded-[28px] liquid-bubble g-ring-soft px-5 py-4"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <div key={link.id}>
                    <a
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`min-h-[44px] flex items-center justify-between text-[15px] transition-colors ${
                        isActive
                          ? "text-[#1d1d1f] font-semibold"
                          : "text-[#6e6e73] hover:text-[#1d1d1f]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#4285F4] shadow-[0_0_6px_#4285F4]"
                          />
                        )}
                        <span>{link.label}</span>
                      </span>
                    </a>
                    {idx < NAV_LINKS.length - 1 && (
                      <div aria-hidden="true" className="liquid-divider" />
                    )}
                  </div>
                );
              })}
              <div aria-hidden="true" className="liquid-divider mt-1" />
              <div className="pt-3.5 pb-0.5 flex items-center gap-2.5">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex-1 min-h-[44px] rounded-full bg-[#1d1d1f] liquid-bubble-cta g-ring-hover text-white text-sm font-medium flex items-center justify-center transition-all"
                >
                  Commission
                </a>
                <Link
                  href="/admin-portal"
                  onClick={handleLinkClick}
                  className="min-h-[44px] px-4 rounded-full liquid-bubble-inner text-[#1d1d1f] text-sm font-medium flex items-center justify-center transition-all"
                >
                  Admin
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
