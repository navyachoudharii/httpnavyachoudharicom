const caseStudies = [
  {
    title: "Runable User Acquisition",
    challenge: "High CAC and low visibility in a crowded influencer marketing space.",
    fix: "Launched A/B tested outreach campaigns and optimized the partnership funnel across US, UK & Canada.",
    result: "+3K",
    resultText: "influencer partnerships closed while achieving $3 CPM",
  },
  {
    title: "Otter Organic Growth",
    challenge: "The company relied entirely on paid ads; organic traffic was non-existent.",
    fix: "Implemented community-led growth strategy and high-converting cold email systems.",
    result: "1.5K",
    resultText: "organic users acquired in the first month",
  },
  {
    title: "Grapevine Funnel Optimization",
    challenge: "High traffic, but visitors weren't converting into engaged users.",
    fix: "Redesigned the engagement flow and added targeted content loops.",
    result: "+22%",
    resultText: "boost in user engagement within 8 weeks",
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-4">
          Case Studies
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12">
          The Work
        </h2>

        {/* Case Study Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bento-card flex flex-col"
            >
              {/* Title */}
              <h3 className="text-xl font-bold text-foreground mb-4">
                {study.title}
              </h3>

              {/* Challenge */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-1">
                  The Challenge
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {study.challenge}
                </p>
              </div>

              {/* Fix */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-1">
                  The Fix
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {study.fix}
                </p>
              </div>

              {/* Result - Big Number */}
              <div className="mt-auto pt-4 border-t border-border">
                <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
                  The Result
                </p>
                <div className="metric-number">{study.result}</div>
                <p className="text-sm text-muted-foreground">
                  {study.resultText}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;