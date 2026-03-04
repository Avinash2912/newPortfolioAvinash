import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Globe, Menu, X, ArrowRight } from 'lucide-react';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'coding-profiles', label: 'Profiles' }
];

const smoothTo = id => {
  const node = document.getElementById(id);
  if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrolled, setScrolled] = useState(false);
  
  // Apple-style smooth scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0.2 }
    );

    links.forEach(link => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-emerald-500 origin-left z-[100]" 
        style={{ scaleX }} 
      />

      <header className={`fixed top-0 w-full z-[90] transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <nav className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-700 border ${
            scrolled 
            ? 'bg-black/60 backdrop-blur-xl border-white/10 shadow-2xl' 
            : 'bg-transparent border-transparent'
          }`}>
            
            {/* Brand Logo */}
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black font-bold group-hover:rotate-12 transition-transform">
                A
              </div>
              <span className="text-white font-bold tracking-tighter text-lg">
                Avinash<span className="text-neutral-500 group-hover:text-white transition-colors">Jha</span>
              </span>
            </button>

            {/* Desktop Navigation Links */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, staggerChildren: 0.08 }}
              className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5"
            >
              {links.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  onClick={() => smoothTo(link.id)}
                  className={`relative px-4 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors ${
                    activeId === link.id ? 'text-white' : 'text-neutral-500 hover:text-neutral-200'
                  }`}
                >
                  {activeId === link.id && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/10 rounded-full border border-white/10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <a 
                href="mailto:avinashjha19@outlook.com"
                className="hidden lg:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 border border-emerald-500/20 px-4 py-2 rounded-full hover:bg-emerald-500 hover:text-black transition-all"
              >
                Hire Me <ArrowRight size={14} />
              </a>
              
              <button 
                className="md:hidden text-white p-2"
                onClick={() => setOpen(!open)}
              >
                {open ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-[80] bg-black/90 md:hidden flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => { smoothTo(link.id); setOpen(false); }}
                className="text-4xl font-bold tracking-tighter text-white hover:text-emerald-500 transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;