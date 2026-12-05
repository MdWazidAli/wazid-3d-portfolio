export const PERSONAL_INFO = {
  brand: "WAZID.DEV",
  name: "MD Wazid Ali",
  role: "Full-Stack Java & React Developer | 2025 CSE Graduate",
  tagline:
    "Engineering resilient Spring Boot microservices, intelligent Spring AI workflows, and high-craft Next.js & 3D React web experiences.",
  location: "Bengaluru / Bihar, India",
  email: "mdwazidali01.cse@gmail.com",
  phone: "+91 6204397370",
  whatsappNumber: "916204397370",
  whatsappUrl:
    "https://wa.me/916204397370?text=Hi%20Wazid,%20I%20visited%20your%203D%20portfolio%20and%20would%20love%20to%20connect!",
  linkedinUrl: "https://www.linkedin.com/in/md-wazid-ali-a8796123b/",
  linkedinHighlight: "9K+ LinkedIn Followers",
  githubUsername: "MdWazidAli",
  githubUrl: "https://github.com/MdWazidAli",
  vercelUrl: "https://vercel.com/md-wazid-alis-projects",
  profileImage: "/profile.png",
};

export const BENTO_HIGHLIGHTS = [
  {
    id: "degree",
    badge: "Academic Excellence",
    title: "B.Tech CSE '25",
    subtitle: "MAKAUT — 75%",
    description:
      "Bengal Institute of Technology, Kolkata. Strong foundation in DSA, DBMS, OS, and Distributed Systems.",
    accent: "cyan",
  },
  {
    id: "aws",
    badge: "Cloud Credential",
    title: "AWS Certified",
    subtitle: "Cloud Practitioner",
    description:
      "Validated cloud architecture fluency across IAM, EC2, S3, serverless deployments, and scalable hosting.",
    accent: "violet",
  },
  {
    id: "java",
    badge: "Core Mastery",
    title: "Java Programming",
    subtitle: "Certified Developer",
    description:
      "Production-grade OOP, Spring Boot, RESTful APIs, Spring AI integrations, and multithreaded systems.",
    accent: "cyan",
  },
  {
    id: "community",
    badge: "Tech Influence",
    title: "9K+ LinkedIn",
    subtitle: "Tech Community",
    description:
      "Sharing full-stack engineering insights, career growth, and Java + React builds with 9,000+ developers.",
    accent: "violet",
  },
] as const;

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "cyan" | "violet";
  items: { name: string; level: string; tag: string }[];
}

export const TECH_STACK: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend & 3D UI",
    subtitle: "Interactive, fluid interfaces built for speed & depth",
    accent: "cyan",
    items: [
      { name: "React", level: "95%", tag: "UI Architecture" },
      { name: "Next.js", level: "92%", tag: "App Router & SSR" },
      { name: "Tailwind CSS", level: "96%", tag: "Design Systems" },
      { name: "HTML5", level: "98%", tag: "Semantic Web" },
      { name: "CSS3", level: "94%", tag: "Animations & Grid" },
      { name: "JavaScript", level: "93%", tag: "ES2024+ / Async" },
    ],
  },
  {
    id: "backend",
    title: "Backend & AI",
    subtitle: "Scalable Java services, AI pipelines & relational data",
    accent: "violet",
    items: [
      { name: "Java", level: "94%", tag: "Core & OOP" },
      { name: "Spring Boot", level: "90%", tag: "Microservices" },
      { name: "Spring AI", level: "85%", tag: "LLM Integration" },
      { name: "REST APIs", level: "94%", tag: "OpenAPI / Auth" },
      { name: "MySQL", level: "88%", tag: "Relational SQL" },
      { name: "PostgreSQL", level: "90%", tag: "Neon & Prisma" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    subtitle: "Zero-friction CI/CD, Git workflows & edge deployments",
    accent: "cyan",
    items: [
      { name: "AWS", level: "86%", tag: "Certified Practitioner" },
      { name: "Git", level: "93%", tag: "Version Control" },
      { name: "GitHub", level: "94%", tag: "Actions & Webhooks" },
      { name: "Vercel", level: "92%", tag: "Edge & Serverless" },
      { name: "Netlify", level: "90%", tag: "CI Deployments" },
    ],
  },
];

export interface TimelineEntry {
  id: string;
  type: "experience" | "education" | "award";
  period: string;
  title: string;
  organization: string;
  scoreOrBadge?: string;
  highlights: string[];
}

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    id: "project-engineer",
    type: "experience",
    period: "Jan 2025 – Jun 2025",
    title: "Project Engineer (Academic Role)",
    organization: "Full-Stack Engineering Team",
    scoreOrBadge: "Agile Lead",
    highlights: [
      "Architected and shipped full-stack web applications using Java, Spring Boot, and React.",
      "Collaborated in Agile sprints, managing API contracts, database schemas, and CI/CD releases.",
      "Led backend engineering across 3+ production-style academic & capstone projects.",
    ],
  },
  {
    id: "btech",
    type: "education",
    period: "Jun 2021 – Jun 2025",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Bengal Institute of Technology (MAKAUT), Kolkata",
    scoreOrBadge: "75% Aggregate",
    highlights: [
      "Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, and Cloud Computing.",
      "Completed AWS Cloud Practitioner & Java Programming certifications alongside capstone builds.",
    ],
  },
  {
    id: "12th-bseb",
    type: "education",
    period: "2019 – 2021",
    title: "12th Senior Secondary (BSEB Board)",
    organization: "S.K.M College, Bihar",
    scoreOrBadge: "75.2%",
    highlights: [
      "Science stream (Physics, Chemistry, Mathematics) with distinction in analytical problem solving.",
    ],
  },
  {
    id: "10th-bseb",
    type: "education",
    period: "2018 – 2019",
    title: "10th Secondary (BSEB Board)",
    organization: "S N S High School Nawada, Bihar",
    scoreOrBadge: "60%",
    highlights: ["Completed foundational schooling with strong participation in academics and sports."],
  },
  {
    id: "cricket-award",
    type: "award",
    period: "Sports & Leadership",
    title: "Best Performer Award (Cricket)",
    organization: "Inter-College / Tournament Recognition",
    scoreOrBadge: "Award Winner",
    highlights: [
      "Recognized as Best Performer for consistent match-winning performances, teamwork, and composure under pressure.",
    ],
  },
];

