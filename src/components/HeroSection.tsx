import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const tools = [
  { name: "GA4", icon: "📊" },
  { name: "HubSpot", icon: "🟠" },
  { name: "Figma", icon: "🎨" },
  { name: "SQL", icon: "🗃️" },
  { name: "Notion", icon: "📝" },
  { name: "Mixpanel", icon: "📈" },
];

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
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          I'm Navya. A Growth Marketer who helps brands scale from 0 to 1 through data-driven experiments.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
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
            Let's Talk
            <MessageCircle className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Social Proof - Tools Strip */}
        <div className="border-t border-border pt-10">
          <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider font-medium">
            Tools I Master
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <div key={tool.name} className="tool-badge">
                <span>{tool.icon}</span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;