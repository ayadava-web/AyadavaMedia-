import React from 'react';
import { motion } from 'motion/react';
import { Flag, Clapperboard, Search, PlayCircle, Truck, Handshake } from 'lucide-react';
import { fadeUp, staggerContainer } from '../lib/animations';

const WhyUsSection = () => {
  const reasons = [
    { icon: <Flag size={32} />, title: "Built for Indian D2C", desc: "We understand the nuances of the Indian consumer. Our hooks and scripts are tailored for local psychology." },
    { icon: <Clapperboard size={32} />, title: "Campaign-First Thinking", desc: "We don't just post random reels. Every piece of content is part of a larger, unified monthly narrative." },
    { icon: <Search size={32} />, title: "Instagram SEO Built-In", desc: "We optimize every caption and hashtag to ensure your brand shows up in search results, not just the feed." },
    { icon: <PlayCircle size={32} />, title: "Reels Hooks for India", desc: "The first 3 seconds are everything. We've mastered the art of the 'Indian Scroll Stop'." },
    { icon: <Truck size={32} />, title: "Delivered in 7 Days", desc: "No endless waiting. From strategy call to first deliverable in just one week." },
    { icon: <Handshake size={32} />, title: "Founder-Friendly", desc: "No agency bloat. Direct communication with founder Ayush Rajput for every major decision." },
  ];

  return (
    <section id="why-us" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="text-center mb-20"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">WHY AYADAVAMEDIA</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Only Us</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We aren't a generalist agency. We are a distribution powerhouse built specifically for the next generation of Indian brands.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="breathing-border bg-transparent rounded-2xl p-8 border border-white/5 hover:bg-white/5 transition-all group"
            >
              <div className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-500">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{reason.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
