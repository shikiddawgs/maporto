"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const hasAutoPlayed = useRef(false);
  const userPaused = useRef(false);
  const pausedByVideo = useRef(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // Default volume 30%
      audioRef.current.play().then(() => {
        hasAutoPlayed.current = true;
      }).catch(() => {
        // Autoplay policy prevented immediate playback
      });
    }

    const events = ["click", "touchstart", "scroll", "keydown"];
    const handleInteraction = () => {
      if (!hasAutoPlayed.current && audioRef.current) {
        audioRef.current.play()
          .then(() => {
            hasAutoPlayed.current = true;
            events.forEach((event) => document.removeEventListener(event, handleInteraction));
          })
          .catch(() => {});
      }
    };

    events.forEach((event) => document.addEventListener(event, handleInteraction, { passive: true }));
    return () => {
      events.forEach((event) => document.removeEventListener(event, handleInteraction));
    };
  }, []);

  // Listen for custom events from Portfolio video playback
  useEffect(() => {
    const handleVideoPlay = () => {
      if (audioRef.current && isPlaying && !userPaused.current) {
        audioRef.current.pause();
        pausedByVideo.current = true;
      }
    };

    const handleVideoStop = () => {
      if (audioRef.current && pausedByVideo.current && !userPaused.current) {
        audioRef.current.play().catch(() => {});
        pausedByVideo.current = false;
      }
    };

    window.addEventListener("portfolio-video-play", handleVideoPlay);
    window.addEventListener("portfolio-video-stop", handleVideoStop);

    return () => {
      window.removeEventListener("portfolio-video-play", handleVideoPlay);
      window.removeEventListener("portfolio-video-stop", handleVideoStop);
    };
  }, [isPlaying]);

  // Pause when tab is hidden, resume when visible
  useEffect(() => {
    const handleVisibility = () => {
      if (!audioRef.current) return;
      if (document.hidden) {
        audioRef.current.pause();
      } else {
        if (hasAutoPlayed.current && !userPaused.current && !pausedByVideo.current) {
          audioRef.current.play().catch(() => {});
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        userPaused.current = true;
        pausedByVideo.current = false;
      } else {
        audioRef.current.play().catch(() => {});
        userPaused.current = false;
        pausedByVideo.current = false;
      }
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music.mp3"
        autoPlay
        loop
        preload="auto"
        onPlay={() => {
          setIsPlaying(true);
          window.__isMusicPlaying = true;
          window.dispatchEvent(new Event("global-music-play"));
        }}
        onPause={() => {
          setIsPlaying(false);
          window.__isMusicPlaying = false;
          window.dispatchEvent(new Event("global-music-pause"));
        }}
      />

      {/* Floating Persona 5 HUD BGM Widget */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="fixed bottom-5 left-5 z-40 flex items-center -skew-x-12 select-none"
      >
        <div
          onClick={togglePlay}
          className="flex items-center gap-2.5 px-3.5 py-2 bg-black border-2 border-[#e60012] shadow-[4px_4px_0px_#ffffff] hover:bg-[#181822] cursor-pointer transition-all active:scale-95 group"
        >
          {/* Animated Persona Star or Equalizer */}
          <div className="w-6 h-6 flex items-center justify-center bg-[#e60012] border border-black shadow-[2px_2px_0px_#fff]">
            {isPlaying ? (
              <span className="text-[#ffe600] text-xs font-black animate-spin" style={{ animationDuration: "3s" }}>
                ★
              </span>
            ) : (
              <Play size={12} className="text-white fill-white ml-0.5" />
            )}
          </div>

          {/* Text and Soundwaves */}
          <div className="flex flex-col leading-none skew-x-12">
            <span
              className="text-[11px] font-black uppercase tracking-wider text-white group-hover:text-[#ffe600] transition-colors"
              style={{ fontFamily: "var(--font-bebas), Impact, sans-serif" }}
            >
              {isPlaying ? "BGM: ON AIR" : "BGM: PAUSED"}
            </span>
            <span className="text-[9px] font-mono text-[#ff4d5a] uppercase font-bold tracking-widest">
              TAKE YOUR TIME
            </span>
          </div>

          {/* Animated sound wave bars when playing */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3.5 ml-1">
              <span className="w-1 bg-[#ffe600] animate-pulse h-2.5" />
              <span className="w-1 bg-[#e60012] animate-pulse h-3.5" style={{ animationDelay: "150ms" }} />
              <span className="w-1 bg-white animate-pulse h-2" style={{ animationDelay: "300ms" }} />
            </div>
          )}

          {/* Mute Button */}
          <button
            onClick={toggleMute}
            className="ml-1 p-1 text-white/70 hover:text-white transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </motion.div>
    </>
  );
}
