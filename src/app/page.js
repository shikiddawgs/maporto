"use client";

import Link from "next/link";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import GoogleEdgeAura from "@/components/GoogleEdgeAura";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import AboutSkills from "@/components/AboutSkills";
import AboutTimeline from "@/components/AboutTimeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <GoogleEdgeAura />
        <Navbar />

        <main
          id="top"
          className="relative z-10 min-h-screen bg-transparent text-[#1d1d1f]"
        >
          <Hero />
          <Portfolio />
          <AboutSkills />
          <AboutTimeline />
          <Contact />

          <footer className="border-t border-black/[0.06] bg-[#f5f5f7]/70 py-10 px-5 sm:px-8">
            <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e6e73]">
              <p>
                © {new Date().getFullYear()} KIDOSKIEE · AMV Editor &amp; Motion
                Designer
              </p>
              <div className="flex items-center gap-5">
                <a
                  href="#projects"
                  className="hover:text-[#1d1d1f] transition-colors"
                >
                  Projects
                </a>
                <a
                  href="#skills"
                  className="hover:text-[#1d1d1f] transition-colors"
                >
                  Skills
                </a>
                <a
                  href="#journey"
                  className="hover:text-[#1d1d1f] transition-colors"
                >
                  Journey
                </a>
                <Link
                  href="/admin-portal"
                  className="hover:text-[#1d1d1f] transition-colors"
                >
                  Admin
                </Link>
              </div>
            </div>
          </footer>
        </main>
      </SmoothScroll>
    </MotionConfig>
  );
}
