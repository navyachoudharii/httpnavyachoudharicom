import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Runable",
    subtitle: "Influencer Acquisition at Scale",
    description: "Scaled from 0 to 3K+ influencer partnerships in record time across US, UK & Canada.",
    metric: "+3K",
    metricLabel: "Partnerships",
    image: null, // Placeholder for project screenshot
    link: null,
  },
  {
    title: "Otter",
    subtitle: "Community-Led Growth",
    description: "Built organic acquisition engine through community strategies and cold email systems.",
    metric: "1.5K",
    metricLabel: "Organic Users",
    image: null,
    link: "https://useotter.app/app",
  },
  {
    title: "Grapevine",
    subtitle: "Engagement Optimization",
    description: "Redesigned engagement flow and content loops to boost user retention.",
    metric: "+22%",
    metricLabel: "Engagement Lift",
    image: null,
    link: null,
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-3">
              Selected Work
            </p>
            <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl">
              My Work
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Real experiments. Real results. Here's where chaos meets strategy.
          </p>
        </div>

        {/* Project Cards - Large Visual Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="visual-card group"
            >
              {/* Image Placeholder */}
              <div className="aspect-[4/3] bg-muted flex items-center justify-center relative overflow-hidden">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="text-6xl font-black text-primary/20 mb-2">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Project Screenshot
                    </p>
                  </div>
                )}
                
                {/* Metric Badge */}
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full">
                  <span className="font-bold">{project.metric}</span>
                  <span className="text-sm ml-1 opacity-90">{project.metricLabel}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-primary font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 -m-2 text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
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