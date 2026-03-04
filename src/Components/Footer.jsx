import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Code2, ExternalLink } from 'lucide-react';

const quickLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Profiles', id: 'coding-profiles' }
];

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black pt-32 pb-12 overflow-hidden border-t border-white/5">
      
      {/* --- CTA SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 mb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-500 font-mono text-[10px] uppercase tracking-widest">Let's Connect</span>
        </motion.div>

        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-12 text-white">
          Let&apos;s build <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 italic font-serif font-light">
            something remarkable.
          </span>
        </h2>

        <a 
          href="mailto:avinashjha19@outlook.com"
          className="text-2xl md:text-4xl font-medium text-neutral-400 hover:text-emerald-400 transition-colors duration-500 border-b border-neutral-800 pb-2 inline-block"
        >
          avinashjha19@outlook.com
        </a>
      </div>

      {/* --- SITE MAP --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-12 gap-x-8 mb-24">
        
        {/* Brand Column */}
        <div className="col-span-2 lg:col-span-2">
          <h4 className="text-lg font-bold text-white mb-4 tracking-tight">Avinash Jha</h4>
          <p className="text-neutral-500 text-sm leading-relaxed max-w-xs font-light">
            Full Stack Engineer focused on architecting scalable products, system efficiency, and human-centered design.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="https://github.com/Avinash2912" target="_blank" className="p-2 rounded-full bg-neutral-900 border border-white/5 text-neutral-400 hover:text-white transition-all hover:scale-110">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/avinash-jha-46b969167/" target="_blank" className="p-2 rounded-full bg-neutral-900 border border-white/5 text-neutral-400 hover:text-white transition-all hover:scale-110">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h5 className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.3em] mb-6">Explore</h5>
          <div className="flex flex-col gap-3">
            {quickLinks.map((link, idx) => (
              <motion.button 
                key={link.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                onClick={() => scrollToSection(link.id)}
                className="text-sm text-neutral-400 hover:text-white transition-colors text-left font-light w-fit"
              >
                {link.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Connectivity Column */}
        <div>
          <h5 className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.3em] mb-6">Connectivity</h5>
          <div className="flex flex-col gap-3">
             <a href="mailto:avinashjha19@outlook.com" className="text-sm text-neutral-400 hover:text-white transition-colors font-light flex items-center gap-2 group">
              Email <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
             </a>
             <a href="https://www.linkedin.com/in/avinash-jha-46b969167/" target="_blank" className="text-sm text-neutral-400 hover:text-white transition-colors font-light flex items-center gap-2 group">
              LinkedIn <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
             </a>
          </div>
        </div>

        {/* Recognition Column */}
        <div>
          <h5 className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.3em] mb-6">Profiles</h5>
          <div className="flex flex-col gap-3">
             <a href="https://leetcode.com/u/Avinash_1912/" className="text-sm text-neutral-400 hover:text-white transition-colors font-light flex items-center gap-2 group">
              LeetCode <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
             </a>
             <a href="https://www.geeksforgeeks.org/user/avinashjha832/" className="text-sm text-neutral-400 hover:text-white transition-colors font-light flex items-center gap-2 group">
              GeeksforGeeks <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
             </a>
          </div>
        </div>
      </div>

      {/* --- COPYRIGHT --- */}
      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="text-[10px] font-mono text-neutral-700 tracking-widest uppercase">
          © {new Date().getFullYear()} Avinash Jha — Distributed Globally
        </span>
        <div className="flex items-center gap-4 text-[10px] font-mono text-neutral-700 uppercase tracking-widest">
           <span>React</span>
           <div className="w-1 h-1 bg-neutral-800 rounded-full" />
           <span>Tailwind</span>
           <div className="w-1 h-1 bg-neutral-800 rounded-full" />
           <span>Vite</span>
        </div>
      </div>

      {/* --- SCROLL TOP (APPLE STYLE) --- */}
      <AnimatePresence>
        {showTop && (
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-12 right-12 z-50 p-4 rounded-full bg-white text-black shadow-2xl hover:scale-110 active:scale-90 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;