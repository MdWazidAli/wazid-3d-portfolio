"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Globe,
  Linkedin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO } from "@/lib/portfolio-data";

const HeroCanvas3D = dynamic(() => import("./HeroCanvas3D"), {
  ssr: false,
  loading: () => null,
});

export default function HeroSection() {
  const [portraitHovered, setPortraitHovered] = useState(false);

  const rotateX = useSpring(0, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 22 });

  function handleStageMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-y * 12);
    rotateY.set(x * 14);
  }

  function handleStageMouseLeave() {
    setPortraitHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#121110] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Editorial Charcoal & Warm Burgundy Ambient Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_52%_42%,rgba(95,35,44,0.34),transparent_62%),radial-gradient(circle_at_15%_85%,rgba(234,229,220,0.06),transparent_48%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cyber-grid bg-[size:60px_60px] opacity-25"
      />

      {/* Subtle Interactive 3D Three.js Particle Network in Background */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
        <HeroCanvas3D />
      </div>

      {/* Main Editorial Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1340px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center justify-between border-b border-cream/10 pb-3.5"
        >
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-champagne/85 sm:text-xs">
            FULL-STACK &amp; AI DEVELOPER
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-champagne/85 sm:text-xs">
            CREATIVE PORTFOLIO
          </span>
        </motion.div>

        {/* Centerpiece: Giant Condensed "MD WAZID ALI" + Layered Hover-Depth Portrait */}
        <div
          onMouseEnter={() => setPortraitHovered(true)}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative my-4 flex min-h-[380px] flex-1 items-center justify-center sm:min-h-[460px] lg:min-h-[520px]"
        >
          {/* Layer 1 (z-10): Back Full "MD WAZID / ALI" Display Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            aria-hidden
            className="pointer-events-none relative z-10 flex w-full select-none flex-col items-center justify-center text-center"
          >
            <h1 className="w-full font-serifEditorial font-semibold uppercase text-[#EAE5DC]">
              <span className="block origin-center scale-y-[1.18] text-[13.6vw] leading-[0.86] tracking-[-0.03em] sm:text-[12.2vw] xl:text-[10.4rem]">
                MD WAZID
              </span>
              <span className="mt-2 block origin-center scale-y-[1.18] text-[16vw] leading-[0.84] tracking-[0.04em] sm:text-[14vw] xl:text-[12rem]">
                ALI
              </span>
            </h1>
          </motion.div>

          {/* Layer 2 (z-20 -> z-40 on hover): High-DPI Crisp Portrait with 3D Tilt & Rim Glow */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{
              opacity: 1,
              y: portraitHovered ? -10 : 0,
              scale: portraitHovered ? 1.06 : 1,
            }}
            transition={{
              opacity: { duration: 0.75, delay: 0.12 },
              scale: { type: "spring", stiffness: 220, damping: 20 },
              y: { type: "spring", stiffness: 220, damping: 20 },
            }}
            style={{
              zIndex: portraitHovered ? 40 : 20,
              rotateX,
              rotateY,
              transformPerspective: 1100,
              filter: portraitHovered
                ? "contrast(1.08) saturate(1.05) drop-shadow(0 0 34px rgba(234, 229, 220, 0.36)) drop-shadow(0 22px 46px rgba(0, 0, 0, 0.85))"
                : "contrast(1.08) saturate(1.05) drop-shadow(0 18px 36px rgba(0, 0, 0, 0.78))",
            }}
            className="pointer-events-auto absolute bottom-0 flex h-[305px] w-[310px] cursor-pointer items-end justify-center transition-[filter] duration-300 sm:h-[385px] sm:w-[390px] lg:h-[435px] lg:w-[440px]"
          >
            <div className="relative h-full w-full">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt="MD Wazid Ali — Full-Stack & AI Developer"
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 310px, (max-width: 1024px) 390px, 440px"
                className="object-contain object-bottom"
              />
              {/* Subtle seamless bottom blend into #121110 */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#121110] via-[#121110]/40 to-transparent" />
            </div>
          </motion.div>

          {/* Layer 3 (z-30): Partial Foreground Overlap of "AZ" & "L" (Fades smoothly on Hover) */}
          <motion.div
            aria-hidden
            animate={{ opacity: portraitHovered ? 0 : 1 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-30 flex w-full select-none flex-col items-center justify-center text-center"
          >
            <div className="w-full font-serifEditorial font-semibold uppercase">
              <span className="block origin-center scale-y-[1.18] text-[13.6vw] leading-[0.86] tracking-[-0.03em] sm:text-[12.2vw] xl:text-[10.4rem]">
                <span className="text-transparent">MD W</span>
                <span className="text-[#EAE5DC]">AZ</span>
                <span className="text-transparent">ID</span>
              </span>
              <span className="mt-2 block origin-center scale-y-[1.18] text-[16vw] leading-[0.84] tracking-[0.04em] sm:text-[14vw] xl:text-[12rem]">
                <span className="text-transparent">A</span>
                <span className="text-[#EAE5DC]">L</span>
                <span className="text-transparent">I</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Footer Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-40 grid grid-cols-1 items-end gap-8 border-t border-cream/10 pt-6 md:grid-cols-12"
        >
          {/* Bottom Left: Statement, Badge, CTAs & Cursive Signature */}
          <div className="space-y-4 md:col-span-6 lg:col-span-5">
            <p className="max-w-md text-sm font-medium uppercase leading-relaxed tracking-[0.06em] text-[#EAE5DC] sm:text-base">
              I BUILD SCALABLE FULL-STACK &amp; AI EXPERIENCES THAT INSPIRE &amp;
              CONNECT
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-cream/35 bg-cream/5 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#EAE5DC] transition hover:border-cream hover:bg-cream hover:text-[#121110]"
              >
                AVAILABLE FOR PROJECTS
                <Sparkles className="h-3.5 w-3.5" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne/90 transition hover:border-cream/40 hover:text-cream"
              >
                Explore 3D Projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne/90 transition hover:border-cream/40 hover:text-cream"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </Link>
            </div>

            <div className="pt-1">
              <span className="font-signature text-3xl tracking-wide text-[#B5636E] sm:text-4xl">
                {PERSONAL_INFO.name}
              </span>
            </div>
          </div>

          {/* Bottom Right: Role Bio, Social Links & India/Worldwide Globe */}
          <div className="flex flex-col items-start gap-4 md:col-span-6 md:items-end md:text-right lg:col-span-7">
            <p className="max-w-md text-xs leading-relaxed text-champagne/85 sm:text-sm">
              B.Tech CSE &apos;25 | Java, Spring Boot, React &amp; AI Integration |
              9K+ LinkedIn Community
            </p>

            <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/5 px-3 py-1.5 text-xs text-cream/85 transition hover:border-cream/45 hover:text-cream"
              >
                <Linkedin className="h-3.5 w-3.5 text-champagne" />
                LinkedIn (9K+)
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/5 px-3 py-1.5 text-xs text-cream/85 transition hover:border-cream/45 hover:text-cream"
              >
                <Github className="h-3.5 w-3.5 text-champagne" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/5 px-3 py-1.5 text-xs text-cream/85 transition hover:border-cream/45 hover:text-cream"
              >
                <MessageCircle className="h-3.5 w-3.5 text-champagne" />
                WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <div className="font-mono text-[10px] uppercase leading-snug tracking-[0.18em] text-champagne/85 sm:text-[11px]">
                <div>BASED IN INDIA</div>
                <div className="text-cream/65">WORKING WORLDWIDE</div>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/35 bg-cream/5 text-cream">
                <Globe className="h-5 w-5 stroke-[1.5]" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
