/** @format */

import AchievementsSection from "./components/organisms/AchivementSection";
import HeroSection from "./components/organisms/Hero";
import ExperienceTimeline from "./components/organisms/ExperienceTimeline";
import FloatingSocials from "./components/organisms/FloatingSocials";
import Technical from "./components/organisms/Technical";
import MyProjects from "./components/organisms/MyProjects";
import Education from "./components/organisms/Education";
import Footer from "./components/organisms/Footer";

const Index = () => {
  return (
    <>
      <HeroSection />
      <Technical />
      <MyProjects />
      <ExperienceTimeline />
      <Education />
      <AchievementsSection />
      <Footer />
      <FloatingSocials />
    </>
  );
};

export default Index;
