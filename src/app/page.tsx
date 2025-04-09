import Timeline from "./components/organisms/Timeline";
import AchievementsSection from "./components/organisms/AchivementSection";
import HeroSection from "./components/organisms/Hero";
import ExperienceTimeline from "./components/organisms/ExperienceTimeline";
import Publications from "./components/organisms/Publications";

const Index = () => {
  return (
    <>
      <HeroSection />
      <Timeline />
      <AchievementsSection />
      <ExperienceTimeline />
      <Publications />
    </>
  );
};

export default Index;
