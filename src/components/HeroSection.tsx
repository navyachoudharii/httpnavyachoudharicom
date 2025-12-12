import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const HeroSection = () => {
  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center section-padding pt-32">
      <div className="container-custom text-center">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-[1.1]">
          Turning Startup Chaos into{" "}
          <span className="gradient-text">Predictable Revenue</span>
        </h1>

        {/* Sub-headline */}
        <h2 className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-normal">
          I'm Navya. I bridge the gap between "gut feeling" and "data-driven growth" for early-stage brands.
        </h2>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            onClick={scrollToWork}
            className="text-base px-8 py-6 font-semibold"
          >
            View My Work
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={scrollToContact}
            className="text-base px-8 py-6 font-semibold"
          >
            Let's Talk Growth
            <MessageCircle className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;