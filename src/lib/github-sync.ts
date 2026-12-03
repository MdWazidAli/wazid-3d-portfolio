import {
  getLocalProjects,
  saveLocalProjects,
} from "./fallback-store";
import {
  INITIAL_FEATURED_PROJECTS,
  PERSONAL_INFO,
  PortfolioProject,
} from "./portfolio-data";
import { isDatabaseConfigured, prisma } from "./prisma";

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  has_pages: boolean;
  updated_at: string;
  pushed_at: string;
}

const TECH_LABEL_MAP: Record<string, string> = {
  nextjs: "Next.js",
  "next-js": "Next.js",
  reactjs: "React",
  react: "React",
  tailwindcss: "Tailwind CSS",
  tailwind: "Tailwind CSS",
  springboot: "Spring Boot",
  "spring-boot": "Spring Boot",
  springai: "Spring AI",
  "spring-ai": "Spring AI",
  typescript: "TypeScript",
  javascript: "JavaScript",
  postgresql: "PostgreSQL",
  postgres: "PostgreSQL",
  mysql: "MySQL",
  prisma: "Prisma",
  threejs: "Three.js",
  "three-js": "Three.js",
  aws: "AWS",
  vercel: "Vercel",
  netlify: "Netlify",
  java: "Java",
  html5: "HTML5",
  css3: "CSS3",
  "tmdb-api": "TMDB API",
  "rest-api": "REST APIs",
};

function formatRepoTitle(name: string): string {
  if (/^[A-Z]/.test(name) && !name.includes("-") && !name.includes("_")) {
    return name;
  }
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function normalizeTechTag(tag: string): string {
  const key = tag.toLowerCase().trim();
  if (TECH_LABEL_MAP[key]) return TECH_LABEL_MAP[key];
  return tag
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function normalizeUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

async function probeVercelUrl(repoName: string): Promise<string | null> {
  const slug = repoName.toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const candidate = `https://${slug}.vercel.app`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1600);

  try {
    const res = await fetch(candidate, {
      method: "HEAD",
      signal: controller.signal,
      redirect: "follow",
    });
    if (res.ok) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function resolveLiveUrl(repo: GitHubRepo, username: string): Promise<string | null> {
  const homepage = normalizeUrl(repo.homepage);
  if (homepage) return homepage;

  const vercelCandidate = await probeVercelUrl(repo.name);
  if (vercelCandidate) return vercelCandidate;

  if (repo.has_pages) {
    return `https://${username.toLowerCase()}.github.io/${repo.name}/`;
  }
  return null;
}

function buildTechStack(repo: GitHubRepo, liveUrl: string | null): string[] {
  const tags = new Set<string>();
  if (repo.language) {
    tags.add(repo.language);
  }
  for (const topic of repo.topics ?? []) {
    tags.add(normalizeTechTag(topic));
  }
  if (liveUrl?.includes("vercel.app")) {
    tags.add("Vercel");
  } else if (liveUrl?.includes("netlify.app")) {
    tags.add("Netlify");
  }
  if (tags.size === 0) {
    tags.add("Full-Stack");
  }
  return Array.from(tags).slice(0, 6);
}

export interface SyncProjectsResult {
  success: boolean;
  storageMode: "neon-postgres" | "local-fallback";
  reposFound: number;
  reposSynced: number;
  projects: PortfolioProject[];
  syncedAt: string;
  warning?: string;
}

export async function getPortfolioProjects(): Promise<{
  projects: PortfolioProject[];
  storageMode: "neon-postgres" | "local-fallback";
  lastSyncedAt: string | null;
}> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.project.findMany({
        orderBy: [{ featured: "desc" }, { stars: "desc" }, { syncedAt: "desc" }],
      });

      if (rows.length > 0) {
        return {
          projects: rows.map((row) => ({
            id: row.id,
            githubId: row.githubId,
            slug: row.slug,
            title: row.title,
            description: row.description,
            techStack: row.techStack,
            liveUrl:
              row.slug === "exammitra"
                ? "https://exammitra-bihar.vercel.app/"
                : row.liveUrl,
            githubUrl: row.githubUrl,
            imageUrl: row.imageUrl,
            stars: row.stars,
            forks: row.forks,
            language: row.language,
            featured: row.featured,
            source: row.source,
            syncedAt: row.syncedAt.toISOString(),
          })),
          storageMode: "neon-postgres",
          lastSyncedAt: rows[0]?.syncedAt.toISOString() ?? null,
        };
      }

      // Auto-seed featured projects if Neon table is empty
      for (const item of INITIAL_FEATURED_PROJECTS) {
        await prisma.project.upsert({
          where: { slug: item.slug },
          update: {},
          create: {
            slug: item.slug,
            title: item.title,
            description: item.description,
            techStack: item.techStack,
            liveUrl: item.liveUrl,
            githubUrl: item.githubUrl,
            language: item.language ?? null,
            featured: item.featured,
            source: item.source,
          },
        });
      }

      return {
        projects: INITIAL_FEATURED_PROJECTS,
        storageMode: "neon-postgres",
        lastSyncedAt: new Date().toISOString(),
      };
    } catch (err) {
      console.error("Prisma getPortfolioProjects failed, falling back:", err);
    }
  }

  const local = await getLocalProjects();
  return {
    projects: local,
    storageMode: "local-fallback",
    lastSyncedAt: local[0]?.syncedAt ?? null,
  };
}

