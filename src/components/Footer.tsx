import { Mail, Linkedin, Twitter, ArrowRight } from "lucide-react";

const Footer = () => {
  const stickers = [
    { label: "📊", rotate: -12, top: "10%", left: "5%" },
    { label: "GA4", rotate: 8, top: "20%", right: "10%" },
    { label: "🍕", rotate: -5, bottom: "30%", left: "8%" },
    { label: "HubSpot", rotate: 15, top: "15%", left: "25%" },
    { label: "⚠️ FRAGILE", rotate: -8, bottom: "20%", right: "15%" },
    { label: "Figma", rotate: 10, bottom: "40%", right: "5%" },
    { label: "📈", rotate: -15, top: "40%", left: "3%" },
    { label: "🔥", rotate: 5, top: "50%", right: "8%" },
  ];

  return (
    <footer id="contact" className="relative bg-footer text-footer-foreground py-20 px-6 md:px-12 overflow-hidden">
      {/* Sticker Bomb Background */}
      <div className="absolute inset-0 pointer-events-none">
        {stickers.map((sticker, index) => (
          <div
            key={index}
            className="absolute sticker-badge"
            style={{
              transform: `rotate(${sticker.rotate}deg)`,
              top: sticker.top,
              bottom: sticker.bottom,
              left: sticker.left,
              right: sticker.right,
            }}
          >
            {sticker.label}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="container-custom relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
          Ready to embrace the{" "}
          <span className="text-neon">chaos</span>?
        </h2>
        
        <p className="text-footer-foreground/70 text-lg mb-8 max-w-md mx-auto">
          Let's turn your messy data into clean revenue.
        </p>

        <a
          href="mailto:hello@navyachoudhari.com"
          className="group inline-flex items-center gap-3 bg-neon text-black text-base px-10 py-4 font-bold rounded-full mb-10 hover:bg-neon/90 hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,255,136,0.4)]"
        >
          <Mail className="w-5 h-5" />
          SHOOT ME AN EMAIL
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-10">
          <a
            href="mailto:hello@navyachoudhari.com"
            className="p-3 rounded-full bg-footer-foreground/10 hover:bg-neon hover:text-black transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/navyachoudhari"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-footer-foreground/10 hover:bg-neon hover:text-black transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://x.com/nachoyaps"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-footer-foreground/10 hover:bg-neon hover:text-black transition-colors"
            aria-label="Twitter/X"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="border-t border-footer-foreground/20 pt-8">
          <p className="text-sm font-bold">
            <span className="text-footer-foreground">NAVYA</span>
            <span className="text-footer-foreground/50 ml-1">[NACHO]</span>
          </p>
          <p className="text-xs text-footer-foreground/50 mt-2">
            © {new Date().getFullYear()} Navya Choudhari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
