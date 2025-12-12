import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Twitter, ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="bento-card text-center py-16 md:py-20">
          {/* CTA Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Ready to <span className="gradient-text">grow</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Whether it's a full-time role, freelance project, or just a chat about growth—I'm always open to connect.
          </p>

          {/* Email Button */}
          <Button size="lg" className="text-base px-8 py-6 font-semibold mb-10" asChild>
            <a href="mailto:hello@navyachoudhari.com">
              Get In Touch
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <a
              href="mailto:hello@navyachoudhari.com"
              className="p-3 rounded-full bg-muted hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/navyachoudhari"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/nachoyaps"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary"
              aria-label="Twitter/X"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;