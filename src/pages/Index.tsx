import { useSEO } from "@/hooks/useSEO";
import LandingNav from "@/components/layout/LandingNav";
import HeroScenes from "@/components/ui-custom/HeroScenes";
import {
  ClosingInvitation,
  EmotionalStorytelling,
  EmotionalWellnessIntro,
  EverydayWellbeing,
  FounderSection,
  MeetCharacters,
  PlatformExperience,
  WellnessFooter,
  WhyWellMind,
} from "@/components/ui-custom/WellnessHomepageSections";

const Index = () => {
  useSEO({
    title: "WellMindAI — Emotional wellness, at your pace",
    description: "Explore everyday emotional wellbeing with supportive conversation, journaling, and reflection from WellMindAI.",
    path: "/",
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNav />
      <main>
        <HeroScenes />
        <EmotionalWellnessIntro />
        <MeetCharacters />
        <EmotionalStorytelling />
        <PlatformExperience />
        <EverydayWellbeing />
        <WhyWellMind />
        <FounderSection />
        <ClosingInvitation />
      </main>
      <WellnessFooter />
    </div>
  );
};

export default Index;