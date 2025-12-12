const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="max-w-3xl">
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Why "Chaos" Enthusiast?
          </h2>
          
          {/* Body Copy */}
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Most marketers fear the messy "zero-to-one" phase. <span className="text-foreground font-medium">I run toward it.</span>
            </p>
            <p>
              Startups are chaotic by nature. You don't need a playbook—you need someone to build the playbook. I thrive in the ambiguity of early-stage growth, using rapid experimentation to find order, traction, and scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;