"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Cloud, Code2, GraduationCap, Users } from "lucide-react";
import { BENTO_HIGHLIGHTS } from "@/lib/portfolio-data";
import TiltCard3D from "./TiltCard3D";

const ICON_MAP = {
  degree: GraduationCap,
  aws: Cloud,
  java: Code2,
  community: Users,
};

export default function BentoHighlights() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyanNeon">
            <Award className="h-3.5 w-3.5" />
            Verified Credentials &amp; Impact
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Engineering Highlights
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Combining academic rigor in Computer Science with industry-recognized AWS
          cloud &amp; Java credentials and a thriving developer community.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {BENTO_HIGHLIGHTS.map((item, idx) => {
          const Icon = ICON_MAP[item.id];
          const isCyan = item.accent === "cyan";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <TiltCard3D
                accent={item.accent}
                className="glass-panel glass-panel-hover h-full p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isCyan
                            ? "border-cream/30 bg-cream/10 text-cream"
                            : "border-roseEditorial/35 bg-roseEditorial/15 text-champagne"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${
                          isCyan
                            ? "bg-cream/10 text-cream"
                            : "bg-roseEditorial/20 text-champagne"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 font-mono text-xs font-semibold ${
                        isCyan ? "text-cream" : "text-roseEditorial"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </TiltCard3D>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
