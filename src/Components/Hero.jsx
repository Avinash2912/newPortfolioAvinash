import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Github, Mail, FileText, Check, Globe } from 'lucide-react';
import { motionSafe } from '../utils/motion';

const Hero = () => {
  const [copied, setCopied] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const canAnimate = motionSafe();

  const roles = ['Software Engineer', 'Full Stack Developer', 'Gen AI Enthusiast'];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText('avinashjha19@outlook.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 py-20 overflow-hidden">
      
      {/* --- CINEMATIC ATMOSPHERICS --- */}
      <div className="absolute inset-0 z-0">
        {/* Primary Top Spotlight */}
        <div className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-emerald-500/[0.08] rounded-full blur-[140px] pointer-events-none" />
        
        {/* Deep Bottom Vignette */}
        <div className="absolute bottom-[-15%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-600/[0.04] rounded-full blur-[140px] pointer-events-none" />
        
        {/* Organic Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Dummy Code Background */}
        <div className="absolute top-8 left-6 w-[46%] h-[55%] opacity-[0.22] pointer-events-none overflow-hidden">
          <pre className="text-xs font-mono text-cyan-300/90 whitespace-pre-wrap break-words select-none h-full p-8">
{`const buildImpact = async () => {
  const vision = "turn logic into impact";
  const skills = ["React", "Python", "Full Stack"];
  
  while (passion.isAlive()) {
    const projects = await create(innovative, scalable);
    await deploy(projects);
  }
  
  return legacy.meaningful();
};

interface Developer {
  mindset: "problem-first";
  approach: "user-centric";
  goal: "make a difference";
}

buildImpact().then(
  success => celebrate(),
  error => learn()
);`}
          </pre>
        </div>
      </div>

      <div className="max-w-6xl w-full relative z-10 flex flex-col items-center">
        
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 mb-10 flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-neutral-500 font-medium tracking-[0.25em] text-[10px] uppercase">
            Available for new opportunities
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.96, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl font-bold tracking-[-0.05em] leading-[0.9] lg:text-[10rem]"
          >
            Avinash Jha<span className="text-emerald-500">.</span> <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-100 via-neutral-200 to-neutral-500 opacity-90">
              Build for impact.
            </span>
          </motion.h1>
        </div>

        {/* Dynamic Role Switcher */}
        <div className="h-12 mb-20 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={roleIndex}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-neutral-400 text-lg md:text-xl font-light tracking-tight"
            >
              <Globe size={18} className="text-emerald-500/50" />
              <span>Specializing in</span>
              <span className="text-white font-semibold underline underline-offset-8 decoration-emerald-500/30">
                {roles[roleIndex]}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action Menu - Premium Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1.2 }}
          className="flex flex-wrap justify-center items-center gap-2 p-2 rounded-full border border-white/5 bg-white/[0.03] backdrop-blur-xl shadow-2xl"
        >
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 rounded-full bg-white text-black text-sm font-bold hover:bg-neutral-200 transition-all flex items-center gap-2 group"
          >
            View Projects <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
          </button>
          
          <div className="h-6 w-[1px] bg-white/10 mx-2 hidden sm:block" />

          <button 
            onClick={copyEmail}
            className="px-5 py-3 rounded-full hover:bg-white/5 transition-all flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Mail size={14} />}
            {copied ? 'Copied' : 'Email'}
          </button>

          <a href="https://drive.google.com/file/d/1z8zKBATOJ6n8nER-zHY3mLEzMTo2_3wz/view?usp=sharing" target="_blank" className="px-5 py-3 rounded-full hover:bg-white/5 transition-all flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white">
            <FileText size={14} /> Resume
          </a>
          
          <a href="https://github.com/Avinash2912" target="_blank" className="px-5 py-3 rounded-full hover:bg-white/5 transition-all flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white">
            <Github size={14} /> GitHub
          </a>
        </motion.div>

      </div>

      {/* Vertical Scroll Indicator Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-24 w-px bg-gradient-to-b from-neutral-800 via-neutral-900 to-transparent" />
    </section>
  );
};

export default Hero;