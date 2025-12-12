import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ChaosMarquee from "@/components/ChaosMarquee";
import WorkSection from "@/components/WorkSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden noise-bg">
      <Navigation />
      <HeroSection />
      <ChaosMarquee />
      <WorkSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;