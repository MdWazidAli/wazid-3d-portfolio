"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  accent?: "cyan" | "violet";
  maxTilt?: number;
}

export default function TiltCard3D({
  children,
  className = "",
  accent = "cyan",
  maxTilt = 9,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(0, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 260, damping: 22 });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const glowColor =
    accent === "cyan" ? "rgba(234, 229, 220, 0.14)" : "rgba(158, 81, 92, 0.22)";

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mouseX.set(px * 100);
    mouseY.set(py * 100);

    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
  }

  function handleMouseLeave() {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className={`relative rounded-2xl transition-colors duration-300 ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0 rounded-2xl"
      />
      <div style={{ transform: "translateZ(18px)" }} className="relative h-full">
        {children}
      </div>
    </motion.div>
  );
}
