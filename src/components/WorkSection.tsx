import { ExternalLink, TrendingUp, Users, Zap, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const WorkSection = () => {
  const projects = [
    {
      title: "Runable",
      role: "Influencer Marketing Lead",
      period: "Nov 2024 / Present",
      logo: "https://images.crunchbase.com/image/upload/c_pad,h_256,w_256,f_auto,q_auto:eco,dpr_1/zkdnqpsbxb9awz6h4yjz",
      color: "from-neon-pink to-neon-orange",
      highlights: [
        { metric: "50+", label: "Influencer partnerships in 20 days" },
        { metric: "$3", label: "CPM achieved (industry-beating)" },
        { metric: "3", label: "Markets: US, UK, Canada" },
      ],
      description: "Scaled influencer acquisition from 0 to 50+ deals in record time. Built streamlined workflows for outreach, vetting, and closing.",
    },
    {
      title: "Grapevine",
      role: "Growth Intern",
      period: "Apr / May 2024",
      logo: "https://media.licdn.com/dms/image/v2/C4D0BAQHxQjqL_kIE5A/company-logo_200_200/company-logo_200_200/0/1630544102220/thegrapevine_in_logo?e=2147483647&v=beta&t=5vVwmQXfJxrC4fknMYZv1lBP8QxXjB9IXCxNPKdC2Ls",
      color: "from-neon-purple to-neon-pink",
      highlights: [
        { metric: "22%", label: "Increase in user engagement" },
        { metric: "15%", label: "Rise in new user acquisition" },
        { metric: "8", label: "Weeks to impact" },
      ],
      description: "Executed growth strategy across digital channels. Conducted market research to drive data-driven initiatives.",
    },
    {
      title: "Otter",
      role: "Growth & Marketing",
      period: "Project",
      logo: "https://framerusercontent.com/images/9LvGxGhRPITJXHh25KAVqw3v8.png",
      color: "from-neon-cyan to-neon-green",
      link: "https://useotter.app/app",
      highlights: [
        { metric: "1.5K", label: "Organic users in month 1" },
        { metric: "Many", label: "Cold email templates built" },
        { metric: "100%", label: "Community-led growth" },
      ],
      description: "Drove organic acquisition through content and community strategies. Built high-converting cold email systems.",
    },
    {
      title: "Snacc",
      role: "LinkedIn Growth",
      period: "Project",
      logo: "https://media.licdn.com/dms/image/v2/D560BAQF56FNiVLzXzQ/company-logo_200_200/company-logo_200_200/0/1718094368026/eatsnacc_logo?e=2147483647&v=beta&t=V6CxZKQOUb24xFKYdK-QXPXB_aL5uUE9ybE5kNvIgYg",
      color: "from-neon-yellow to-neon-orange",
      link: "https://eatsnacc.com/",
      highlights: [
        { metric: "50→900", label: "Followers growth" },
        { metric: "18x", label: "Profile growth multiplier" },
        { metric: "Weekly", label: "Consistent posting cadence" },
      ],
      description: "Managed founder's LinkedIn presence from scratch. Built content themes and engagement strategies for CPG/startup audiences.",
    },
    {
      title: "faff",
      role: "Growth Intern",
      period: "Oct / Nov 2024",
      logo: "https://media.licdn.com/dms/image/v2/D4D0BAQFSxkPoxdU2fQ/company-logo_200_200/company-logo_200_200/0/1719388175505/faff_gift_logo?e=2147483647&v=beta&t=F3m4hqXqJj6sLFlG3Y9j4cJq-O9Z7CJ4tn40mbzWEJg",
      color: "from-neon-orange to-neon-yellow",
      highlights: [
        { metric: "NFC", label: "Personalized gifting cards" },
        { metric: "Cohort", label: "Segmentation framework" },
        { metric: "A/B", label: "Data-driven experiments" },
      ],
      description: "Developed viral referral concepts including personalized NFC gifting cards. Built user segmentation for incentive optimization.",
    },
  ];

  return (
    <section id="work" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-neon-green" />
            <span className="text-sm uppercase tracking-widest text-muted-foreground">Selected Work</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Experiments that <span className="gradient-text">shipped</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results. Real impact. Here's where my energy met strategic execution.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="gradient-border p-6 card-hover group relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <img 
                        src={project.logo} 
                        alt={`${project.title} logo`}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-primary font-medium">{project.role}</p>
                    <p className="text-sm text-muted-foreground">{project.period}</p>
                  </div>
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-muted hover:bg-primary/20 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-primary" />
                    </a>
                  )}
                </div>

                {/* Description */}
                <p className="text-foreground/80 mb-4 text-sm">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="text-center p-3 rounded-lg bg-muted/50">
                      <div className={`text-xl font-display font-bold bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                        {highlight.metric}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {highlight.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Want the full story behind these numbers? Let's talk.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
