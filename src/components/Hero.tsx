import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, CalendarX, Play } from 'lucide-react';
import { floating, buttonHover } from '../lib/animations';

const Hero = () => {
  const words = "Your Brand. Everywhere. Always.".split(" ");

  return (
    <section id="hero" className="min-h-screen flex items-center px-6 pt-20 relative overflow-hidden">
      {/* Abstract Motion Graphic */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full hidden lg:block">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full h-full"
        >
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-indigo-600/30 rounded-full blur-[80px]" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px]" />
          <motion.div 
            {...floating}
            className="absolute top-1/3 right-1/2 w-32 h-32 glass rounded-3xl rotate-12 border-white/20"
          />
          <motion.div 
            {...floating}
            transition={{ ...floating.transition, delay: 1 }}
            className="absolute bottom-1/3 right-1/4 w-24 h-24 glass rounded-full border-white/20"
          />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] items-center gap-12 relative z-10">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center lg:justify-start space-x-3 mb-6"
          >
            <div className="h-[1px] w-8 bg-indigo-400" />
            <span className="text-xs font-bold tracking-[0.3em] text-indigo-400 uppercase">
              Video Distribution • UGC • Growth Strategy
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg md:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            We build scroll-stopping campaigns, distribute content through India's top creators, and turn your Instagram into a revenue machine. Monthly campaigns. UGC at scale. Growth that compounds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <motion.button
              {...buttonHover}
              className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-indigo-500/20 flex items-center justify-center group"
            >
              Book Free Strategy Call <CalendarX className="ml-2 group-hover:rotate-12 transition-transform" size={20} />
            </motion.button>
            <motion.button
              {...buttonHover}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center group"
            >
              See How It Works <Play className="ml-2 fill-white group-hover:scale-110 transition-transform" size={16} />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-12 flex items-center justify-center lg:justify-start space-x-4 text-slate-500 text-sm font-medium"
          >
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-slate-800 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="client" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <span>Trusted by 12+ D2C Founders</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-slate-500 font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={20} className="text-indigo-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
