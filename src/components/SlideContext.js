"use client";

import { createContext, useContext, useState, useCallback } from "react";

const SlideContext = createContext();

// Slide definitions
export const SLIDES = [
  { id: "landing", label: "Landing", code: "00" },
  { id: "home", label: "Home", code: "01" },
  { id: "skills", label: "Skills", code: "02" },
  { id: "works", label: "Project", code: "03" },
  { id: "journey", label: "About", code: "04" },
  { id: "contact", label: "Socials", code: "05" },
];

export function SlideProvider({ children }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback(
    (index) => {
      if (isTransitioning || index === currentSlide) return;
      if (index < 0 || index >= SLIDES.length) return;

      setIsTransitioning(true);
      setDirection(index > currentSlide ? 1 : -1);
      setCurrentSlide(index);

      // Unlock after transition completes
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [currentSlide, isTransitioning]
  );

  const goToSlideById = useCallback(
    (id) => {
      const idx = SLIDES.findIndex((s) => s.id === id);
      if (idx !== -1) goToSlide(idx);
    },
    [goToSlide]
  );

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  return (
    <SlideContext.Provider
      value={{
        currentSlide,
        direction,
        isTransitioning,
        goToSlide,
        goToSlideById,
        nextSlide,
        prevSlide,
        totalSlides: SLIDES.length,
        currentSlideData: SLIDES[currentSlide],
      }}
    >
      {children}
    </SlideContext.Provider>
  );
}

export function useSlide() {
  const ctx = useContext(SlideContext);
  if (!ctx) throw new Error("useSlide must be used within SlideProvider");
  return ctx;
}
