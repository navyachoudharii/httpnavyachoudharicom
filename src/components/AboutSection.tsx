import { Zap, Heart, Eye, Target } from "lucide-react";

const AboutSection = () => {
  const superpowers = [
    {
      icon: Zap,
      title: "Hyperfocus Mode",
      description: "When I lock in, I go DEEP. Complex experiments? Done in hours, not days.",
      color: "text-primary",
    },
    {
      icon: Eye,
      title: "Pattern Recognition",
      description: "I see patterns others miss. Growth opportunities become clear to me quickly.",
      color: "text-secondary",
    },
    {
      icon: Heart,
      title: "Deep Empathy",
      description: "I feel what users feel. That intensity makes me a better marketer.",
      color: "text-accent",
    },
    {
      icon: Target,
      title: "Relentless Drive",
      description: "I've built resilience. I iterate faster, fail forward, keep going.",
      color: "text-primary",
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-muted-foreground mb-4 block">Who is NACHO?</span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Seeing signal early and <span className="gradient-text">acting fast</span>
          </h2>
        </div>

        {/* Main Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="text-xl text-foreground/90 leading-relaxed">
              I am a <span className="text-primary font-semibold">20-year-old</span> student of Economics and Psychology at Christ University, 
              Bangalore. I also have <span className="text-secondary font-semibold">ADHD</span> and{" "}
              <span className="text-accent font-semibold">BPD</span>.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              For years, I believed my mind was too fast and too intense. Over time, I learned that these traits are not limitations. They are strengths.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              My neurodivergent thinking helps me process information quickly, identify patterns others miss, and approach problems with originality and focus.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              It is not a flaw. <span className="font-semibold text-primary">It is my advantage.</span>
            </p>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="gradient-border p-8 glow-pink">
              <div className="text-center">
                <h3 className="font-display text-2xl font-bold mb-4 gradient-text">
                  How my brain works?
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
