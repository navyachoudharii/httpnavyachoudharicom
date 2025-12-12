import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="bento-card text-center py-16 md:py-20">
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Ready to embrace the <span className="gradient-text">chaos</span>?
          </h2>
          
          {/* Subtext */}
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Whether you need a full growth audit or just a fresh pair of eyes on your funnel.
          </p>

          {/* Email Button */}
          <Button size="lg" className="text-base px-8 py-6 font-semibold" asChild>
            <a href="mailto:hello@navyachoudhari.com">
              Shoot Me an Email
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;