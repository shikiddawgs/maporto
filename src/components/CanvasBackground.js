"use client";

import { useRef, useEffect } from "react";

// Helper to draw a 5-point star
function drawStarPath(ctx, cx, cy, outerRadius, innerRadius, angle = 0) {
  let rot = (Math.PI / 2) * 3 + angle;
  let x = cx;
  let y = cy;
  const step = Math.PI / 5;

  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
  for (let i = 0; i < 5; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.closePath();
}

// Draw alternating black & white concentric starburst
function drawConcentricStar(ctx, cx, cy, maxRadius, rings, angle = 0, opacity = 1) {
  ctx.save();
  ctx.globalAlpha = opacity;

  for (let r = rings; r > 0; r--) {
    const currentOuter = (maxRadius / rings) * r;
    const currentInner = currentOuter * 0.48;
    const isWhite = r % 2 === 0;

    drawStarPath(ctx, cx, cy, currentOuter, currentInner, angle);
    ctx.fillStyle = isWhite ? "#ffffff" : "#0a0a0c";
    ctx.fill();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = isWhite ? "#0a0a0c" : "#ffffff";
    ctx.stroke();
  }

  ctx.restore();
}

function drawFrame(ctx, width, height, time, starbursts, floatingStars) {
  ctx.clearRect(0, 0, width, height);

  // 1. Draw Persona 5 Concentric Starbursts (slowly rotating)
  starbursts.forEach((sb) => {
    const currentAngle = sb.baseAngle + time * sb.rotSpeed;
    drawConcentricStar(ctx, sb.x, sb.y, sb.radius, sb.rings, currentAngle, sb.opacity);
  });

  // 2. Halftone Dots Grid Overlay
  ctx.save();
  ctx.fillStyle = "rgba(230, 0, 18, 0.08)";
  const dotSpacing = 28;
  for (let x = 0; x < width; x += dotSpacing) {
    for (let y = 0; y < height; y += dotSpacing) {
      ctx.beginPath();
      ctx.arc(x + (y % (dotSpacing * 2) === 0 ? dotSpacing / 2 : 0), y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 3. Dynamic Floating Stars & Shards
  floatingStars.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < -30) p.x = width + 30;
    if (p.x > width + 30) p.x = -30;
    if (p.y < -30) p.y = height + 30;
    if (p.y > height + 30) p.y = -30;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation + time * p.rotationSpeed);

    drawStarPath(ctx, 0, 0, p.size, p.size * 0.45, 0);
    ctx.fillStyle = p.isRed ? "rgba(230, 0, 18, 0.4)" : "rgba(255, 255, 255, 0.35)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = p.isRed ? "#000000" : "#e60012";
    ctx.stroke();

    ctx.restore();
  });
}

export default function CanvasBackground() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const starburstsRef = useRef([]);
  const floatingStarsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const initElements = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      starburstsRef.current = [
        {
          x: w * 0.05,
          y: h * 0.1,
          radius: Math.min(w * 0.28, 260),
          rings: 7,
          baseAngle: 0.1,
          rotSpeed: 0.00015,
          opacity: 0.35,
        },
        {
          x: w * 0.95,
          y: h * 0.15,
          radius: Math.min(w * 0.32, 300),
          rings: 8,
          baseAngle: -0.2,
          rotSpeed: -0.00012,
          opacity: 0.35,
        },
        {
          x: w * 0.1,
          y: h * 0.75,
          radius: Math.min(w * 0.35, 320),
          rings: 8,
          baseAngle: 0.3,
          rotSpeed: -0.0001,
          opacity: 0.3,
        },
        {
          x: w * 0.92,
          y: h * 0.85,
          radius: Math.min(w * 0.3, 280),
          rings: 7,
          baseAngle: 0.4,
          rotSpeed: 0.00014,
          opacity: 0.32,
        },
      ];

      floatingStarsRef.current = Array.from({ length: 35 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 12 + 6,
        isRed: Math.random() > 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.002,
      }));
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initElements();
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      const time = Date.now();
      drawFrame(ctx, canvas.width, canvas.height, time, starburstsRef.current, floatingStarsRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0, pointerEvents: "none" }}
    />
  );
}
