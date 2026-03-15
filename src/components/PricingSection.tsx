import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check } from 'lucide-react';
import { fadeUp, staggerContainer, buttonHover } from '../lib/animations';

interface PriceCounterProps {
  value: string;
}

const PriceCounter = ({ value }: PriceCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>₹{count.toLocaleString()}</span>;
};

const PricingSection = () => {
  const plans = [
    {
      name: "STARTER",
      price: "15000",
      period: "/month",
      desc: "For small brands starting out.",
      features: ["1 Hero Campaign", "3 Reels Scripts", "8 Carousels", "Basic SEO"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "PRO",
      price: "35000",
      period: "/month",
      desc: "Our most popular growth engine.",
      features: ["2 Hero Campaigns", "8 Reels Scripts", "15 Carousels", "UGC Coordination", "Advanced IG SEO", "Priority Support"],
      cta: "Go Pro",
      popular: true
    },
    {
      name: "ELITE",
      price: "65000",
      period: "/month",
      desc: "Total market domination.",
      features: ["4 Hero Campaigns", "Unlimited Scripts", "Daily Content", "Creator Network Access", "Full Account Management"],
      cta: "Contact for Elite",
      popular: false
    },
    {
      name: "ONE-TIME",
      price: "10000",
      period: "/campaign",
      desc: "Test the waters with one hit.",
      features: ["1 Hero Campaign", "Full Asset Pack", "7-Day Delivery", "Strategy Blueprint"],
      cta: "Try Once",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="text-center mb-20"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">PRICING</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={!plan.popular ? { y: -4 } : {}}
              className={`relative rounded-3xl p-8 border transition-all duration-500 ${
                plan.popular 
                  ? 'bg-gradient-to-b from-indigo-600/20 to-purple-600/20 border-indigo-500/50 scale-105 z-10 shadow-2xl shadow-indigo-500/20' 
                  : 'bg-[#12133a] border-white/5 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-400 mb-4 tracking-widest">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-4xl font-black">
                    <PriceCounter value={plan.price} />
                  </span>
                  <span className="text-slate-500 ml-2">{plan.period}</span>
                </div>
                <p className="text-slate-400 text-sm mt-4">{plan.desc}</p>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center text-sm text-slate-300">
                    <Check size={16} className="text-indigo-400 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                {...buttonHover}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular
                    ? 'bg-white text-indigo-600 shadow-xl'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
