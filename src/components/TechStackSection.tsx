"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CloudCog, Cpu, Layers, Server } from "lucide-react";
import { TECH_STACK } from "@/lib/portfolio-data";
import TiltCard3D from "./TiltCard3D";

const CATEGORY_ICONS = {
  frontend: Layers,
  backend: Server,
  cloud: CloudCog,
};

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleCategories =
    activeTab === "all"
      ? TECH_STACK
      : TECH_STACK.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyanNeon">
            <Cpu className="h-3.5 w-3.5" />
            3D Interactive Matrix
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Full-Stack Tech Arsenal
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="glass-panel inline-flex flex-wrap gap-1.5 rounded-xl p-1.5">
          {[
            { id: "all", label: "All Stack" },
            { id: "frontend", label: "Frontend" },
            { id: "backend", label: "Backend & AI" },
            { id: "cloud", label: "Cloud & DevOps" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-cream to-champagne text-charcoal shadow-cyan-glow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {visibleCategories.map((category) => {
          const Icon =
            CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] || Cpu;
          const isCyan = category.accent === "cyan";

          return (
            <div key={category.id}>
              <div className="mb-5 flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                    isCyan
                      ? "border-cream/30 bg-cream/10 text-cream"
                      : "border-roseEditorial/35 bg-roseEditorial/15 text-champagne"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                  >
                    <TiltCard3D
                      accent={category.accent}
                      maxTilt={11}
                      className="glass-panel glass-panel-hover p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-base font-bold text-white">
                            {skill.name}
                          </h4>
                          <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                            {skill.tag}
                          </p>
                        </div>
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                            isCyan
                              ? "bg-cream/10 text-cream"
                              : "bg-roseEditorial/20 text-champagne"
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>

                      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/80">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            isCyan
                              ? "bg-gradient-to-r from-cream to-champagne"
                              : "bg-gradient-to-r from-roseEditorial to-champagne"
                          }`}
                        />
                      </div>
                    </TiltCard3D>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
