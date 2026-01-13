import BackgroundGraphics from "@/components/BackgroundGraphics";
import FloatingNav from "@/components/FloatingNav";
import Hero from "@/components/Hero";
import StoryTimeline from "@/components/StoryTimeline";
import MetricsGrid from "@/components/MetricsGrid";
import ContentGallery from "@/components/ContentGallery";
import Allies from "@/components/Allies";
import FooterCTA from "@/components/FooterCTA";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent relative selection:bg-neon-blue selection:text-black">
      <FloatingNav />
      <BackgroundGraphics />

      <Hero />
      <MetricsGrid />
      <Services />
      <StoryTimeline />
      <ContentGallery />
      <Allies />
      <FooterCTA />
    </main>
  );
}
