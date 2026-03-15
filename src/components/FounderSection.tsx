import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { slideFromLeft, slideFromRight, buttonHover } from '../lib/animations';

const FounderSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-[#0c0d21] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          {...slideFromLeft}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden border-2 border-white/5 relative z-10">
            <img 
              src="https://picsum.photos/seed/founder-ayush/800/800" 
              alt="Ayush Singh Rajput" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border-white/10 z-20 hidden md:block"
          >
            <p className="text-sm font-bold text-indigo-400 mb-1">AYUSH SINGH RAJPUT</p>
            <p className="text-xs text-slate-400">Founder & Growth Strategist</p>
          </motion.div>
        </motion.div>

        <motion.div
          {...slideFromRight}
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">THE FOUNDER</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Obsessed with Distribution.</h2>
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
            <p>
              I started AyadavaMedia because I saw too many incredible Indian D2C brands dying in obscurity. They had the product, but they didn't have the "Everywhere" factor.
            </p>
            <p>
              My philosophy is simple: <span className="text-white font-semibold">Attention is the new currency.</span> If you aren't stopping the scroll, you aren't making the sale. We don't just create content; we engineer attention.
            </p>
            <p>
              When you work with us, you work with me. No account managers, no agency bloat. Just direct, high-impact growth strategy.
            </p>
          </div>

          <div className="mt-10 flex items-center space-x-6">
            <motion.a {...buttonHover} href="https://www.instagram.com/ayadavamedia" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-indigo-600 transition-all">
              <Instagram size={20} />
            </motion.a>
            <motion.a {...buttonHover} href="https://www.linkedin.com/in/ayadavamedia" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-indigo-600 transition-all">
              <Linkedin size={20} />
            </motion.a>
            <motion.a {...buttonHover} href="mailto:ayadavamedia@gmail.com" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-indigo-600 transition-all">
              <Mail size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FounderSection;
