import { Scissors } from "lucide-react";

const Footer = () => {
  // Generate barcode bars
  const barcodeBars = Array.from({ length: 40 }, (_, i) => ({
    width: Math.random() > 0.5 ? 2 : 1,
    gap: Math.random() > 0.7 ? 3 : 1,
  }));

  return (
    <footer id="contact" className="bg-background graph-paper-bg pt-8 pb-12 px-6 md:px-12">
      {/* Tear-off Separator */}
      <div className="relative mb-10">
        {/* Scissors and text */}
        <div className="flex items-center gap-2 mb-1">
          <Scissors className="w-4 h-4 text-muted-foreground rotate-0" />
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            Detach and return to sender
          </span>
        </div>
        
        {/* Dashed line */}
        <div className="w-full border-t-2 border-dashed border-foreground/30" />
      </div>

      {/* Main Content */}
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          
          {/* Left Side - Barcode */}
          <div className="flex flex-col items-start">
            {/* Barcode graphic */}
            <div className="flex items-end h-16 gap-px mb-3">
              {barcodeBars.map((bar, i) => (
                <div
                  key={i}
                  className="bg-foreground"
                  style={{
                    width: `${bar.width}px`,
                    height: `${40 + Math.random() * 24}px`,
                    marginRight: `${bar.gap}px`,
                  }}
                />
              ))}
            </div>
            <p className="text-[10px] font-mono text-muted-foreground">
              © {new Date().getFullYear()} NAVYA CHOUDHARI
            </p>
            <p className="text-[10px] font-mono text-muted-foreground">
              ALL RIGHTS RESERVED
            </p>
          </div>

          {/* Center - Signature */}
          <div className="flex flex-col items-center">
            <span className="text-sm text-muted-foreground mb-1">Signature:</span>
            <a
              href="https://www.linkedin.com/in/navyachoudhari"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center"
            >
              <span className="font-handwritten text-3xl text-foreground group-hover:text-primary transition-colors">
                Navya Choudhari
              </span>
              <div className="w-48 h-px bg-foreground/50 mt-1" />
            </a>
          </div>

          {/* Right Side - Stamp CTA */}
          <a
            href="mailto:hello@navyachoudhari.com"
            className="group relative"
          >
            <div 
              className="bg-primary text-primary-foreground px-8 py-4 font-black text-xl uppercase tracking-wide
                         transform rotate-[-4deg] hover:rotate-[-2deg] hover:scale-105 transition-all duration-200
                         shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]
                         hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.25)]
                         border-2 border-primary/80
                         relative overflow-hidden"
              style={{
                clipPath: "polygon(2% 0%, 100% 3%, 98% 100%, 0% 97%)",
              }}
            >
              {/* Stamp texture overlay */}
              <div className="absolute inset-0 opacity-20 pointer-events-none"
                   style={{
                     backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                   }}
              />
              <span className="relative z-10">Hire Nacho</span>
            </div>
            
            {/* Ink splatter effect */}
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
