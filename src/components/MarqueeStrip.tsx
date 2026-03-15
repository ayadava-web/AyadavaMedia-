import React from 'react';

const MarqueeStrip = () => {
  const phrases = [
    "SCROLL-STOPPING CONTENT",
    "INDIA'S TOP CREATORS",
    "REVENUE-DRIVEN STRATEGY",
    "UGC AT SCALE",
    "NO AGENCY BLOAT",
    "DIRECT FOUNDER ACCESS",
  ];

  return (
    <div className="bg-primary py-4 overflow-hidden -rotate-1 relative z-20 shadow-2xl">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {phrases.map((phrase, j) => (
              <React.Fragment key={j}>
                <span className="text-white font-black text-xl md:text-2xl tracking-tighter mx-8">
                  {phrase}
                </span>
                <span className="w-2 h-2 bg-white rounded-full" />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;
