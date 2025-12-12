import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Send, Sparkles, Zap, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message sent! 🚀",
      description: "Thanks for reaching out! I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      {/* Background blobs */}
      <div className="blob w-72 h-72 bg-neon-pink/20 -bottom-20 -left-20" />
      <div className="blob w-64 h-64 bg-neon-cyan/20 -top-20 -right-20" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-neon-yellow" />
            <span className="text-sm uppercase tracking-widest text-muted-foreground">Get In Touch</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Let's <span className="gradient-text">build</span> something
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Got a growth challenge? Project idea? Or just want to connect? I'm all ears.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="gradient-border p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="What should I call you?"
                  required
                  className="bg-background/50 border-border focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="bg-background/50 border-border focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your growth challenge, project idea, or just say hi! 👋"
                  required
                  rows={5}
                  className="bg-background/50 border-border focus:border-primary resize-none"
                />
              </div>

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    Sending...
                    <Sparkles className="w-5 h-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Quick Links */}
            <div>
              <h3 className="font-display text-xl font-bold mb-4 text-foreground">
                Or reach out directly
              </h3>
              <div className="space-y-4">
                <a 
                  href="mailto:hello@navyachoudhari.com"
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-primary/10 border border-border hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Email me</div>
                    <div className="text-sm text-muted-foreground">hello@navyachoudhari.com</div>
                  </div>
                </a>

                <a 
                  href="https://www.linkedin.com/in/navyachoudhari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-primary/10 border border-border hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-full bg-neon-cyan/20 group-hover:bg-neon-cyan/30 transition-colors">
                    <Linkedin className="w-5 h-5 text-neon-cyan" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Connect on LinkedIn</div>
                    <div className="text-sm text-muted-foreground">@navyachoudhari</div>
                  </div>
                </a>

                <a 
                  href="https://x.com/nachoyaps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-primary/10 border border-border hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-full bg-foreground/20 group-hover:bg-foreground/30 transition-colors">
                    <Twitter className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Follow on X</div>
                    <div className="text-sm text-muted-foreground">@nachoyaps</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Fun CTA */}
            <div className="gradient-border p-6 text-center">
              <h4 className="font-display text-lg font-bold text-foreground mb-2">
                Let's make some noise
              </h4>
              <p className="text-sm text-muted-foreground">
                Whether it's a full-time role, freelance gig, or collaboration, I'm always down to connect.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
