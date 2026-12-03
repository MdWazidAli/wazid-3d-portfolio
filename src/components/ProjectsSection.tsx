"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  GitFork,
  Github,
  Radio,
  RefreshCw,
  Rocket,
  Sparkles,
  Star,
} from "lucide-react";
import { PERSONAL_INFO, PortfolioProject } from "@/lib/portfolio-data";
import TiltCard3D from "./TiltCard3D";

interface ProjectsSectionProps {
  initialProjects: PortfolioProject[];
  initialStorageMode: "neon-postgres" | "local-fallback";
  initialSyncedAt: string | null;
}

export default function ProjectsSection({
  initialProjects,
  initialStorageMode,
  initialSyncedAt,
}: ProjectsSectionProps) {
  const [projects, setProjects] = useState<PortfolioProject[]>(initialProjects);
  const [storageMode, setStorageMode] = useState(initialStorageMode);
  const [syncedAt, setSyncedAt] = useState<string | null>(initialSyncedAt);
  const [syncing, setSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "featured" | "live" | "java">("all");

  const filteredProjects = useMemo(() => {
    switch (filter) {
      case "featured":
        return projects.filter((p) => p.featured);
      case "live":
        return projects.filter((p) => Boolean(p.liveUrl));
      case "java":
        return projects.filter(
          (p) =>
            p.language?.toLowerCase() === "java" ||
            p.techStack.some((t) => t.toLowerCase().includes("java") || t.toLowerCase().includes("spring"))
        );
      default:
        return projects;
    }
  }, [projects, filter]);

  async function handleSyncNow() {
    setSyncing(true);
    setSyncNotice(null);
    try {
      const res = await fetch("/api/sync-projects", { method: "POST" });
      const data = await res.json();
      if (res.ok && Array.isArray(data.projects)) {
        setProjects(data.projects);
        setStorageMode(data.storageMode);
        setSyncedAt(data.syncedAt);
        setSyncNotice(
          data.warning
            ? `Synced ${data.reposSynced} projects (${data.warning})`
            : `Synced ${data.reposSynced} projects from GitHub & Vercel!`
        );
      } else {
        setSyncNotice(data.error || "Sync failed. Showing cached projects.");
      }
    } catch {
      setSyncNotice("Network unreachable. Showing cached projects.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="glass-panel inline-flex items-center gap-2 rounded-full border-cyanNeon/35 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-cyanNeon shadow-cyan-glow">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              Auto-Synced with GitHub &amp; Vercel
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-400">
              {storageMode === "neon-postgres" ? "Neon PostgreSQL" : "Live Sync Engine"}
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            3D Auto-Synced Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Zero manual code pushes: every new repository or Vercel deployment under{" "}
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyanNeon underline decoration-cyanNeon/40 underline-offset-4"
            >
              @{PERSONAL_INFO.githubUsername}
            </a>{" "}
            automatically syncs into the database via{" "}
            <code className="font-mono text-xs text-roseEditorial">/api/sync-projects</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {syncedAt && (
            <span className="font-mono text-[11px] text-zinc-500">
              Last sync: {new Date(syncedAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
            </span>
          )}
          <button
            type="button"
            onClick={handleSyncNow}
            disabled={syncing}
            className="glass-panel inline-flex items-center gap-2 rounded-xl border border-cyanNeon/40 px-4 py-2.5 text-xs font-semibold text-cyanNeon transition hover:bg-cyanNeon/10 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing Repos..." : "Sync GitHub Now"}
          </button>
        </div>
      </div>

      {syncNotice && (
        <div className="glass-panel mb-6 flex items-center gap-2.5 rounded-xl border-cyanNeon/30 px-4 py-3 text-xs text-cyanNeon">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{syncNotice}</span>
        </div>
      )}

      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "all", label: `All (${projects.length})` },
          { id: "featured", label: "Featured" },
          { id: "live", label: "Live Demos" },
          { id: "java", label: "Java / Spring" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id as typeof filter)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              filter === item.id
                ? "bg-gradient-to-r from-cream to-champagne text-charcoal"
                : "glass-panel text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 3D Tilt Project Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => {
          const isCyan = idx % 2 === 0;

          return (
            <motion.div
              key={project.id}
              data-cursor="project"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
            >
              <TiltCard3D
                accent={isCyan ? "cyan" : "violet"}
                className="glass-panel glass-panel-hover flex h-full flex-col justify-between p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Top Preview Banner */}
                    <div className="relative mb-5 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-zinc-900 via-obsidian to-zinc-950 p-4">
                      <div
                        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl ${
                          isCyan ? "bg-cyanNeon/20" : "bg-violetNeon/30"
                        }`}
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                          {project.featured ? (
                            <>
                              <Sparkles className="h-3 w-3 text-cyanNeon" />
                              Featured
                            </>
                          ) : (
                            <>
                              <Rocket className="h-3 w-3 text-roseEditorial" />
                              {project.source === "vercel" ? "Vercel" : "GitHub"}
                            </>
                          )}
                        </span>

                        <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 text-amber-400" />
                            {project.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5 text-cyanNeon" />
                            {project.forks}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      {project.language && (
                        <p className="mt-0.5 font-mono text-[11px] text-cyanNeon">
                          {project.language}
                        </p>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-zinc-300">
                      {project.description}
                    </p>

                    {/* Tech Stack Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cream to-champagne px-3.5 py-2 text-xs font-bold text-charcoal transition hover:brightness-110"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-cyanNeon/40 hover:text-cyanNeon ${
                        project.liveUrl ? "" : "flex-1"
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
