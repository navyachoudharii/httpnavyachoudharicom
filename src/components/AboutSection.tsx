import navyaPhoto from "@/assets/navya-photo.png";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Label */}
        <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-4">
          The Chaos
        </p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Why "Chaos Enthusiast"?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Because growth isn't linear. I thrive in the messy middle of startups, building playbooks where none exist.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              While others see disorder, I see patterns. While they wait for clarity, I'm already testing. Speed and adaptability aren't just skills—they're survival instincts I've honed working with early-stage companies.
            </p>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bento-card p-4 lg:p-8">
              <img
                src={navyaPhoto}
                alt="Navya Choudhari - Growth Marketer"
                className="w-full rounded-xl object-cover aspect-square"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;