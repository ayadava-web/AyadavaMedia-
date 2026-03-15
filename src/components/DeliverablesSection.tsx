import React from 'react';
import { motion } from 'motion/react';
import { Video, Layers, Image, Circle, FileText, Hash } from 'lucide-react';
import { fadeUp, staggerContainer } from '../lib/animations';

const DeliverablesSection = () => {
  const items = [
    { icon: <Video size={24} />, title: "3–5 Reel Scripts", desc: "Hook-first scripts written for Indian audience psychology" },
    { icon: <Layers size={24} />, title: "8–10 Carousels", desc: "Educational + relatable content that builds trust" },
    { icon: <Image size={24} />, title: "12–15 Static Posts", desc: "Quotes, tips, lifestyle imagery for variety" },
    { icon: <Circle size={24} />, title: "4–5 Story Sequences", desc: "Engagement-driving flows with polls and questions" },
    { icon: <FileText size={24} />, title: "Caption Copy", desc: "Full captions with Instagram SEO keywords" },
    { icon: <Hash size={24} />, title: "Hashtag Strategy", desc: "No generic hashtags—only targeted discovery" },
  ];

  return (
    <section id="deliverables" className="py-24 md:py-32 px-6 bg-[#0c0d21]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="text-center mb-20"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">DELIVERABLES</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What's Inside Each Campaign</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Everything you need to dominate Instagram for 30 days. No guesswork, just high-performance assets.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -2 }}
              className="bg-[#12133a]/50 backdrop-blur border border-white/5 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DeliverablesSection;
