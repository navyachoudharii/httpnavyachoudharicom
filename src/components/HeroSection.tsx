import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, Crown, Zap } from "lucide-react";
import navyaPhoto from "@/assets/navya-photo.png";

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Animated Background Blobs */}
      <div className="blob w-96 h-96 bg-neon-pink/30 top-10 -left-48" style={{ animationDelay: "0s" }} />
      <div className="blob w-80 h-80 bg-neon-orange/30 top-1/3 -right-40" style={{ animationDelay: "2s" }} />
      <div className="blob w-64 h-64 bg-neon-cyan/30 bottom-20 left-1/4" style={{ animationDelay: "4s" }} />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Profile Photo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-pink via-neon-orange to-neon-cyan rounded-full blur-xl opacity-60 animate-pulse" />
            <img 
              src={navyaPhoto} 
              alt="Navya Choudhari" 
              className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover border-4 border-background shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 text-3xl animate-bounce">👑</div>
          </div>
        </div>

        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 animate-bounce-slow">
          <Crown className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium text-foreground/80">Growth Person Extraordinaire</span>
          <Sparkles className="w-4 h-4 text-neon-cyan" />
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold mb-4 leading-none tracking-tight">
          <span className="gradient-text block">NACHO</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-6 font-medium">
          aka Navya Choudhari
        </p>

        {/* Tagline */}
        <p className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 font-display font-bold">
          I ship fast. I break things. I make it <span className="text-neon-cyan">rain users</span>. 🌧️
        </p>

        <p className="text-lg text-muted-foreground mb-4 font-medium">
          Growth Marketer <span className="text-neon-pink">×</span> Product Experimenter <span className="text-neon-orange">×</span> 
          <span className="text-neon-cyan"> Chaos Channeler</span> ✨
        </p>

        <p className="text-base text-foreground/70 max-w-2xl mx-auto mb-8">
          20 y/o turning my neurodivergent brain into an <span className="text-primary font-semibold">unfair advantage</span> 🧠💥
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button variant="hero" size="xl" onClick={scrollToContact} className="group">
            Let's Chat
            <Zap className="w-5 h-5 group-hover:animate-wiggle" />
          </Button>
          <Button variant="neon" size="xl" onClick={scrollToWork}>
            See My Work
            <ArrowDown className="w-5 h-5" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { number: "50+", label: "Influencer Deals", emoji: "🤝" },
            { number: "$3", label: "CPM Achieved", emoji: "💰" },
            { number: "22%", label: "Engagement Boost", emoji: "📈" },
            { number: "1.5K", label: "Organic Users", emoji: "🚀" },
          ].map((stat, index) => (
            <div 
              key={index}
              className="gradient-border p-4 text-center card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-2xl mb-1">{stat.emoji}</div>
              <div className="text-3xl font-display font-bold gradient-text">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;
