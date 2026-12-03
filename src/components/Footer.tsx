import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm font-bold tracking-[0.18em] text-white">
            WAZID<span className="text-cyanNeon">.DEV</span>
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name} &bull; Built
            with Next.js, Three.js, Framer Motion &amp; Neon PostgreSQL.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass-panel rounded-xl p-2.5 text-zinc-300 transition hover:text-cyanNeon"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass-panel rounded-xl p-2.5 text-zinc-300 transition hover:text-sky-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="glass-panel rounded-xl p-2.5 text-zinc-300 transition hover:text-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="glass-panel rounded-xl p-2.5 text-zinc-300 transition hover:text-cyanNeon"
          >
            <Mail className="h-4 w-4" />
          </a>
          <Link
            href="/admin"
            className="glass-panel rounded-xl px-3 py-2 font-mono text-xs text-zinc-300 transition hover:text-champagne"
          >
            /admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
