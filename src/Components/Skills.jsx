import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { motionSafe } from '../utils/motion';
import { Cpu, Globe, Database, Terminal, Sparkles, Box } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming',
    icon: <Terminal size={18} />,
    items: ['C/C++', 'Java', 'JavaScript', 'Python'],
    color: 'emerald'
  },
  {
    title: 'Web Systems',
    icon: <Globe size={18} />,
    items: ['React.js', 'Node.js', 'Express', 'Tailwind', 'WebRTC', 'REST API'],
    color: 'blue'
  },
  {
    title: 'Architecture',
    icon: <Database size={18} />,
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'System Design'],
    color: 'amber'
  },
  {
    title: 'Intelligence',
    icon: <Sparkles size={18} />,
    items: ['LLM Integration', 'Prompt Engineering', 'Gemini', 'OpenAI API'],
    color: 'purple'
  },
  {
    title: 'Tools',
    icon: <Box size={18} />,
    items: ['Git', 'Postman', 'Workday Extend', 'Docker'],
    color: 'rose'
  }
];

const Skills = () => {
  const canAnimate = motionSafe();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Diverse animations for Skills section
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const scaleInStagger = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (idx) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: idx * 0.15,
        ease: [0.34, 1.56, 0.64, 1]
      }
    })
  };

  return (
    <section id="skills" className="relative py-40 bg-black overflow-hidden flex flex-col items-center">
      
      {/* --- CINEMATIC LIGHTING --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px]" />
        <div className="absolute top-10 left-8 w-[48%] h-[52%] opacity-[0.18] overflow-hidden">
          <pre className="text-xs font-mono text-fuchsia-300/85 whitespace-pre-wrap break-words select-none h-full p-8">
{`// C++
#include <vector>
#include <string>

std::string optimize(const std::vector<std::string>& skills) {
    return "compiled:" + std::to_string(skills.size());
}

auto result = optimize({"C++", "Java", "JavaScript", "Python"});
`}
          </pre>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Apple-style Typographic Header */}
        <div className="text-center mb-32">
          <motion.p 
            variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-emerald-500 font-mono text-[11px] uppercase tracking-[0.5em] mb-6 font-bold"
          >
            Capabilities
          </motion.p>
          
          <motion.h2 
            variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-none"
          >
            The Tech <br /> 
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 italic font-serif font-light">Arsenal.</span>
          </motion.h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              custom={idx}
              variants={scaleInStagger}
              initial="hidden"
              whileInView="visible"
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative p-8 rounded-[2rem] bg-neutral-900/20 border border-white/5 backdrop-blur-3xl overflow-hidden group transition-all duration-500 hover:border-white/10"
            >
              {/* Animated Accent Glow */}
              <AnimatePresence>
                {hoveredIndex === idx && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none"
                  />
                )}
              </AnimatePresence>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-10 text-neutral-400 group-hover:text-emerald-400 transition-colors">
                  <div className="p-2 rounded-xl bg-neutral-900 border border-white/5 shadow-inner">
                    {cat.icon}
                  </div>
                  <h3 className="text-sm font-mono uppercase tracking-[0.2em] font-bold">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span 
                      key={skill}
                      className="text-sm font-medium text-neutral-300 border border-white/5 px-4 py-2 rounded-full bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Geometric Decoration */}
              <div className="absolute -bottom-4 -right-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                <Cpu size={120} />
              </div>
            </motion.div>
          ))}

          {/* Special "Growth" Bento - Occupies more space on large screens */}
          <motion.div 
            className="lg:col-span-1 p-8 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/10 flex flex-col justify-center items-center text-center relative overflow-hidden group"
            initial={{ opacity: 0, rotate: -5 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            whileHover={{ rotate: 2 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
          >
             <Sparkles className="text-emerald-500 mb-4 animate-pulse" size={32} />
             <h3 className="text-xl font-bold text-white mb-2 tracking-tight">System Thinking</h3>
             <p className="text-xs text-neutral-500 font-mono tracking-widest uppercase">Always Learning</p>
             <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/[0.05] to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* FOOTER ACCENT */}
      <div className="mt-32 opacity-20 hover:opacity-100 transition-opacity duration-700">
         <p className="text-[10px] font-mono tracking-[0.8em] text-white uppercase text-center">
            Scalable • Reliable • Optimized
         </p>
      </div>
    </section>
  );
};

export default Skills;