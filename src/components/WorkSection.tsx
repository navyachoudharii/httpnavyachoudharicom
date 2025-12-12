const receipts = [
  {
    item: "User Acquisition",
    price: "+150% Leads",
    description: "Scaled influencer partnerships and paid acquisition across US, UK & Canada.",
    link: null,
  },
  {
    item: "Organic SEO",
    price: "0 to 5k Traffic",
    description: "Built organic acquisition engine through content and programmatic SEO.",
    link: "https://useotter.app/app",
  },
  {
    item: "Funnel Fix",
    price: "2.5% Conversion Lift",
    description: "Redesigned onboarding flow and added email nurture loops.",
    link: null,
  },
];

const WorkSection = () => {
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
                <p className="font-mono font-bold text-lg mt-2">NACHO GROWTH CO.</p>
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
                <div className="flex flex-col items-center gap-2">
                  {/* Barcode visual */}
                  <div className="flex gap-[2px] h-8">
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
                  <button className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider">
                    [ VIEW CASE STUDY ]
                  </button>
                </div>
              </div>

              {/* Jagged edge at bottom */}
              <div className="receipt-tear" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
