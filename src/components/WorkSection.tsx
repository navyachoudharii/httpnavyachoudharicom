import { useState } from "react";
import { Dialog, DialogContent, DialogClose, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ArrowRight } from "lucide-react";

const receipts = [
  {
    item: "User Acquisition",
    price: "+150% Leads",
    description: "Scaled influencer partnerships and paid acquisition across US, UK & Canada.",
    challenge: "The brand was burning cash on paid ads with a sky-high CAC. Influencer partnerships were scattered and untracked. No clear attribution model existed.",
    strategy: "Built a tiered influencer program with performance-based payouts. Implemented UTM tracking across all touchpoints. A/B tested 47 creative variations across Meta & TikTok.",
    result: "150% increase in qualified leads within 3 months. CAC dropped by 30%. Built a repeatable playbook now used across all new markets.",
  },
  {
    item: "Organic SEO",
    price: "0 to 5k Traffic",
    description: "Built organic acquisition engine through content and programmatic SEO.",
    challenge: "Zero organic traffic. The site was invisible to Google. No content strategy existed. Competitors owned all high-intent keywords.",
    strategy: "Deployed programmatic SEO targeting 500+ long-tail keywords. Created a content cluster strategy around core product benefits. Fixed technical SEO issues killing crawlability.",
    result: "5,000+ monthly organic visitors in 4 months. Ranked #1 for 23 target keywords. Reduced dependency on paid acquisition by 40%.",
  },
  {
    item: "Funnel Fix",
    price: "2.5% Conversion Lift",
    description: "Redesigned onboarding flow and added email nurture loops.",
    challenge: "Onboarding drop-off was brutal. Users signed up but never activated. Email sequences were generic and ignored. Conversion rate stuck at 2%.",
    strategy: "Mapped the entire user journey and identified 3 critical friction points. Redesigned onboarding with progressive disclosure. Built behavior-triggered email sequences.",
    result: "Conversion rate jumped from 2% to 4.5%. Time-to-activation reduced by 60%. Email open rates increased to 45%.",
  },
];

