import React from 'react';
import { motion } from 'motion/react';
import { Target, Film, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { fadeUp, staggerContainer } from '../lib/animations';

const SolutionSection = () => {
  const steps = [
    { icon: <Target size={24} />, title: "Hero Theme", num: "01", desc: "We define the monthly narrative." },
    { icon: <Film size={24} />, title: "Reels & Carousels", num: "02", desc: "High-retention feed content." },
    { icon: <MessageCircle size={24} />, title: "Stories", num: "03", desc: "Daily engagement & conversion." },
    { icon: <Sparkles size={24} />, title: "Result", num: "04", desc: "Compounding growth & revenue." },
  ];

  return (
    <section id="solution" className="py-24 md:py-32 px-6 bg-[#0c0d21]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="mb-20"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">THE SOLUTION</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">One Campaign. 30 Days. <br/>Zero Stress for You.</h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            We take the entire content burden off your shoulders. From the initial hook to the final post, we manage every single detail so you can focus on building your product.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.15)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0"
        >
          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative bg-gradient-to-br from-[#12133a] to-[#1a1b4a] rounded-2xl p-8 border border-white/5 group overflow-hidden"
            >
              <div className="absolute top-2 right-4 text-8xl font-black text-white/5 select-none">
                {step.num}
              </div>
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 relative z-10">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed relative z-10">{step.desc}</p>
              
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-20">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <ArrowRight className="text-indigo-500/30" size={24} />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;
