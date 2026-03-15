import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { fadeUp } from '../lib/animations';

const ProcessTimeline = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    { title: "Discovery Call", desc: "We dive deep into your brand, goals, and current bottlenecks." },
    { title: "Campaign Theme", desc: "We define the 'Hero' narrative for the next 30 days." },
    { title: "We Create Everything", desc: "Scripting, filming coordination, editing, and captions." },
    { title: "You Review & Approve", desc: "One round of feedback to ensure everything is perfect." },
    { title: "You Post. We Track.", desc: "Content goes live. We monitor performance and adjust." },
  ];

  return (
    <section id="process" className="py-24 md:py-32 px-6 bg-[#0c0d21]" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          {...fadeUp}
          className="text-center mb-24"
        >
          <span className="text-sm uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">THE PROCESS</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
        </motion.div>

        <div className="relative">
          {/* Animated Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2">
            <motion.div 
              style={{ scaleY, originY: 0 }}
              className="absolute inset-0 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
            />
          </div>

          <div className="space-y-24">
            {steps.map((step, i) => (
              <TimelineItem key={i} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ step, index }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div 
      ref={ref}
      className={`relative flex items-center ${
        index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-row`}
    >
      {/* Content */}
      <div className={`w-full md:w-1/2 ${
        index % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:text-left'
      } pl-12`}>
        <motion.div
          initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
          <p className="text-slate-400 leading-relaxed">{step.desc}</p>
        </motion.div>
      </div>

      {/* Node */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0c0d21] border-2 border-white/10 flex items-center justify-center z-10">
        <motion.div
          animate={isInView ? { 
            scale: [1, 1.2, 1],
            borderColor: ['rgba(255,255,255,0.1)', 'rgba(99,102,241,1)', 'rgba(255,255,255,0.1)']
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-full h-full rounded-full border-2 border-transparent flex items-center justify-center text-sm font-bold"
        >
          {index + 1}
        </motion.div>
      </div>

      {/* Spacer for mobile */}
      <div className="hidden md:block w-1/2" />
    </div>
  );
};

export default ProcessTimeline;
