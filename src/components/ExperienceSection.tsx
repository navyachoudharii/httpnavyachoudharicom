const ExperienceSection = () => {
  const companies = [
    { name: "Company 1" },
    { name: "Company 2" },
    { name: "Company 3" },
    { name: "Company 4" },
    { name: "Company 5" },
  ];

  return (
    <section className="py-12 md:py-16 px-6 md:px-12 bg-background">
      <div className="container-custom">
        {/* Title */}
        <p className="text-center text-sm text-muted-foreground uppercase tracking-widest font-mono mb-8">
          Previously taming chaos at:
        </p>

        {/* Logo Row */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {companies.map((company, index) => (
            <div
              key={index}
              className="grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            >
              {/* Logo Placeholder */}
              <div className="w-24 h-10 md:w-32 md:h-12 bg-muted rounded-lg flex items-center justify-center">
                <span className="text-xs md:text-sm font-semibold text-muted-foreground">
                  LOGO
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
