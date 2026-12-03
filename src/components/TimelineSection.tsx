"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";
import { TIMELINE_DATA } from "@/lib/portfolio-data";

const TYPE_STYLES = {
  experience: {
    icon: Briefcase,
    badge: "Experience",
    ring: "border-cyanNeon bg-cyanNeon/15 text-cyanNeon",
    pill: "bg-cyanNeon/10 text-cyanNeon border-cyanNeon/30",
  },
  education: {
    icon: GraduationCap,
    badge: "Education",
    ring: "border-roseEditorial bg-roseEditorial/20 text-champagne",
    pill: "bg-roseEditorial/20 text-champagne border-roseEditorial/35",
  },
  award: {
    icon: Trophy,
    badge: "Award",
    ring: "border-amber-400 bg-amber-500/15 text-amber-300",
    pill: "bg-amber-500/10 text-amber-300 border-amber-400/30",
  },
};

export default function TimelineSection() {
  return (
    <section id="experience" className="relative mx-auto max-w-5xl px-5 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mb-14 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyanNeon">
          Career &amp; Academic Journey
        </span>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Experience, Education &amp; Awards
        </h2>
      </motion.div>

      <div className="relative">
        {/* Vertical Neon Rail */}
        <div
          aria-hidden
          className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyanNeon via-violetNeon to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-10">
          {TIMELINE_DATA.map((entry, idx) => {
            const style = TYPE_STYLES[entry.type];
            const Icon = style.icon;
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`relative flex flex-col md:flex-row ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Node Marker */}
                <div
                  className={`absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 backdrop-blur-md md:left-1/2 ${style.ring}`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[46%] ${
                    isLeft ? "md:pr-4" : "md:pl-4"
                  }`}
                >
                  <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${style.pill}`}
                      >
                        {style.badge}
                      </span>
                      <span className="font-mono text-xs text-zinc-400">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-white">
                      {entry.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-cyanNeon">
                        {entry.organization}
                      </p>
                      {entry.scoreOrBadge && (
                        <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-200">
                          {entry.scoreOrBadge}
                        </span>
                      )}
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyanNeon" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
