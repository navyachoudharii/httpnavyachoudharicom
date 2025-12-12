import { Brain, Zap, Heart, Flame, Crown, Sparkles } from "lucide-react";

const AboutSection = () => {
  const superpowers = [
    {
      icon: Zap,
      title: "Hyperfocus Mode",
      description: "When I lock in, I go DEEP. Complex experiments? Done in hours, not days.",
      color: "text-neon-yellow",
    },
    {
      icon: Brain,
      title: "Fast Connections",
      description: "My brain sees patterns others miss. Growth hacks? They come naturally.",
      color: "text-neon-cyan",
    },
    {
      icon: Heart,
      title: "Raw Empathy",
      description: "I feel what users feel. That intensity? It makes me a better marketer.",
      color: "text-neon-pink",
    },
    {
      icon: Flame,
      title: "Relentless Drive",
      description: "Rejection? I've built resilience. I iterate faster, fail forward, keep going.",
      color: "text-neon-orange",
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Crown className="w-6 h-6 text-secondary animate-wiggle" />
            <span className="text-sm uppercase tracking-widest text-muted-foreground">My Story</span>
            <Crown className="w-6 h-6 text-secondary animate-wiggle" style={{ animationDelay: "0.5s" }} />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            I wear my <span className="gradient-text">chaos</span> as a crown
          </h2>
        </div>

        {/* Main Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="text-xl text-foreground/90 leading-relaxed">
              I'm <span className="text-primary font-semibold">20 years old</span>, studying Economics & Psychology at Christ University, 
              Bangalore. And yeah, I have <span className="text-neon-cyan font-semibold">ADHD</span> and{" "}
              <span className="text-neon-pink font-semibold">BPD</span>.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              For a long time, I thought my brain was broken. Too fast. Too intense. Too much.
              Then I realized: <span className="italic">that's the whole point.</span>
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              My neurodivergent brain doesn't just think outside the box — 
              <span className="font-semibold text-secondary"> it doesn't even see the box</span>. 
              I process information at lightspeed, connect dots that seem invisible, 
              and bring an intensity to everything I do.
            </p>
            <div className="flex items-center gap-2 text-lg">
              <Sparkles className="w-5 h-5 text-neon-yellow" />
              <span className="font-medium">That's not a bug. That's my <span className="gradient-text font-bold">unfair advantage</span>.</span>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="gradient-border p-8 glow-pink">
              <div className="text-center">
                <div className="text-6xl mb-4">👑</div>
                <h3 className="font-display text-2xl font-bold mb-4 gradient-text">
                  The "Messy" Brain Advantage
                </h3>
                <ul className="text-left space-y-3 text-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-neon-pink">→</span>
                    <span>Racing thoughts = <strong className="text-foreground">rapid ideation</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-neon-cyan">→</span>
                    <span>Emotional intensity = <strong className="text-foreground">deep user empathy</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-neon-yellow">→</span>
                    <span>Pattern recognition = <strong className="text-foreground">growth instincts</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-neon-orange">→</span>
                    <span>Hyperfocus = <strong className="text-foreground">obsessive execution</strong></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Superpowers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {superpowers.map((power, index) => (
            <div 
              key={index}
              className="gradient-border p-6 card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <power.icon className={`w-10 h-10 ${power.color} mb-4 group-hover:animate-wiggle`} />
              <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                {power.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {power.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