export async function syncProjectsFromGitHub(
  trigger: string = "manual"
): Promise<SyncProjectsResult> {
  const username = (process.env.GITHUB_USERNAME || PERSONAL_INFO.githubUsername).trim();
  const token = process.env.GITHUB_TOKEN?.trim();
  const nowIso = new Date().toISOString();

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "wazid-dev-portfolio-sync",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let repos: GitHubRepo[] = [];
  let warning: string | undefined;

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
      { headers, cache: "no-store" }
    );

    if (!response.ok) {
      warning = `GitHub API returned status ${response.status}. Preserving existing featured projects.`;
    } else {
      const payload = (await response.json()) as GitHubRepo[];
      repos = payload.filter(
        (repo) =>
          !repo.archived &&
          repo.name.toLowerCase() !== username.toLowerCase() &&
          (!repo.fork || repo.stargazers_count > 0 || Boolean(repo.homepage))
      );
    }
  } catch (err) {
    warning =
      err instanceof Error
        ? `GitHub fetch unavailable (${err.message}). Preserving existing projects.`
        : "GitHub fetch unavailable. Preserving existing projects.";
  }

  const syncedProjects: PortfolioProject[] = [];

  for (const repo of repos) {
    const slug = repo.name.toLowerCase().replace(/[^a-z0-9-_]/g, "-");
    const featuredMatch = INITIAL_FEATURED_PROJECTS.find(
      (f) =>
        f.slug === slug ||
        f.title.toLowerCase().replace(/\s+/g, "-") === slug ||
        slug.includes(f.slug)
    );
    const liveUrl =
      featuredMatch?.slug === "exammitra"
        ? featuredMatch.liveUrl
        : await resolveLiveUrl(repo, username);

    syncedProjects.push({
      id: featuredMatch?.id ?? `gh-${repo.id}`,
      githubId: repo.id,
      slug,
      title: featuredMatch?.title ?? formatRepoTitle(repo.name),
      description:
        repo.description?.trim() ||
        featuredMatch?.description ||
        `Full-stack project engineered in ${repo.language || "modern web technologies"} and auto-synced from GitHub.`,
      techStack:
        featuredMatch && repo.topics?.length === 0
          ? featuredMatch.techStack
          : buildTechStack(repo, liveUrl),
      liveUrl:
        (featuredMatch?.slug === "exammitra"
          ? featuredMatch.liveUrl
          : liveUrl ?? featuredMatch?.liveUrl) ?? null,
      githubUrl: repo.html_url,
      imageUrl: `https://opengraph.githubassets.com/1/${repo.full_name}`,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      featured: Boolean(featuredMatch) || repo.stargazers_count > 0 || Boolean(liveUrl),
      source: liveUrl?.includes("vercel.app") ? "vercel" : "github",
      syncedAt: nowIso,
    });
  }

  // Ensure the 3 core featured projects are always present
  const existingSlugs = new Set(syncedProjects.map((p) => p.slug));
  for (const featured of INITIAL_FEATURED_PROJECTS) {
    if (!existingSlugs.has(featured.slug)) {
      syncedProjects.unshift({
        ...featured,
        syncedAt: nowIso,
      });
    }
  }

  if (isDatabaseConfigured()) {
    try {
      for (const proj of syncedProjects) {
        const existing = await prisma.project.findFirst({
          where: proj.githubId
            ? { OR: [{ githubId: proj.githubId }, { slug: proj.slug }] }
            : { slug: proj.slug },
        });

        const payload = {
          githubId: proj.githubId ?? existing?.githubId ?? null,
          slug: proj.slug,
          title: proj.title,
          description: proj.description,
          techStack: proj.techStack,
          liveUrl: proj.liveUrl,
          githubUrl: proj.githubUrl,
          imageUrl: proj.imageUrl ?? null,
          stars: proj.stars,
          forks: proj.forks,
          language: proj.language ?? null,
          featured: proj.featured,
          source: proj.source,
          syncedAt: new Date(nowIso),
        };

        if (existing) {
          await prisma.project.update({
            where: { id: existing.id },
            data: payload,
          });
        } else {
          await prisma.project.create({
            data: payload,
          });
        }
      }

      await prisma.syncLog.create({
        data: {
          trigger,
          reposFound: repos.length,
          reposSynced: syncedProjects.length,
          status: warning ? "partial" : "success",
          details: warning ?? `Synced ${syncedProjects.length} projects for ${username}.`,
        },
      });

      const current = await getPortfolioProjects();
      return {
        success: true,
        storageMode: "neon-postgres",
        reposFound: repos.length,
        reposSynced: syncedProjects.length,
        projects: current.projects,
        syncedAt: nowIso,
        warning,
      };
    } catch (err) {
      console.error("Prisma syncProjectsFromGitHub failed:", err);
      warning = warning
        ? `${warning} | DB fallback active.`
        : "Database unreachable; stored in local fallback cache.";
    }
  }

  await saveLocalProjects(syncedProjects, {
    id: `log-${Date.now()}`,
    trigger,
    reposFound: repos.length,
    reposSynced: syncedProjects.length,
    status: warning ? "partial" : "success",
    details: warning ?? `Synced ${syncedProjects.length} projects for ${username}.`,
    createdAt: nowIso,
  });

  return {
    success: true,
    storageMode: "local-fallback",
    reposFound: repos.length,
    reposSynced: syncedProjects.length,
    projects: syncedProjects,
    syncedAt: nowIso,
    warning,
  };
}
