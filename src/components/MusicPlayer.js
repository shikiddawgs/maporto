"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const audioRef = useRef(null);
  const hasAutoPlayed = useRef(false);
  const userPaused = useRef(false);
  // Track if music was paused because a project video is playing
  const pausedByVideo = useRef(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // Default volume 30%
      // Attempt immediate autoplay
      audioRef.current.play().then(() => {
        hasAutoPlayed.current = true;
      }).catch(() => {
        console.log("Browser blocked immediate autoplay. Waiting for user interaction.");
      });
    }

    const events = ["click", "touchstart", "scroll", "keydown", "mousemove"];

    const handleInteraction = () => {
      if (!hasAutoPlayed.current && audioRef.current) {
        audioRef.current.play()
          .then(() => {
            hasAutoPlayed.current = true;
            events.forEach((event) => document.removeEventListener(event, handleInteraction));
          })
          .catch((e) => {
            // Keep listening if prevented (e.g., scroll might be ignored, but click works later)
          });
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
        // Only resume if user didn't manually pause and not paused by video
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
        audioRef.current.play().catch(e => console.log("Play prevented"));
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
          window.dispatchEvent(new Event('global-music-play'));
        }}
        onPause={() => {
          setIsPlaying(false);
          window.__isMusicPlaying = false;
          window.dispatchEvent(new Event('global-music-pause'));
        }}
      />
    </>
  );
}
