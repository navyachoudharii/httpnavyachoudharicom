import { Users, TrendingUp, FileText } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "User Acquisition",
    description: "Paid Social, SEM, and creative strategy. I find your customers where they hang out.",
  },
  {
    icon: TrendingUp,
    title: "CRO & Analytics",
    description: "If you can't measure it, you can't improve it. I set up the tracking infrastructure (GA4, GTM) to make data actionable.",
  },
  {
    icon: FileText,
    title: "Content Strategy",
    description: "Building brand authority that compounds over time, not just quick hits.",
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

        {/* Services Grid - Bento Style */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bento-card">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-5">
                <service.icon className="w-6 h-6" />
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