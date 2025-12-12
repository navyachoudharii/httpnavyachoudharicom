import { Users, TrendingUp, FileText } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "User Acquisition",
    description: "From cold outreach to viral loops, I build systems that bring users in the door—and keep them coming back.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Rate Optimization",
    description: "A/B tests, funnel analysis, and landing page experiments that turn visitors into customers.",
  },
  {
    icon: FileText,
    title: "Content Strategy",
    description: "SEO-driven content, LinkedIn growth, and founder-led storytelling that builds authority and drives organic traffic.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-4">
          Expertise
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12">
          What I Do
        </h2>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bento-card text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;