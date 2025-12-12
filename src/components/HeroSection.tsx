import { Button } from "@/components/ui/button";
import navyaPhoto from "@/assets/navya-photo.png";

const HeroSection = () => {
  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center pt-20 section-padding graph-paper-bg">
      <div className="container-custom w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-5rem)]">
          {/* Left Side - Text (50% width) */}
          <div className="flex flex-col justify-center py-12 lg:py-20 order-2 lg:order-1">
            {/* Small Tag */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider font-mono">
                Growth Marketer / Chaos Enthusiast
              </span>
            </div>

            {/* Main Headline with Glitch Effect - Stacked */}
            <h1 className="hero-headline mb-6">
              <span className="glitch-text block" data-text="CALL">CALL</span>
              <span className="glitch-text block" data-text="ME">ME</span>
              <span className="glitch-text block" data-text="NACHO.">NACHO.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed">
              Your chaotic good Growth Marketer. I turn messy startup data into predictable revenue.
            </p>

            {/* CTA Button - Pill shaped, black with neon green hover */}
            <div className="flex">
              <Button 
                size="lg" 
                onClick={scrollToWork}
                className="chaos-cta text-base px-10 py-7 font-bold rounded-full"
              >
                STEAL MY STRATEGY 🤫
              </Button>
            </div>
          </div>

          {/* Right Side - Photo (50% width) */}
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
