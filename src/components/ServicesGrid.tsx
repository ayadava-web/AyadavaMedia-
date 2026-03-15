import React from 'react';
import { motion } from 'motion/react';
import { Video, Users, Rocket, LayoutGrid } from 'lucide-react';
import { fadeUp, staggerContainer } from '../lib/animations';

interface BentoCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  className?: string;
  delay?: number;
}

const BentoCard = ({ title, desc, icon, className = "", delay = 0 }: BentoCardProps) => (
  <motion.div
    variants={fadeUp}
    className={`relative group overflow-hidden rounded-3xl border border-white/5 bg-[#12133a] p-8 hover:border-indigo-500/30 transition-all duration-500 ${className}`}
  >
    <div className="absolute -right-8 -top-8 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl group-hover:bg-indigo-600/20 transition-all" />
    <div className="relative z-10">
      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

const ServicesGrid = () => {
  return (
    <section id="services" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">SERVICES</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Distribution Arsenal</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Video Distribution - Spans 2 rows on desktop */}
          <BentoCard
            title="Video Distribution"
            desc="We don't just make reels; we build a distribution machine. We push your brand through India's top 1% creator network to ensure your message hits the right eyes."
            icon={<Video size={32} />}
            className="md:row-span-2 flex flex-col justify-center"
          />
          
          <BentoCard
            title="UGC at Scale"
            desc="Authentic content from real people. We manage the entire lifecycle of User Generated Content for your brand."
            icon={<Users size={32} />}
          />
          
          <BentoCard
            title="Growth Strategy"
            desc="Algorithmic optimization and trend-jacking that actually works. We turn followers into a compounding asset."
            icon={<Rocket size={32} />}
          />
          
          {/* Campaign Management - Full width */}
          <BentoCard
            title="Monthly Campaign Management"
            desc="One hero campaign theme. 30 days of unified content. Reels, carousels, stories, captions — everything delivered and managed."
            icon={<LayoutGrid size={32} />}
            className="md:col-span-2"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;
