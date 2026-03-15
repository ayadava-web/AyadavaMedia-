import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Instagram, Linkedin, User, Send, CheckCircle2 } from 'lucide-react';
import { fadeUp, staggerContainer, buttonHover } from '../lib/animations';

const ContactSection = () => {
  const [formState, setFormState] = useState('idle'); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  const contactInfo = [
    { icon: <Mail size={20} />, label: "Email", value: "ayadavamedia@gmail.com", href: "mailto:ayadavamedia@gmail.com" },
    { icon: <Instagram size={20} />, label: "Instagram", value: "@ayadavamedia", href: "https://www.instagram.com/ayadavamedia" },
    { icon: <Linkedin size={20} />, label: "LinkedIn", value: "AyadavaMedia", href: "https://www.linkedin.com/in/ayadavamedia" },
    { icon: <User size={20} />, label: "Founder", value: "Ayush Singh Rajput", href: "https://www.linkedin.com/in/ayadavamedia" },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center py-24 px-6 relative overflow-hidden">
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ 
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          {...fadeUp}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight">
            Let's Make Your <br/>Brand <span className="text-gradient">Unmissable</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            We're onboarding 3 D2C brands this month. Limited spots.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Info */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactInfo.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                variants={fadeUp}
                className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-lg font-semibold text-white">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            {...fadeUp}
            className="bg-[#12133a] p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Your Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Ayush Rajput"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Your Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="ayush@brand.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Brand Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="The Next Big D2C Brand"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Tell us about your goals</label>
                <textarea 
                  required
                  rows={4} 
                  placeholder="We want to scale our Instagram reach and build a community..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                {...buttonHover}
                disabled={formState !== 'idle'}
                type="submit"
                className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center space-x-3 transition-all ${
                  formState === 'success' 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/20'
                }`}
              >
                {formState === 'idle' && (
                  <><span>Send Message</span> <Send size={20} /></>
                )}
                {formState === 'sending' && (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                )}
                {formState === 'success' && (
                  <><span>Message Sent!</span> <CheckCircle2 size={20} /></>
                )}
              </motion.button>
            </form>

            <AnimatePresence>
              {formState === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-emerald-400 text-sm mt-4 font-medium"
                >
                  We'll get back to you within 24 hours.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
