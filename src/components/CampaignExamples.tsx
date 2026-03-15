import React from 'react';
import { motion } from 'motion/react';
import { fadeUp, staggerContainer } from '../lib/animations';

const CampaignExamples = () => {
  const examples = [
    {
      title: "The 'Founder Story' Campaign",
      type: "D2C Personal Branding",
      image: "https://picsum.photos/seed/founder/800/600",
      stats: "1.2M Reach • 14k New Followers"
    },
    {
      title: "The 'Problem-Solution' UGC",
      type: "Skincare / Wellness",
      image: "https://picsum.photos/seed/skincare/800/600",
      stats: "800k Views • 4.2x ROAS"
    },
    {
      title: "The 'Educational' Carousel",
      type: "Fintech / Edtech",
      image: "https://picsum.photos/seed/fintech/800/600",
      stats: "45k Saves • 12k Shares"
    }
  ];

  return (
    <section id="campaigns" className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">PORTFOLIO</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Campaigns That Moved The Needle</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.15)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-8"
        >
          {examples.map((ex, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="flex-1 group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={ex.image} 
                  alt={ex.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080918] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 bg-indigo-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">
                    {ex.type}
                  </span>
                  <p className="text-white font-bold text-lg">{ex.stats}</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold group-hover:text-indigo-400 transition-colors">{ex.title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CampaignExamples;
