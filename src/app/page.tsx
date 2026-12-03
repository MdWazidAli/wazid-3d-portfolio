import React from "react";
import BentoHighlights from "@/components/BentoHighlights";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import TimelineSection from "@/components/TimelineSection";
import { getPortfolioProjects } from "@/lib/github-sync";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { projects, storageMode, lastSyncedAt } = await getPortfolioProjects();

  return (
    <main className="relative min-h-screen bg-obsidian text-zinc-100">
      <Navbar />
      <HeroSection />
      <BentoHighlights />
      <TechStackSection />
      <ProjectsSection
        initialProjects={projects}
        initialStorageMode={storageMode}
        initialSyncedAt={lastSyncedAt}
      />
      <TimelineSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
