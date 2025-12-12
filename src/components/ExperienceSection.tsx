import logoGrapevine from "@/assets/logo-grapevine.png";
import logoFaff from "@/assets/logo-faff.png";
import logoSnacc from "@/assets/logo-snacc.png";
import logoArmoriq from "@/assets/logo-armoriq.png";
import logoRunable from "@/assets/logo-runable.png";
import logoOtter from "@/assets/logo-otter.png";

const ExperienceSection = () => {
  const companies = [
    { name: "Grapevine", logo: logoGrapevine },
    { name: "Faff", logo: logoFaff },
    { name: "Snacc", logo: logoSnacc },
    { name: "Armoriq", logo: logoArmoriq },
    { name: "Runable", logo: logoRunable },
    { name: "Otter", logo: logoOtter },
  ];

  return (
    <section className="py-12 md:py-16 bg-background overflow-hidden">
      {/* Title */}
      <p className="text-center text-sm text-muted-foreground uppercase tracking-widest font-mono mb-8 px-6">
        Previously taming chaos at:
      </p>

      {/* Scrolling Logo Marquee */}
      <div className="relative">
        <div className="flex animate-logo-scroll">
          {/* First set of logos */}
          {companies.map((company, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 mx-8 md:mx-12"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-12 w-32 object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {companies.map((company, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 mx-8 md:mx-12"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-12 w-32 object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
