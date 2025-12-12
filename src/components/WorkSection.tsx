import { ExternalLink } from "lucide-react";

const caseStudies = [
  {
    title: "Runable",
    description: "Scaled influencer acquisition from 0 to 50+ partnerships in just 20 days across US, UK & Canada markets.",
    metric: "+3K",
    metricLabel: "Influencer Deals",
    link: null,
  },
  {
    title: "Grapevine",
    description: "Executed growth strategy across digital channels, driving measurable increases in user engagement.",
    metric: "+22%",
    metricLabel: "Engagement Boost",
    link: null,
  },
  {
    title: "Otter",
    description: "Drove organic acquisition through community-led strategies and high-converting cold email systems.",
    metric: "1.5K",
    metricLabel: "Organic Users in Month 1",
    link: "https://useotter.app/app",
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-4">
          Selected Work
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          The Metrics
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          Real results from real experiments. Here's what happens when strategy meets execution.
        </p>

        {/* Case Study Cards - Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bento-card flex flex-col justify-between group"
            >
              <div>
                {/* Header with title and link */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-foreground">
                    {study.title}
                  </h3>
                  {study.link && (
                    <a
                      href={study.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 -m-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {study.description}
                </p>
              </div>

              {/* Big Metric */}
              <div className="pt-4 border-t border-border">
                <div className="metric-number">{study.metric}</div>
                <p className="text-sm text-muted-foreground font-medium">
                  {study.metricLabel}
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