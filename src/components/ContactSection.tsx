"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO } from "@/lib/portfolio-data";

export default function ContactSection() {
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorName,
          visitorEmail,
          subject,
          message,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: data.error || "Could not send inquiry. Please try again.",
        });
      } else {
        setStatusMessage({
          type: "success",
          text:
            data.message ||
            "Inquiry saved! An AI-assisted draft reply has been prepared for MD Wazid Ali.",
        });
        setVisitorName("");
        setVisitorEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while submitting form. Try WhatsApp or LinkedIn!",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-24">
      <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-72 max-w-3xl rounded-full bg-gradient-to-r from-cyanNeon/10 via-violetNeon/15 to-cyanNeon/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="relative mb-12 text-center"
      >
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyanNeon">
          <Sparkles className="h-3.5 w-3.5" />
          Smart Contact &amp; AI Draft Workflow
        </span>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Let&apos;s Build Something Extraordinary
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">
          Reach out directly on WhatsApp or LinkedIn, or send a structured inquiry
          powered by Neon PostgreSQL + Gemini AI draft assistance.
        </p>
      </motion.div>

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Hub: Direct Channels */}
        <div className="space-y-5 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white">Instant Channels</h3>
            <p className="mt-1 text-xs text-zinc-400">
              Fastest way to start a conversation with MD Wazid Ali
            </p>

            <div className="mt-5 space-y-3">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyanNeon/15 border border-emerald-400/35 px-4 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.01] hover:border-emerald-400/70"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-emerald-400" />
                  Message on WhatsApp
                </span>
                <span className="font-mono text-[11px] text-emerald-300">
                  Instant &rarr;
                </span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.01] hover:border-sky-400/70"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-sky-400" />
                  Connect on LinkedIn
                </span>
                <span className="rounded-md bg-sky-400/15 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                  9K+
                </span>
              </a>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyanNeon" />
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hover:text-cyanNeon"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-cyanNeon" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-roseEditorial" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* AI Gmail Approval Info Card */}
          <div className="glass-panel rounded-2xl border-roseEditorial/30 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-roseEditorial/20 text-champagne">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">
                  AI-Assisted Inquiry Pipeline
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Every inquiry is persisted in Neon PostgreSQL, notifies{" "}
                  <span className="text-zinc-200">{PERSONAL_INFO.email}</span>,
                  and generates a tailored Gemini AI reply draft for 1-click
                  approval in{" "}
                  <Link
                    href="/admin"
                    className="text-cyanNeon underline underline-offset-4"
                  >
                    /admin
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hub: Direct Inquiry Form */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h3 className="text-xl font-bold text-white">Direct Inquiry Form</h3>
          <p className="mt-1 text-xs text-zinc-400">
            Hiring for Java / React roles, freelance builds, or tech collaborations?
            Drop a message below.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="visitorName"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="visitorName"
                  type="text"
                  required
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyanNeon focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="visitorEmail"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="visitorEmail"
                  type="email"
                  required
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyanNeon focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Full-Stack Role / Project Collaboration / Consultation"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyanNeon focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your team, project scope, or timeline..."
                className="w-full resize-y rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyanNeon focus:outline-none"
              />
            </div>

            {statusMessage && (
              <div
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                  statusMessage.type === "success"
                    ? "border-cyanNeon/40 bg-cyanNeon/10 text-cyanNeon"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                }`}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{statusMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cream to-champagne px-6 py-3.5 text-sm font-bold text-charcoal shadow-cyan-glow transition hover:brightness-110 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending & Generating AI Draft..." : "Send Inquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
