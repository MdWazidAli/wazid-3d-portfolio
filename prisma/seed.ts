import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const INITIAL_PROJECTS = [
  {
    slug: "exammitra",
    title: "ExamMitra",
    description:
      "Live Auto-Pilot Exam Platform engineered for seamless online assessments, automated evaluation pipelines, smart question banks, and real-time candidate analytics.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
    liveUrl: "https://exammitra-bihar.vercel.app/",
    githubUrl: "https://github.com/MdWazidAli",
    language: "TypeScript",
    featured: true,
    source: "featured",
  },
  {
    slug: "movie-discovery-app",
    title: "Movie Discovery App",
    description:
      "Modern cinematic discovery web app powered by TMDB API with instant search, genre filtering, trending carousels, and responsive Tailwind CSS glassmorphic UI.",
    techStack: ["React JS", "Tailwind CSS", "TMDB API", "JavaScript", "Netlify"],
    liveUrl: "https://wazid-app.netlify.app/",
    githubUrl: "https://github.com/MdWazidAli",
    language: "JavaScript",
    featured: true,
    source: "featured",
  },
  {
    slug: "java-quiz-application",
    title: "Java Quiz Application",
    description:
      "Interactive desktop quiz engine built with Java Swing and OOP architecture featuring real-time scoring, countdown timers, question shuffling, and instant result breakdowns.",
    techStack: ["Java", "Java Swing", "AWT", "OOP", "Real-time Scoring"],
    liveUrl: null,
    githubUrl: "https://github.com/MdWazidAli",
    language: "Java",
    featured: true,
    source: "featured",
  },
];

async function main() {
  for (const project of INITIAL_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        description: project.description,
        techStack: project.techStack,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        language: project.language,
        featured: project.featured,
      },
      create: project,
    });
  }
  console.log("Seeded initial featured projects successfully.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
