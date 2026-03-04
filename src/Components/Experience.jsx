import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { motionSafe } from '../utils/motion';
import { Briefcase, Calendar, Building2 } from 'lucide-react';

const experiences = [
  {
    company: 'Makse Services Pvt. Ltd.',
    role: 'Associate Developer',
    duration: 'Oct 2025 — Present',
    accent: 'emerald',
    points: [
      'Delivered a Consolidated Time Review app on Workday Extend enabling centralized review of 30,000+ timesheets/month.',
      'Implemented role-based access control with Admin-only workflows, eliminating unauthorized access by 100%.',
      'Introduced pagination and filtering, cutting page load time from ~20s to 5–6s for 4,000+ records.',
      'Developed an Absence Points system for 200+ employees with manager waivers and dashboard tracking.'
    ]
  },
  {
    company: 'Infoedge India Pvt Ltd.',
    role: 'Developer Intern',
    duration: 'Jan 2025 — Jul 2025',
    accent: 'blue',
    points: [
      'Engineered a media screening tool (Python, OpenCV, Gemini 2.0 Flash) that cut duplicate detection effort by 60%.',
      'Automated sales productivity analytics, transforming raw data into actionable insights for stakeholders.',
      'Architected an AI-driven property review generation pipeline using an LLM, achieving 75% accuracy.',
      'Established a project-to-bank mapping system for 13 banks, enhancing traceability and audit compliance.'
    ]
  }
];

const Experience = () => {
  const containerRef = useRef(null);
  const canAnimate = motionSafe();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-48 bg-black overflow-hidden">
      
      {/* --- AMBIENT STUDIO LIGHTING --- */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Apple-esque Header */}
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <Briefcase size={14} className="text-emerald-500" />
            <span className="text-emerald-500 font-mono text-[11px] uppercase tracking-[0.5em] font-bold">
              Career Path
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-none"
          >
            Professional <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600">
              Legacy.
            </span>
          </motion.h2>
        </header>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12" ref={containerRef}>
          
          {/* Progress Path SVG */}
          <div className="hidden lg:block lg:col-span-1 relative">
            <svg className="absolute left-1/2 -translate-x-1/2 w-2 h-full overflow-visible">
              <line x1="1" y1="0" x2="1" y2="100%" stroke="rgb(38 38 38)" strokeWidth="2" />
              <motion.line 
                style={{ pathLength }}
                x1="1" y1="0" x2="1" y2="100%" 
                stroke="rgb(16 185 129)" 
                strokeWidth="2" 
                className="shadow-[0_0_10px_rgba(16,185,129,0.5)]"
              />
            </svg>
          </div>

          <div className="lg:col-span-11 space-y-32">
            {experiences.map((item, index) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, x: 50, rotateY: -5 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2, ease: "easeOut" }}
                whileHover={{ x: 8, transition: { duration: 0.3 } }}
                viewport={{ once: true, amount: 0.3 }}
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16"
              >
                {/* Left: Metadata */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-3 text-neutral-500 group-hover:text-emerald-500 transition-colors">
                    <Building2 size={18} />
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight">
                      {item.company}
                    </h3>
                  </div>
                  <p className="text-xl font-medium text-neutral-400 italic font-serif">
                    {item.role}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-600 uppercase tracking-widest bg-neutral-900/50 w-fit px-3 py-1 rounded-full border border-white/5">
                    <Calendar size={12} />
                    {item.duration}
                  </div>
                </div>

                {/* Right: Impact Points (Glass Blade) */}
                <div className="lg:col-span-8 relative">
                  <div className="absolute -inset-4 bg-white/[0.01] rounded-3xl -z-10 group-hover:bg-white/[0.03] transition-colors border border-white/5" />
                  <ul className="space-y-6">
                    {item.points.map((point, pIdx) => (
                      <motion.li 
                        key={pIdx}
                        className="flex gap-4 text-lg text-neutral-400 font-light leading-relaxed group-hover:text-neutral-200 transition-colors"
                      >
                        <span className="text-emerald-500 font-mono text-sm mt-1">/</span>
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* HORIZON LINE */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Experience;