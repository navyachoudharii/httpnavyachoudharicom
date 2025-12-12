import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin, Twitter, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="visual-card p-10 md:p-16 text-center">
          {/* Headline */}
          <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl mb-4">
            Ready to embrace the{" "}
            <span className="gradient-text">chaos</span>?
          </h2>
          
          {/* Subtext */}
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Whether you need a full growth audit or just a fresh pair of eyes on your funnel.
          </p>

          {/* Email Button */}
          <Button size="lg" className="text-base px-10 py-6 font-semibold mb-10" asChild>
            <a href="mailto:hello@navyachoudhari.com">
              Shoot Me an Email
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>

          {/* Social Links */}
          <div className="flex justify-center gap-3">
            <a
              href="mailto:hello@navyachoudhari.com"
              className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/navyachoudhari"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/nachoyaps"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground"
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