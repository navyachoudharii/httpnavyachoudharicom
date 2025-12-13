import { Linkedin } from "lucide-react";
import navyaPhoto from "@/assets/navya-photo.png";

const Footer = () => {
  return (
    <footer id="contact" className="bg-footer py-24 px-6 md:px-12">
      <div className="container-custom flex flex-col items-center">
        {/* Business Card */}
        <a
          href="mailto:hello@navyachoudhari.com"
          className="group bg-white rounded-xl p-6 md:p-8 w-full max-w-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          {/* Card Content */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Left Side - Photo + Name */}
            <div className="flex items-center gap-4">
              <img
                src={navyaPhoto}
                alt="Navya Choudhari"
                className="w-14 h-14 rounded-full object-cover border-2 border-border"
              />
              <div>
                <p className="text-foreground font-bold text-lg">NAVYA</p>
                <p className="text-muted-foreground text-sm">[NACHO]</p>
              </div>
            </div>

            {/* Right Side - CTA */}
            <p className="font-clash text-foreground text-xl md:text-2xl font-semibold tracking-tight group-hover:text-primary transition-colors">
              STEAL MY STRATEGY →
            </p>
          </div>

          {/* Bottom - Contact Info */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <span className="text-muted-foreground text-sm">
              hello@navyachoudhari.com
            </span>
            <a
              href="https://www.linkedin.com/in/navyachoudhari"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </a>

        {/* Copyright */}
        <p className="text-xs text-footer-foreground/50 mt-10">
          © {new Date().getFullYear()} Navya Choudhari. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
