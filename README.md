# WAZID.DEV — 3D Full-Stack Developer Portfolio

Production-ready 3D developer portfolio for **MD Wazid Ali** built with **Next.js (App Router)**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, **Prisma ORM**, and **Neon PostgreSQL**.

## Features

1. **Interactive 3D Cyber-Sphere & Tilt UI**
   - Real-time Three.js / React Three Fiber 3D crystal + orbital rings + cyber-sphere particle network in the Hero section that reacts smoothly to mouse movement.
   - Glowing 3D floating hexagonal frame for `/public/profile.jpg`.
   - 3D perspective tilt cards with dynamic neon spotlight sheen for Highlights, Tech Stack, and Projects.
2. **100% Auto-Synced Projects Engine (`/api/sync-projects`)**
   - Fetches public repositories from `https://api.github.com/users/MdWazidAli/repos`.
   - Auto-detects live homepage / Vercel / GitHub Pages URLs and merges with featured projects (`ExamMitra`, `Movie Discovery App`, `Java Quiz Application`).
   - Supports manual sync, Vercel Cron (`vercel.json` every 6 hours), and GitHub Webhooks (`POST /api/sync-projects`).
3. **Smart Contact, WhatsApp & AI Gmail Draft Approval (`/admin`)**
   - Visitors can message via WhatsApp, connect on LinkedIn, or submit a Direct Inquiry (`POST /api/contact`).
   - Inquiries are stored in Neon PostgreSQL (`inquiries` table), send an instant alert email to `mdwazidali01.cse@gmail.com`, and generate a tailored reply draft via Gemini API (`GEMINI_API_KEY`).
   - Password-protected `/admin` dashboard allows reviewing, editing, regenerating, and 1-click **"Approve & Send Reply"** via Gmail SMTP (Nodemailer).
4. **SEO & Resume Ready**
   - Dynamic `/sitemap.xml` and `/robots.txt` routes.
   - Printable / Save-as-PDF Resume at `/resume`.

## Quick Setup

1. Copy `.env.example` to `.env` and fill in your credentials:
   - `DATABASE_URL` (Neon PostgreSQL connection string)
   - `GEMINI_API_KEY` (Google AI Studio)
   - `SMTP_EMAIL` & `SMTP_APP_PASSWORD` (Gmail App Password)
   - `ADMIN_PASSWORD` (for `/admin`)
2. Push schema & seed initial featured projects:
   ```bash
   npx prisma db push
   npm run db:seed
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Optional GitHub Webhook for instant zero-push sync:
   - In GitHub repo/org settings, point a Webhook (`push` & `repository` events) to `https://your-domain.vercel.app/api/sync-projects` with `GITHUB_WEBHOOK_SECRET`.
