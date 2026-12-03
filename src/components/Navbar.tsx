"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ShieldCheck, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.65)] border-cream/20"
            : "glass-panel border-cream/10"
        }`}
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-wider text-cream"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cream opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cream" />
          </span>
          <span className="font-mono tracking-[0.18em]">
            WAZID<span className="text-roseEditorial">.DEV</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream/75 transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            title="Admin AI Draft Dashboard"
            className="flex items-center gap-1.5 rounded-xl border border-cream/15 bg-cream/5 px-3 py-2 text-xs font-medium text-cream/80 transition hover:border-cream/35 hover:text-cream"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-roseEditorial" />
            Admin
          </Link>
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-cream px-4 py-2 text-sm font-semibold text-charcoal shadow-cyan-glow transition hover:scale-[1.03] hover:bg-champagne"
          >
            <Sparkles className="h-4 w-4 text-roseEditorial" />
            Let&apos;s Connect
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-xl border border-cream/15 bg-cream/5 p-2 text-cream md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-5 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-cream/85 hover:bg-cream/5 hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-3 border-t border-cream/10 pt-3">
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-cream/15 bg-cream/5 px-3 py-2.5 text-xs font-medium text-cream"
                >
                  <ShieldCheck className="h-4 w-4 text-roseEditorial" />
                  Admin
                </Link>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cream px-3 py-2.5 text-xs font-bold text-charcoal"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