const WorkSection = () => {
  const [selectedReceipt, setSelectedReceipt] = useState<typeof receipts[0] | null>(null);
  const [scannedReceipt, setScannedReceipt] = useState<typeof receipts[0] | null>(null);

  return (
    <section id="work" className="section-padding bg-receipts-bg">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-3 font-mono">
              // Selected Work
            </p>
            <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl">
              THE RECEIPTS
            </h2>
            <p className="text-muted-foreground font-mono text-sm mt-2">
              (My Proof of Work)
            </p>
          </div>
          <p className="text-muted-foreground max-w-md font-mono text-sm">
            Real experiments. Real results. Here's the paper trail.
          </p>
        </div>

        {/* Receipt Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {receipts.map((receipt, index) => (
            <div
              key={index}
              className="receipt-card group"
            >
              {/* Receipt Header */}
              <div className="text-center border-b border-dashed border-foreground/20 pb-4 mb-4">
                <p className="font-mono text-xs text-muted-foreground">
                  --------------------------------
                </p>
                <p className="font-mono font-bold text-lg mt-2">NACHO</p>
                <p className="font-mono text-xs text-muted-foreground mt-1">
                  Transaction #{String(index + 1).padStart(3, '0')}
                </p>
              </div>

              {/* Receipt Content */}
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between items-start gap-4">
                  <span className="text-muted-foreground">ITEM:</span>
                  <span className="font-bold text-right">{receipt.item}</span>
                </div>
                
                <p className="font-mono text-xs text-muted-foreground">
                  --------------------------------
                </p>
                
                <div className="flex justify-between items-start gap-4">
                  <span className="text-muted-foreground">RESULT:</span>
                  <span className="font-bold text-primary text-right text-lg">{receipt.price}</span>
                </div>
                
                <p className="font-mono text-xs text-muted-foreground">
                  --------------------------------
                </p>
                
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {receipt.description}
                </p>
              </div>

              {/* Receipt Footer / Barcode */}
              <div className="mt-6 pt-4 border-t border-dashed border-foreground/20">
                <div className="flex flex-col items-center gap-1">
                  {/* Clickable Barcode - Quick Scan */}
                  <button 
                    onClick={() => setScannedReceipt(receipt)}
                    className="flex gap-[2px] h-8 cursor-pointer hover:opacity-80 transition-opacity group/barcode"
                    aria-label={`Quick scan ${receipt.item}`}
                  >
                    {[...Array(30)].map((_, i) => (
                      <div 
                        key={i} 
                        className="bg-foreground group-hover/barcode:bg-primary transition-colors"
                        style={{ 
                          width: Math.random() > 0.5 ? '2px' : '1px',
                          opacity: Math.random() > 0.3 ? 1 : 0.5
                        }}
                      />
                    ))}
                  </button>
                  <span className="text-[10px] text-muted-foreground font-mono animate-pulse">
                    tap to scan ↑
                  </span>
                  <button 
                    onClick={() => setSelectedReceipt(receipt)}
                    className="group/btn font-mono text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-all uppercase tracking-wider px-4 py-2 mt-2 flex items-center gap-2"
                  >
                    VIEW CASE STUDY
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Jagged edge at bottom */}
              <div className="receipt-tear" />
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <Dialog open={!!selectedReceipt} onOpenChange={() => setSelectedReceipt(null)}>
        <DialogContent className="receipt-modal max-w-lg max-h-[85vh] overflow-y-auto p-0 border-0 bg-transparent shadow-none">
          <VisuallyHidden>
            <DialogTitle>Case Study Details</DialogTitle>
            <DialogDescription>Detailed breakdown of the project</DialogDescription>
          </VisuallyHidden>
          {selectedReceipt && (
            <div className="bg-[#faf9f6] text-foreground font-mono shadow-2xl animate-receipt-print">
              {/* Modal Header */}
              <div className="p-6 text-center border-b-2 border-dashed border-foreground/20">
                <p className="text-xs text-muted-foreground mb-2">
                  ════════════════════════════════
                </p>
                <h3 className="text-xl font-bold tracking-wider">TRANSACTION DETAILS</h3>
                <p className="text-xs text-muted-foreground mt-2">
                  ════════════════════════════════
                </p>
              </div>

              {/* Item & Result */}
              <div className="px-6 py-4 border-b border-dashed border-foreground/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted-foreground">ITEM:</span>
                  <span className="font-bold">{selectedReceipt.item}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">RESULT:</span>
                  <span className="font-bold text-primary text-lg">{selectedReceipt.price}</span>
                </div>
              </div>

              {/* The Challenge */}
              <div className="px-6 py-4 border-b border-dashed border-foreground/20">
                <p className="text-xs text-muted-foreground mb-2">THE CHALLENGE:</p>
                <p className="text-sm leading-relaxed">{selectedReceipt.challenge}</p>
              </div>

              {/* The Strategy */}
              <div className="px-6 py-4 border-b border-dashed border-foreground/20">
                <p className="text-xs text-muted-foreground mb-2">THE STRATEGY:</p>
                <p className="text-sm leading-relaxed">{selectedReceipt.strategy}</p>
              </div>

              {/* The Result */}
              <div className="px-6 py-4 border-b border-dashed border-foreground/20">
                <p className="text-xs text-muted-foreground mb-2">THE RESULT:</p>
                <p className="text-sm leading-relaxed">{selectedReceipt.result}</p>
              </div>

              {/* Footer with barcode and close button */}
              <div className="p-6">
                <div className="flex flex-col items-center gap-4">
                  {/* Barcode */}
                  <div className="flex gap-[2px] h-10">
                    {[...Array(40)].map((_, i) => (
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
                  
                  <p className="text-xs text-muted-foreground">
                    --------------------------------
                  </p>
                  
                  <DialogClose asChild>
                    <button className="text-xs uppercase tracking-widest hover:text-primary transition-colors border border-dashed border-foreground/30 px-6 py-2 hover:border-primary">
                      ✂ TEAR RECEIPT ✂
                    </button>
                  </DialogClose>
                </div>
              </div>

              {/* Jagged edge */}
              <div className="receipt-tear" />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quick Scan Modal */}
      <Dialog open={!!scannedReceipt} onOpenChange={() => setScannedReceipt(null)}>
        <DialogContent className="max-w-xs p-0 border-0 bg-transparent shadow-none">
          <VisuallyHidden>
            <DialogTitle>Quick Scan Result</DialogTitle>
            <DialogDescription>Quick scan summary of the project</DialogDescription>
          </VisuallyHidden>
          {scannedReceipt && (
            <div className="bg-[#faf9f6] text-foreground font-mono shadow-2xl animate-receipt-print">
              {/* Header */}
              <div className="p-4 text-center border-b-2 border-dashed border-foreground/20">
                <p className="text-xs text-primary font-bold animate-pulse">✓ SCAN SUCCESSFUL</p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  ════════════════════
                </p>
              </div>

              {/* Quick Stats */}
              <div className="px-4 py-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground">PROJECT:</span>
                  <span className="font-bold text-sm">{scannedReceipt.item}</span>
                </div>
                <p className="text-[10px] text-muted-foreground text-center">
                  ----------------
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground">IMPACT:</span>
                  <span className="font-bold text-primary text-lg">{scannedReceipt.price}</span>
                </div>
                <p className="text-[10px] text-muted-foreground text-center">
                  ----------------
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground">STATUS:</span>
                  <span className="font-bold text-green-600 text-sm">DELIVERED ✓</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-muted-foreground">VIBES:</span>
                  <span className="font-bold text-sm">IMMACULATE</span>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-dashed border-foreground/20">
                <div className="flex flex-col items-center gap-3">
                  <p className="text-[10px] text-muted-foreground text-center">
                    Want the full story?
                  </p>
                  <div className="flex gap-2">
                    <DialogClose asChild>
                      <button 
                        onClick={() => {
                          setScannedReceipt(null);
                          setSelectedReceipt(scannedReceipt);
                        }}
                        className="text-[10px] uppercase tracking-widest bg-primary text-primary-foreground px-3 py-1.5 hover:bg-primary/90 transition-colors"
                      >
                        FULL RECEIPT →
                      </button>
                    </DialogClose>
                    <DialogClose asChild>
                      <button className="text-[10px] uppercase tracking-widest border border-dashed border-foreground/30 px-3 py-1.5 hover:border-primary transition-colors">
                        CLOSE
                      </button>
                    </DialogClose>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WorkSection;
