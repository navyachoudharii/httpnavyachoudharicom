import { Sparkles } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Growth Marketing",
      emoji: "🚀",
      color: "neon-pink",
      skills: [
        "Influencer Marketing",
        "Brand Partnerships",
        "Referral Programs",
        "Viral Loops",
        "Community Growth",
        "Cold Outreach",
      ],
    },
    {
      title: "Content & Social",
      emoji: "📱",
      color: "neon-cyan",
      skills: [
        "LinkedIn Growth",
        "Content Strategy",
        "Copywriting",
        "Twitter/X Growth",
        "Personal Branding",
        "Engagement Tactics",
      ],
    },
    {
      title: "Product & Strategy",
      emoji: "🎯",
      color: "neon-yellow",
      skills: [
        "User Research",
        "A/B Testing",
        "Cohort Analysis",
        "Market Research",
        "Competitor Analysis",
        "Data-Driven Decisions",
      ],
    },
    {
      title: "Tools & Analytics",
      emoji: "🛠️",
      color: "neon-orange",
      skills: [
        "Analytics Platforms",
        "CRM Tools",
        "Email Marketing",
        "Notion/Docs",
        "Spreadsheets",
        "Automation Tools",
      ],
    },
  ];

  const softSkills = [
    { name: "Speed Execution", emoji: "⚡" },
    { name: "Creative Thinking", emoji: "🧠" },
    { name: "Empathy", emoji: "💜" },
    { name: "Resilience", emoji: "🔥" },
    { name: "Adaptability", emoji: "🌊" },
    { name: "Communication", emoji: "🎤" },
  ];

  return (
    <section id="skills" className="relative py-24 px-4 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-primary/10 to-transparent rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-neon-yellow animate-pulse" />
            <span className="text-sm uppercase tracking-widest text-muted-foreground">Skills & Tools</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">toolkit</span> for chaos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything I use to turn wild ideas into shipped experiments 🧪
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="gradient-border p-6 card-hover"
            >
              <div className="text-4xl mb-3">{category.emoji}</div>
              <h3 className={`font-display text-xl font-bold mb-4 text-${category.color}`}>
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li 
                    key={i}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full bg-${category.color}`} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="text-center">
          <h3 className="font-display text-2xl font-bold mb-6 text-foreground">
            The <span className="text-primary">human</span> side ✨
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {softSkills.map((skill, index) => (
              <div 
                key={index}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-muted/50 border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-default"
              >
                <span className="text-lg">{skill.emoji}</span>
                <span className="font-medium text-foreground">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 text-center">
          <div className="inline-block gradient-border p-6">
            <div className="text-2xl mb-2">🎓</div>
            <h4 className="font-display text-lg font-bold text-foreground mb-1">
              CHRIST University, Bangalore
            </h4>
            <p className="text-muted-foreground text-sm">
              B.A Economics & Psychology • 2023 - Present
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Microeconomics • Macroeconomics • Econometrics • Statistics • Psychology
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