export interface PortfolioProject {
  id: string;
  githubId?: number | null;
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string | null;
  githubUrl: string;
  imageUrl?: string | null;
  stars: number;
  forks: number;
  language?: string | null;
  featured: boolean;
  source: string;
  syncedAt: string;
}

export const INITIAL_FEATURED_PROJECTS: PortfolioProject[] = [
    {
    id: "featured-bharat-fire-interior",
    githubId: null,
    slug: "bharat-fire-interior",
    title: "Bharat Fire & Interior Services",
    description:
      "Full-Stack Fire Safety & Luxury Interior Design Platform featuring 22+ Indian & Western architectural layouts, real-time Project Cost Estimator, Bihar Sharif Google Maps integration, and a password-protected Owner Admin CMS.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Vercel"],
     liveUrl: "https://bharat-fire-interior.vercel.app",
    githubUrl: "https://github.com/MdWazidAli/bharat-fire-interior",

    imageUrl: null,
    stars: 0,
    forks: 0,
    language: "TypeScript",
    featured: true,
    source: "featured",
    syncedAt: "2026-12-04T00:00:00.000Z",
  },

  {
    id: "featured-movie-discovery",
    githubId: null,
    slug: "movie-discovery-app",
    title: "Movie Discovery App",
    description:
      "Modern cinematic discovery web app powered by TMDB API with instant search, genre filtering, trending carousels, and responsive Tailwind CSS glassmorphic UI.",
    techStack: ["React JS", "Tailwind CSS", "TMDB API", "JavaScript", "Netlify"],
    liveUrl: "https://wazid-app.netlify.app/",
    githubUrl: "https://github.com/MdWazidAli",
    imageUrl: null,
    stars: 0,
    forks: 0,
    language: "JavaScript",
    featured: true,
    source: "featured",
    syncedAt: "2025-06-01T00:00:00.000Z",
  },
  {
    id: "featured-java-quiz",
    githubId: null,
    slug: "java-quiz-application",
    title: "Java Quiz Application",
    description:
      "Interactive desktop quiz engine built with Java Swing and OOP architecture featuring real-time scoring, countdown timers, question shuffling, and instant result breakdowns.",
    techStack: ["Java", "Java Swing", "AWT", "OOP", "Real-time Scoring"],
    liveUrl: null,
    githubUrl: "https://github.com/MdWazidAli",
    imageUrl: null,
    stars: 0,
    forks: 0,
    language: "Java",
    featured: true,
    source: "featured",
    syncedAt: "2025-06-01T00:00:00.000Z",
  },
];
