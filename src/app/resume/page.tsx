"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  BENTO_HIGHLIGHTS,
  INITIAL_FEATURED_PROJECTS,
  PERSONAL_INFO,
  TECH_STACK,
  TIMELINE_DATA,
} from "@/lib/portfolio-data";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-obsidian px-4 py-10 text-zinc-100 print:bg-white print:p-0 print:text-zinc-900">
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-200 hover:text-cyanNeon"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to 3D Portfolio
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyanNeon to-violet-500 px-5 py-2.5 text-xs font-bold text-obsidian shadow-cyan-glow"
        >
          <Printer className="h-4 w-4" />
          Save / Print PDF Resume
        </button>
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-zinc-950/90 p-8 shadow-2xl print:border-0 print:bg-white print:p-6 print:shadow-none sm:p-12">
        <header className="border-b border-white/10 pb-6 print:border-zinc-300">
          <h1 className="text-3xl font-bold tracking-tight text-white print:text-zinc-900">
            {PERSONAL_INFO.name}
          </h1>
          <p className="mt-1 font-mono text-sm font-semibold text-cyanNeon print:text-sky-700">
            {PERSONAL_INFO.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-300 print:text-zinc-700">
            <span>{PERSONAL_INFO.location}</span>
            <span>{PERSONAL_INFO.email}</span>
            <span>{PERSONAL_INFO.phone}</span>
            <span>github.com/MdWazidAli</span>
            <span>linkedin.com/in/md-wazid-ali-a8796123b</span>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyanNeon print:text-sky-700">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
            2025 Computer Science &amp; Engineering graduate (75%, MAKAUT) and AWS
            Certified Cloud Practitioner specializing in Full-Stack Java (Spring
            Boot, Spring AI, REST APIs) and Modern React / Next.js development.
            Experienced leading backend architecture across 3+ full-stack Agile
            projects and active tech creator with 9K+ LinkedIn followers.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyanNeon print:text-sky-700">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-sm text-zinc-200 print:text-zinc-800">
            {TECH_STACK.map((cat) => (
              <p key={cat.id}>
                <strong className="text-white print:text-zinc-900">
                  {cat.title}:{" "}
                </strong>
                {cat.items.map((i) => i.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyanNeon print:text-sky-700">
            Experience &amp; Education
          </h2>
          <div className="mt-3 space-y-4">
            {TIMELINE_DATA.map((item) => (
              <div key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-white print:text-zinc-900">
                    {item.title} &mdash; {item.organization}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400 print:text-zinc-600">
                    {item.period}
                    {item.scoreOrBadge ? ` (${item.scoreOrBadge})` : ""}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-zinc-300 print:text-zinc-700">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyanNeon print:text-sky-700">
            Key Projects
          </h2>
          <div className="mt-3 space-y-3">
            {INITIAL_FEATURED_PROJECTS.map((proj) => (
              <div key={proj.id}>
                <h3 className="text-sm font-bold text-white print:text-zinc-900">
                  {proj.title}{" "}
                  <span className="font-mono text-xs font-normal text-zinc-400 print:text-zinc-600">
                    ({proj.techStack.join(", ")})
                  </span>
                </h3>
                <p className="mt-1 text-xs text-zinc-300 print:text-zinc-700">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cyanNeon print:text-sky-700">
            Certifications &amp; Highlights
          </h2>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-zinc-300 print:text-zinc-800 sm:grid-cols-2">
            {BENTO_HIGHLIGHTS.map((b) => (
              <li key={b.id}>
                &bull; <strong>{b.title}</strong> ({b.subtitle})
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
