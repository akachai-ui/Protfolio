import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { DbdAnalyticsSection } from "@/components/DbdAnalyticsSection";
import { ExecutiveFooter } from "@/components/ExecutiveFooter";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <SkillsSection />
        <DbdAnalyticsSection />
      </main>
      <ExecutiveFooter />
    </div>
  );
}
