import React from 'react';
import { motion } from 'motion/react';
import { Shuffle, TrendingDown, Clock, Target } from 'lucide-react';
import { fadeUp, staggerContainer } from '../lib/animations';

const ProblemSection = () => {
  const problems = [
    {
      icon: <Shuffle size={24} />,
      title: "Inconsistent Posting",
      desc: "You post when you have time, but the algorithm rewards consistency. We fix your schedule."
    },
    {
      icon: <TrendingDown size={24} />,
      title: "Low Engagement",
      desc: "Your content isn't hitting the right hooks. We use data-backed psychology to stop the scroll."
    },
    {
      icon: <Clock size={24} />,
      title: "No Time to Create",
      desc: "You're a founder, not a full-time creator. We handle everything from scripting to posting."
    },
    {
      icon: <Target size={24} />,
      title: "Invisible to Audience",
      desc: "Great product, zero distribution. We put you in front of millions through our creator network."
    }
  ];

  return (
    <section id="problem" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm uppercase tracking-widest text-red-400 font-semibold">THE PROBLEM</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Most Brands are Invisible.</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            You're building an incredible product, but the attention is going to competitors who simply post more. It's not about being better anymore—it's about being everywhere.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {problems.map((p, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-[#12133a] border-l-4 border-red-500/50 p-8 rounded-2xl border border-white/5 hover:bg-[#1a1b4a] transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{p.title}</h3>
              <p className="text-slate-400 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
