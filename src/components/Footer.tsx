import { Mail, Linkedin, Twitter, ArrowRight } from "lucide-react";

const Footer = () => {
  // Tool stack icons as simple SVG/text representations
  const tools = [
    { name: "Google Analytics", icon: "📊" },
    { name: "HubSpot", icon: "🔶" },
    { name: "Figma", icon: "🎨" },
    { name: "Sheets", icon: "📈" },
    { name: "Python", icon: "🐍" },
  ];

  return (
    <footer id="contact" className="bg-footer text-footer-foreground py-20 px-6 md:px-12">
      {/* Main Content */}
      <div className="container-custom text-center">
        <h2 className="font-clash text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 tracking-tight">
          Ready to embrace the{" "}
          <span className="text-neon">chaos</span>?
        </h2>
        
        <p className="text-footer-foreground/70 text-lg mb-8 max-w-md mx-auto">
          Let's turn your messy data into clean revenue.
        </p>

        <a
          href="mailto:hello@navyachoudhari.com"
          className="group inline-flex items-center gap-3 bg-neon text-black text-base px-10 py-4 font-bold rounded-full mb-10 hover:bg-neon/90 hover:scale-105 transition-all shadow-[0_0_30px_hsl(120_100%_50%_/_0.4)]"
        >
          <Mail className="w-5 h-5" />
          SHOOT ME AN EMAIL
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-16">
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

        {/* Stack Bar */}
        <div className="border-t border-footer-foreground/20 pt-8 mb-8">
          <p className="text-xs font-mono text-footer-foreground/50 uppercase tracking-widest mb-4">
            Powered by Data
          </p>
          <div className="flex justify-center items-center gap-8 md:gap-12">
            {/* Google Analytics */}
            <div className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-footer-foreground/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.84 2.9982V20.9982C22.84 22.1028 21.9446 22.9982 20.84 22.9982H17.24C16.1354 22.9982 15.24 22.1028 15.24 20.9982V2.9982C15.24 1.89363 16.1354 0.998199 17.24 0.998199H20.84C21.9446 0.998199 22.84 1.89363 22.84 2.9982Z"/>
                <path d="M14.56 10.9982V20.9982C14.56 22.1028 13.6646 22.9982 12.56 22.9982H8.96C7.85543 22.9982 6.96 22.1028 6.96 20.9982V10.9982C6.96 9.89363 7.85543 8.9982 8.96 8.9982H12.56C13.6646 8.9982 14.56 9.89363 14.56 10.9982Z"/>
                <circle cx="4.4" cy="19.9982" r="3.4"/>
              </svg>
            </div>
            {/* HubSpot */}
            <div className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-footer-foreground/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.984v-.066A2.198 2.198 0 0017.233.836h-.066a2.198 2.198 0 00-2.198 2.198v.066c0 .907.55 1.684 1.336 2.018v2.818a5.584 5.584 0 00-2.786 1.218l-7.39-5.758a2.641 2.641 0 00.097-.683 2.628 2.628 0 10-2.628 2.628c.458 0 .886-.125 1.264-.333l7.261 5.66a5.6 5.6 0 00-.656 2.62c0 .932.229 1.81.633 2.584l-2.108 2.108a1.765 1.765 0 00-.524-.085 1.792 1.792 0 101.792 1.792c0-.178-.037-.345-.085-.508l2.108-2.108a5.6 5.6 0 103.885-9.575zm-.997 8.085a2.515 2.515 0 110-5.03 2.515 2.515 0 010 5.03z"/>
              </svg>
            </div>
            {/* Figma */}
            <div className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-footer-foreground/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.5 24c2.21 0 4-1.79 4-4v-4h-4c-2.21 0-4 1.79-4 4s1.79 4 4 4z"/>
                <path d="M4.5 12c0-2.21 1.79-4 4-4h4v8h-4c-2.21 0-4-1.79-4-4z"/>
                <path d="M4.5 4c0-2.21 1.79-4 4-4h4v8h-4c-2.21 0-4-1.79-4-4z"/>
                <path d="M12.5 0h4c2.21 0 4 1.79 4 4s-1.79 4-4 4h-4V0z"/>
                <circle cx="16.5" cy="12" r="4"/>
              </svg>
            </div>
            {/* Excel/Sheets */}
            <div className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-footer-foreground/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 12h2v5H7zm4-3h2v8h-2zm4-3h2v11h-2z"/>
              </svg>
            </div>
            {/* Python */}
            <div className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-footer-foreground/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.585 11.692h4.328s2.432.039 2.432-2.35V5.391S16.714 3 11.936 3C7.362 3 7.647 4.983 7.647 4.983l.006 2.055h4.363v.617H5.92s-2.927-.332-2.927 4.282 2.555 4.45 2.555 4.45h1.524v-2.141s-.083-2.554 2.513-2.554zm-.056-5.74a.784.784 0 110-1.57.784.784 0 110 1.57z"/>
                <path d="M18.452 7.532h-1.524v2.141s.083 2.554-2.513 2.554h-4.328s-2.432-.04-2.432 2.35v3.951s-.369 2.391 4.409 2.391c4.573 0 4.288-1.983 4.288-1.983l-.006-2.054h-4.363v-.617h6.097s2.927.332 2.927-4.282-2.555-4.451-2.555-4.451zm-4.116 10.579a.784.784 0 110 1.57.784.784 0 110-1.57z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6">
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
