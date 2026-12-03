"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";

interface InquiryItem {
  id: string;
  visitorName: string;
  visitorEmail: string;
  subject: string;
  message: string;
  aiDraftReply: string;
  finalReply: string | null;
  status: "Pending" | "Replied";
  notifiedOwner: boolean;
  repliedAt: string | null;
  createdAt: string;
}

interface SyncLogItem {
  id: string;
  trigger: string;
  reposFound: number;
  reposSynced: number;
  status: string;
  details: string | null;
  createdAt: string;
}

interface AdminConfig {
  dbConfigured: boolean;
  smtpConfigured: boolean;
  geminiConfigured: boolean;
  missingKeys?: string[];
}

export default function AdminDashboardPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [syncLogs, setSyncLogs] = useState<SyncLogItem[]>([]);
  const [storageMode, setStorageMode] = useState<string>("local-fallback");
  const [config, setConfig] = useState<AdminConfig | null>(null);
  const [draftEdits, setDraftEdits] = useState<Record<string, string>>({});
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const [syncingProjects, setSyncingProjects] = useState(false);

  const loadDashboardData = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (res.ok) {
        setInquiries(data.inquiries ?? []);
        setSyncLogs(data.syncLogs ?? []);
        setStorageMode(data.storageMode ?? "local-fallback");
        setConfig(data.config ?? null);

        const initialEdits: Record<string, string> = {};
        for (const item of (data.inquiries ?? []) as InquiryItem[]) {
          initialEdits[item.id] = item.finalReply || item.aiDraftReply;
        }
        setDraftEdits(initialEdits);
      }
    } catch {
      setToast({ type: "err", text: "Failed to load admin data." });
    }
  }, []);

  useEffect(() => {
    async function check() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = await res.json();
        if (data.authenticated) {
          setAuthenticated(true);
          await loadDashboardData();
        }
      } finally {
        setCheckingAuth(false);
      }
    }
    check();
  }, [loadDashboardData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid password.");
      } else {
        setAuthenticated(true);
        setPassword("");
        await loadDashboardData();
      }
    } catch {
      setAuthError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  async function handleApproveAndSend(inquiryId: string) {
    setActionBusyId(inquiryId);
    setToast(null);
    try {
      const replyBody = draftEdits[inquiryId] || "";
      const res = await fetch(`/api/admin/inquiries/${inquiryId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ replyBody }),
      });
      const data = await res.json();

      if (!res.ok) {
        setToast({
          type: "err",
          text: data.error || "Failed to send reply email.",
        });
      } else {
        setToast({
          type: "ok",
          text: "Approved & sent reply to visitor via Gmail SMTP!",
        });
        await loadDashboardData();
      }
    } catch {
      setToast({ type: "err", text: "Network error while sending reply." });
    } finally {
      setActionBusyId(null);
    }
  }

  async function handleRegenerateDraft(inquiryId: string) {
    setActionBusyId(inquiryId);
    setToast(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${inquiryId}/approve`, {
        method: "PATCH",
      });
      const data = await res.json();
      if (res.ok && data.inquiry) {
        setDraftEdits((prev) => ({
          ...prev,
          [inquiryId]: data.inquiry.aiDraftReply,
        }));
        setToast({
          type: "ok",
          text: `Regenerated draft via ${data.provider === "gemini" ? "Gemini AI" : "Smart Template"}.`,
        });
      } else {
        setToast({ type: "err", text: data.error || "Regenerate failed." });
      }
    } finally {
      setActionBusyId(null);
    }
  }

  async function handleSyncGitHub() {
    setSyncingProjects(true);
    setToast(null);
    try {
      const res = await fetch("/api/sync-projects", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setToast({
          type: "ok",
          text: `Synced ${data.reposSynced} projects from GitHub & Vercel.`,
        });
        await loadDashboardData();
      } else {
        setToast({ type: "err", text: data.error || "Sync failed." });
      }
    } finally {
      setSyncingProjects(false);
    }
  }

  if (checkingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-obsidian text-zinc-300">
        <p className="font-mono text-sm">Verifying Admin Session...</p>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="relative flex min-h-screen items-center justify-center bg-obsidian px-5">
        <div className="pointer-events-none absolute inset-0 bg-cyber-grid bg-[size:48px_48px] opacity-35" />
        <div className="glass-panel relative w-full max-w-md rounded-2xl p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-cyanNeon"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyanNeon/15 text-cyanNeon">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">WAZID.DEV Admin</h1>
              <p className="text-xs text-zinc-400">
                AI Gmail Draft Approval &amp; Auto-Sync Console
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="adminPassword"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Admin Password
              </label>
              <input
                id="adminPassword"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/90 px-4 py-3 text-sm text-white focus:border-cyanNeon focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-gradient-to-r from-cyanNeon to-violet-500 py-3 text-sm font-bold text-obsidian shadow-cyan-glow transition hover:brightness-110"
            >
              {loggingIn ? "Unlocking..." : "Unlock Admin Dashboard"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-obsidian px-5 py-10 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:text-cyanNeon"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Portfolio
              </Link>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyanNeon">
                <ShieldCheck className="h-4 w-4" />
                Admin Authenticated
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-white">
              AI Inquiry Approval &amp; GitHub Sync Hub
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSyncGitHub}
              disabled={syncingProjects}
              className="inline-flex items-center gap-2 rounded-xl border border-cyanNeon/40 bg-cyanNeon/10 px-4 py-2.5 text-xs font-semibold text-cyanNeon hover:bg-cyanNeon/20 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncingProjects ? "animate-spin" : ""}`}
              />
              {syncingProjects ? "Syncing..." : "Sync GitHub & Vercel"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Integration Status Pills */}
        {config && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="glass-panel flex items-center justify-between rounded-xl px-4 py-3 text-xs">
              <span className="flex items-center gap-2 text-zinc-300">
                <Database className="h-4 w-4 text-cyanNeon" />
                Storage Mode
              </span>
              <span
                className={`font-mono font-semibold ${
                  storageMode === "neon-postgres"
                    ? "text-cyanNeon"
                    : "text-amber-300"
                }`}
              >
                {storageMode === "neon-postgres"
                  ? "Neon PostgreSQL"
                  : "Local Fallback"}
              </span>
            </div>

            <div className="glass-panel flex items-center justify-between rounded-xl px-4 py-3 text-xs">
              <span className="flex items-center gap-2 text-zinc-300">
                <Sparkles className="h-4 w-4 text-violet-400" />
                Gemini AI Drafts
              </span>
              <span
                className={`font-mono font-semibold ${
                  config.geminiConfigured ? "text-cyanNeon" : "text-amber-300"
                }`}
              >
                {config.geminiConfigured ? "Live API Active" : "Template Fallback"}
              </span>
            </div>

            <div className="glass-panel flex items-center justify-between rounded-xl px-4 py-3 text-xs">
              <span className="flex items-center gap-2 text-zinc-300">
                <Mail className="h-4 w-4 text-emerald-400" />
                Gmail SMTP
              </span>
              <span
                className={`font-mono font-semibold ${
                  config.smtpConfigured ? "text-cyanNeon" : "text-amber-300"
                }`}
              >
                {config.smtpConfigured ? "Ready to Send" : "Needs App Password"}
              </span>
            </div>
          </div>
        )}

        {config && (!config.smtpConfigured || !config.geminiConfigured || !config.dbConfigured) && (
          <div className="glass-panel rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5 text-xs text-amber-100">
            <p className="font-mono font-bold uppercase tracking-wider text-amber-300">
              Environment Setup Notice (.env)
            </p>
            <ul className="mt-2 space-y-1.5 text-zinc-200">
              {!config.smtpConfigured && (
                <li>
                  &bull; Missing <code className="font-mono text-amber-300">SMTP_APP_PASSWORD</code>: Paste your 16-character Google Gmail App Password into <code className="font-mono">.env</code> to send instant notification emails to <code className="font-mono">mdwazidali01.cse@gmail.com</code> and enable 1-click <strong>Approve &amp; Send Reply</strong>.
                </li>
              )}
              {!config.geminiConfigured && (
                <li>
                  &bull; Missing <code className="font-mono text-amber-300">GEMINI_API_KEY</code>: Paste your Google AI Studio key into <code className="font-mono">.env</code> to replace the fallback draft template with live Gemini AI reply generation.
                </li>
              )}
              {!config.dbConfigured && (
                <li>
                  &bull; Missing <code className="font-mono text-amber-300">DATABASE_URL</code>: Paste your Neon PostgreSQL connection string into <code className="font-mono">.env</code> and run <code className="font-mono">npx prisma db push</code> for persistent cloud storage (currently using local fallback).
                </li>
              )}
            </ul>
          </div>
        )}

        {toast && (
          <div
            className={`glass-panel flex items-center gap-2 rounded-xl border px-4 py-3 text-xs ${
              toast.type === "ok"
                ? "border-cyanNeon/40 text-cyanNeon"
                : "border-rose-500/40 text-rose-300"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* Inquiries List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">
              Visitor Inquiries ({inquiries.length})
            </h2>
            <button
              type="button"
              onClick={loadDashboardData}
              className="font-mono text-xs text-cyanNeon hover:underline"
            >
              Refresh Inbox
            </button>
          </div>

          {inquiries.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center text-sm text-zinc-400">
              No inquiries yet. Submit a test message from the Contact section on
              the home page to see the Gemini AI draft approval flow in action!
            </div>
          ) : (
            <div className="space-y-5">
              {inquiries.map((inq) => {
                const isBusy = actionBusyId === inq.id;
                const isReplied = inq.status === "Replied";

                return (
                  <div
                    key={inq.id}
                    className="glass-panel rounded-2xl p-6 transition hover:border-white/20"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                              isReplied
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-amber-500/15 text-amber-300"
                            }`}
                          >
                            {inq.status}
                          </span>
                          <h3 className="text-base font-bold text-white">
                            {inq.subject}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs text-zinc-400">
                          From{" "}
                          <span className="font-semibold text-zinc-200">
                            {inq.visitorName}
                          </span>{" "}
                          &lt;{inq.visitorEmail}&gt; &bull;{" "}
                          {new Date(inq.createdAt).toLocaleString("en-IN")}
                        </p>
                      </div>

                      {inq.repliedAt && (
                        <span className="font-mono text-[11px] text-emerald-400">
                          Replied {new Date(inq.repliedAt).toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    {/* Visitor Message */}
                    <div className="mt-4 rounded-xl border border-white/10 bg-zinc-950/70 p-4 text-sm text-zinc-200">
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Visitor Message
                      </p>
                      <p className="whitespace-pre-wrap">{inq.message}</p>
                    </div>

                    {/* Editable AI Draft Reply */}
                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center justify-between">
                        <label className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-300">
                          <Sparkles className="h-3.5 w-3.5" />
                          {isReplied
                            ? "Sent Reply"
                            : "AI-Generated Draft Reply (Editable)"}
                        </label>
                        {!isReplied && (
                          <button
                            type="button"
                            onClick={() => handleRegenerateDraft(inq.id)}
                            disabled={isBusy}
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-cyanNeon hover:underline disabled:opacity-50"
                          >
                            <Wand2 className="h-3 w-3" />
                            Regenerate AI Draft
                          </button>
                        )}
                      </div>

                      <textarea
                        rows={6}
                        disabled={isReplied}
                        value={draftEdits[inq.id] ?? inq.aiDraftReply}
                        onChange={(e) =>
                          setDraftEdits((prev) => ({
                            ...prev,
                            [inq.id]: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-violet-400/25 bg-zinc-950/90 p-4 text-sm text-zinc-100 focus:border-cyanNeon focus:outline-none disabled:opacity-75"
                      />
                    </div>

                    {!isReplied && (
                      <div className="mt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleApproveAndSend(inq.id)}
                          disabled={isBusy}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyanNeon to-emerald-400 px-5 py-2.5 text-xs font-bold text-obsidian shadow-cyan-glow transition hover:brightness-110 disabled:opacity-60"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {isBusy ? "Sending Email..." : "Approve & Send Reply"}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Sync Logs */}
        {syncLogs.length > 0 && (
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="text-base font-bold text-white">
              Recent GitHub &amp; Vercel Auto-Sync Logs
            </h2>
            <div className="mt-3 space-y-2">
              {syncLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/5 bg-zinc-950/60 px-4 py-2.5 font-mono text-xs text-zinc-300"
                >
                  <span>
                    [{log.trigger}] synced {log.reposSynced} projects (
                    {log.reposFound} GitHub repos)
                  </span>
                  <span className="text-zinc-500">
                    {new Date(log.createdAt).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
