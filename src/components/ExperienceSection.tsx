import logoGrapevine from "@/assets/logo-grapevine.png";
import logoFaff from "@/assets/logo-faff.png";
import logoSnacc from "@/assets/logo-snacc.png";
import logoArmoriq from "@/assets/logo-armoriq.png";
import logoRunable from "@/assets/logo-runable.png";

const ExperienceSection = () => {
  const companies = [
    { name: "Grapevine", logo: logoGrapevine },
    { name: "Faff", logo: logoFaff },
    { name: "Snacc", logo: logoSnacc },
    { name: "Armoriq", logo: logoArmoriq },
    { name: "Runable", logo: logoRunable },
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
              <img
                src={company.logo}
                alt={company.name}
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
