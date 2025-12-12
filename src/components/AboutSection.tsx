const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-muted/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Big Statement */}
          <div>
            <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-4">
              The Chaos Philosophy
            </p>
            <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl mb-6">
              Why "Chaos" Enthusiast?
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Most marketers fear the messy "zero-to-one" phase. <span className="text-foreground font-semibold">I run toward it.</span>
              </p>
              <p>
                Startups are chaotic by nature. You don't need a playbook—you need someone to build the playbook.
              </p>
              <p>
                I thrive in the ambiguity of early-stage growth, using rapid experimentation to find order, traction, and scale.
              </p>
            </div>
          </div>

          {/* Right - Stats/Skills */}
          <div className="grid grid-cols-2 gap-4">
            <div className="visual-card p-6 text-center">
              <div className="text-4xl font-black text-primary mb-2">3K+</div>
              <p className="text-sm text-muted-foreground">Influencer Deals</p>
            </div>
            <div className="visual-card p-6 text-center">
              <div className="text-4xl font-black text-primary mb-2">$3</div>
              <p className="text-sm text-muted-foreground">CPM Achieved</p>
            </div>
            <div className="visual-card p-6 text-center">
              <div className="text-4xl font-black text-primary mb-2">22%</div>
              <p className="text-sm text-muted-foreground">Engagement Boost</p>
            </div>
            <div className="visual-card p-6 text-center">
              <div className="text-4xl font-black text-primary mb-2">1.5K</div>
              <p className="text-sm text-muted-foreground">Organic Users</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;