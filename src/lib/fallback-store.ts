import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { INITIAL_FEATURED_PROJECTS, PortfolioProject } from "./portfolio-data";

export interface LocalInquiry {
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
  updatedAt: string;
}

export interface LocalSyncLog {
  id: string;
  trigger: string;
  reposFound: number;
  reposSynced: number;
  status: string;
  details: string | null;
  createdAt: string;
}

interface LocalStoreData {
  projects: PortfolioProject[];
  inquiries: LocalInquiry[];
  syncLogs: LocalSyncLog[];
}

const STORE_PATH = path.join(os.tmpdir(), "wazid-portfolio-local-store.json");

async function readStore(): Promise<LocalStoreData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    const projects =
      parsed.projects && parsed.projects.length > 0
        ? parsed.projects.map((p) =>
            p.slug === "exammitra"
              ? { ...p, liveUrl: "https://exammitra-bihar.vercel.app/" }
              : p
          )
        : INITIAL_FEATURED_PROJECTS;
    return {
      projects,
      inquiries: parsed.inquiries ?? [],
      syncLogs: parsed.syncLogs ?? [],
    };
  } catch {
    return {
      projects: [...INITIAL_FEATURED_PROJECTS],
      inquiries: [],
      syncLogs: [],
    };
  }
}

async function writeStore(data: LocalStoreData): Promise<void> {
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getLocalProjects(): Promise<PortfolioProject[]> {
  const store = await readStore();
  return store.projects;
}

export async function saveLocalProjects(
  projects: PortfolioProject[],
  log?: LocalSyncLog
): Promise<void> {
  const store = await readStore();
  store.projects = projects;
  if (log) {
    store.syncLogs = [log, ...store.syncLogs].slice(0, 20);
  }
  await writeStore(store);
}

export async function getLocalSyncLogs(): Promise<LocalSyncLog[]> {
  const store = await readStore();
  return store.syncLogs;
}

export async function getLocalInquiries(): Promise<LocalInquiry[]> {
  const store = await readStore();
  return store.inquiries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createLocalInquiry(inquiry: LocalInquiry): Promise<LocalInquiry> {
  const store = await readStore();
  store.inquiries = [inquiry, ...store.inquiries];
  await writeStore(store);
  return inquiry;
}

export async function deleteLocalInquiry(id: string): Promise<boolean> {
  const store = await readStore();
  const remaining = store.inquiries.filter((item) => item.id !== id);
  if (remaining.length === store.inquiries.length) return false;
  store.inquiries = remaining;
  await writeStore(store);
  return true;
}

export async function updateLocalInquiry(
  id: string,
  patch: Partial<LocalInquiry>
): Promise<LocalInquiry | null> {
  const store = await readStore();
  const idx = store.inquiries.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  store.inquiries[idx] = {
    ...store.inquiries[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  await writeStore(store);
  return store.inquiries[idx];
}
