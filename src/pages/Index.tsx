import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ChaosMarquee from "@/components/ChaosMarquee";
import WorkSection from "@/components/WorkSection";
import SocialProofSection from "@/components/SocialProofSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg">
      <Navigation />
      <HeroSection />
      <ExperienceSection />
      <ChaosMarquee />
      <WorkSection />
      <SocialProofSection />
      <Footer />
    </main>
  );
};

export default Index;
