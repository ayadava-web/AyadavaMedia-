import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080918] border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-6">
            <a href="#" className="text-2xl font-bold tracking-tight">
              Ayadava<span className="text-primary">Media</span>
            </a>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              The distribution powerhouse for the next generation of Indian D2C brands. Every-where. Always.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://www.instagram.com/ayadavamedia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://www.linkedin.com/in/ayadavamedia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="mailto:ayadavamedia@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:justify-self-center">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4">
              {['Services', 'Process', 'Pricing', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="text-slate-500 hover:text-white transition-colors text-sm font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/CTA Column */}
          <div className="lg:justify-self-end">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Ready to scale?</h4>
            <p className="text-slate-500 text-sm mb-6 max-w-xs">
              Join 12+ founders who are already dominating their niche.
            </p>
            <a 
              href="#contact"
              className="inline-block bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-3 rounded-full text-sm font-bold transition-all"
            >
              Book a Strategy Call
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {currentYear} AyadavaMedia. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center">
            Built with obsession by <span className="text-white font-semibold ml-1">Ayush Singh Rajput ✦</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
