import { Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="font-display text-lg font-bold gradient-text">navya choudhari</span>
          <Sparkles className="w-4 h-4 text-neon-cyan animate-pulse" style={{ animationDelay: "0.5s" }} />
        </div>
        
        <p className="text-muted-foreground text-sm mb-4">
          Growth person. Chaos enthusiast. Crown wearer. 👑
        </p>

        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
          <span>and a lot of hyperfocus</span>
        </div>

        <div className="mt-6 text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Navya Choudhari. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
