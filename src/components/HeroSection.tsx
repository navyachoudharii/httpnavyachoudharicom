import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import navyaPhoto from "@/assets/navya-photo.png";

const HeroSection = () => {
  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center pt-20 section-padding">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-5rem)]">
          {/* Left Side - Text */}
          <div className="flex flex-col justify-center py-12 lg:py-20 order-2 lg:order-1">
            {/* Small Tag */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Growth Marketer
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="heading-bold mb-6">
              Call me{" "}
              <span className="gradient-text">Nacho.</span>
              <br />
              <span className="text-muted-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                (aka Navya Choudhari)
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed">
              Your chaotic good Growth Marketer. I turn messy startup data into clean revenue streams.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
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
              </Button>
            </div>
          </div>

          {/* Right Side - Photo */}
          <div className="relative flex items-center justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-md lg:max-w-none lg:w-full">
              {/* Photo Container */}
              <div className="relative aspect-[3/4] lg:aspect-[4/5] w-full overflow-hidden rounded-3xl bg-muted">
                <img
                  src={navyaPhoto}
                  alt="Navya Choudhari - Growth Marketer"
                  className="w-full h-full object-cover object-center"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
              
              {/* Decorative accent */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-primary/20 rounded-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;