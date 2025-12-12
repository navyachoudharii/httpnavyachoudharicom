const ChaosMarquee = () => {
  const text = "GROWTH IS NOT MAGIC, IT IS MATH • STOP GUESSING, START TESTING • DATA OVER EGO • ";
  
  return (
    <div className="relative -rotate-2 bg-marquee text-marquee-foreground py-4 overflow-hidden z-20 -my-4 shadow-lg">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="font-mono font-bold text-lg md:text-xl tracking-wide mx-4">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ChaosMarquee;
