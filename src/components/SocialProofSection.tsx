const SocialProofSection = () => {
  const messages = [
    {
      type: "slack",
      align: "left",
      text: "Navya, did you see the traffic spike?? 🚀",
      sender: "Marketing Lead",
    },
    {
      type: "imessage",
      align: "right",
      text: "You are a chaos wizard. Thanks for the fix.",
      sender: "Startup Founder",
    },
    {
      type: "slack",
      align: "left",
      text: "Please never leave us.",
      sender: "CEO",
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-3 font-mono">
            // Social Proof
          </p>
          <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl">
            WHAT THEY SAY IN THE DMs
          </h2>
        </div>

        {/* Chat Bubbles */}
        <div className="max-w-2xl mx-auto space-y-6">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.align === "right" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] ${
                  msg.type === "slack"
                    ? "slack-bubble"
                    : "imessage-bubble"
                }`}
              >
                {msg.type === "slack" && (
                  <p className="text-xs font-bold text-foreground/70 mb-1 font-mono">
                    #{msg.sender.toLowerCase().replace(" ", "-")}
                  </p>
                )}
                <p className={`text-base ${msg.type === "imessage" ? "text-white" : "text-foreground"}`}>
                  {msg.text}
                </p>
                {msg.type === "imessage" && (
                  <p className="text-xs text-white/70 mt-1 text-right">
                    — {msg.sender}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
