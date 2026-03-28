import { Scissors } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogClose, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const Footer = () => {
  const [showScanResult, setShowScanResult] = useState(false);
  
  // Generate barcode bars
  const barcodeBars = Array.from({ length: 40 }, (_, i) => ({
    width: Math.random() > 0.5 ? 2 : 1,
    gap: Math.random() > 0.7 ? 3 : 1,
  }));

  return (
    <footer id="contact" className="bg-background graph-paper-bg pt-8 pb-12 px-4 sm:px-6 md:px-12">
      {/* Tear-off Separator */}
      <div className="relative mb-8 md:mb-10">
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
        <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-6 md:gap-8">
          
          {/* Left Column - Barcode & Copyright */}
          <div className="flex flex-col items-center md:items-start w-full md:w-auto">
            <button 
              onClick={() => setShowScanResult(true)}
              className="flex items-end h-16 gap-px mb-1 cursor-pointer hover:opacity-80 transition-opacity group"
              aria-label="Scan barcode"
            >
              {barcodeBars.map((bar, i) => (
                <div
                  key={i}
                  className="bg-foreground group-hover:bg-primary transition-colors"
                  style={{
                    width: `${bar.width}px`,
                    height: `${40 + Math.random() * 24}px`,
                    marginRight: `${bar.gap}px`,
                  }}
                />
              ))}
            </button>
            <span className="text-[10px] text-muted-foreground font-mono animate-pulse mb-2">
              tap to scan ↑
            </span>
            <p className="text-[10px] font-mono text-muted-foreground">
              © {new Date().getFullYear()} NAVYA [NACHO]
            </p>
          </div>

          {/* Center Column - Contact Data */}
          <div className="flex flex-col items-center text-center w-full md:flex-1">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2">
              Sent To:
            </span>
            <a
              href="mailto:navyachoudhari2@gmail.com"
              className="font-mono text-lg md:text-xl font-bold text-foreground hover:text-primary transition-colors"
            >
              navyachoudhari2@gmail.com
            </a>
            <div className="flex items-center justify-center gap-4 mt-4">
              <a
                href="https://www.linkedin.com/in/navyachoudhari"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://x.com/nachoyaps"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column - Stamp CTA */}
          <div className="flex items-center justify-center md:justify-end gap-3 w-full md:w-auto">
            {/* Arrow indicator */}
            <div className="flex items-center gap-1 animate-pulse">
              <span className="text-xs font-mono text-foreground font-bold hidden sm:block">click here</span>
              <svg 
                className="w-6 h-6 text-foreground" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <a
              href="mailto:navyachoudhari2@gmail.com"
              className="group relative animate-bounce"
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
                <div className="absolute inset-0 opacity-20 pointer-events-none"
                     style={{
                       backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                     }}
                />
                <span className="relative z-10">Hire Nacho</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>

      {/* Barcode Scan Result Modal */}
      <Dialog open={showScanResult} onOpenChange={setShowScanResult}>
        <DialogContent className="max-w-sm p-0 border-0 bg-transparent shadow-none">
          <VisuallyHidden>
            <DialogTitle>Scan Result</DialogTitle>
            <DialogDescription>Barcode scan result for Navya Choudhari</DialogDescription>
          </VisuallyHidden>
          <div className="bg-[#faf9f6] text-foreground font-mono shadow-2xl animate-receipt-print">
            {/* Header */}
            <div className="p-6 text-center border-b-2 border-dashed border-foreground/20">
              <p className="text-xs text-muted-foreground mb-2">
                ════════════════════════════════
              </p>
              <p className="text-xs text-primary font-bold animate-pulse">✓ SCAN SUCCESSFUL</p>
              <h3 className="text-xl font-bold tracking-wider mt-2">PRODUCT INFO</h3>
              <p className="text-xs text-muted-foreground mt-2">
                ════════════════════════════════
              </p>
            </div>

            {/* Product Details */}
            <div className="px-6 py-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">NAME:</span>
                <span className="font-bold">NAVYA CHOUDHARI</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">AKA:</span>
                <span className="font-bold text-primary">NACHO</span>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                --------------------------------
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">TYPE:</span>
                <span className="font-bold">GROWTH MARKETER</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">STATUS:</span>
                <span className="font-bold text-green-600">AVAILABLE</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">LOCATION:</span>
                <span className="font-bold">BANGALORE, IN</span>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                --------------------------------
              </p>
              <div className="flex justify-between items-start">
                <span className="text-xs text-muted-foreground">SKILLS:</span>
                <span className="font-bold text-right text-sm">
                  SEO / PAID ADS / CRO<br/>
                  ANALYTICS / A/B TESTING
                </span>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                --------------------------------
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">SUPERPOWER:</span>
                <span className="font-bold text-primary">CHAOS → REVENUE</span>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-dashed border-foreground/20">
              <div className="flex flex-col items-center gap-4">
                {/* Mini barcode */}
                <div className="flex gap-[1px] h-6">
                  {[...Array(30)].map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-foreground"
                      style={{ 
                        width: Math.random() > 0.5 ? '2px' : '1px',
                        opacity: Math.random() > 0.3 ? 1 : 0.5
                      }}
                    />
                  ))}
                </div>
                
                <p className="text-[10px] text-muted-foreground text-center">
                  THANK YOU FOR SCANNING!
                </p>
                
                <DialogClose asChild>
                  <button className="text-xs uppercase tracking-widest hover:text-primary transition-colors border border-dashed border-foreground/30 px-6 py-2 hover:border-primary">
                    ✂ CLOSE ✂
                  </button>
                </DialogClose>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </footer>
  );
};

export default Footer;
