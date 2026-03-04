import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { motionSafe } from '../utils/motion';

const items = [
  {
    school: 'GGSIPU',
    fullName: 'Guru Gobind Singh Indraprastha University',
    dates: '2021 — 2025',
    degree: 'B.Tech in Computer Science Engineering',
    gpa: '8.69 CGPA',
    courses: ['Data Structures', 'DBMS', 'Operating Systems', 'Machine Learning'],
    isLatest: true
  },
  {
    school: 'CBSE Board',
    fullName: 'Senior Secondary Education',
    dates: '2019 — 2020',
    degree: 'Senior Secondary (Class XII)',
    gpa: '75%',
    courses: ['Mathematics', 'Physics', 'Chemistry', 'English'],
    isLatest: false
  },
  {
    school: 'CBSE Board',
    fullName: 'Secondary Education',
    dates: '2017 — 2018',
    degree: 'Secondary (Class X)',
    gpa: '76.4%',
    courses: ['Core Sciences', 'Mathematics', 'English'],
    isLatest: false
  }
];

const Education = () => {
  const containerRef = useRef(null);
  const canAnimate = motionSafe();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="education" className="relative py-40 bg-black overflow-hidden flex flex-col items-center">
      
      {/* --- APPLE-STYLE LIGHTING --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* BIG HEADLINE */}
        <div className="text-center mb-32">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-500 font-mono text-[11px] uppercase tracking-[0.5em] mb-8 font-bold"
          >
            Academic Foundation
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-[0.9]"
          >
            Knowledge <br /> 
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 italic font-serif font-light">Evolution.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 relative" ref={containerRef}>
          
          {/* LEFT: Contextual Copy */}
          <div className="lg:col-span-4 lg:sticky lg:top-40 h-fit space-y-8">
            <h3 className="text-3xl font-medium text-neutral-200 tracking-tight leading-tight italic">
              Structured logic, <br /> 
              <span className="text-neutral-500">unending curiosity.</span>
            </h3>
            <p className="text-neutral-400 text-lg font-light leading-relaxed">
              My education has been a transition from core sciences to high-level engineering systems, focusing on the math and logic that powers modern software.
            </p>
          </div>

          {/* RIGHT: The Pro Timeline */}
          <div className="lg:col-span-8 relative">
            {/* Background Rail */}
            <div className="absolute left-0 lg:left-0 top-0 h-full w-[1px] bg-neutral-900 ml-4 lg:ml-0" />
            
            {/* Active Rail */}
            <motion.div 
              style={{ height: lineHeight }}
              className="absolute left-0 lg:left-0 top-0 w-[1px] bg-emerald-500 ml-4 lg:ml-0 shadow-[0_0_15px_rgba(16,185,129,0.3)] z-10 origin-top"
            />

            <div className="space-y-24">
              {items.map((item, index) => (
                <motion.article
                  key={item.degree}
                  initial={{ opacity: 0, x: 20, rotate: -3 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                  whileHover={{ rotate: 1, transition: { duration: 0.3 } }}
                  viewport={{ once: true, amount: 0.4 }}
                  className="relative pl-12 lg:pl-20 group"
                >
                  {/* Circle Indicator */}
                  <motion.div 
                    initial={{ backgroundColor: "rgb(23 23 23)", borderColor: "rgb(38 38 38)" }}
                    whileInView={{ 
                      backgroundColor: "rgb(16 185 129)", 
                      borderColor: "rgb(52 211 153)",
                      boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)" 
                    }}
                    viewport={{ amount: 0.8 }}
                    className="absolute left-[-5px] lg:left-[-7.5px] top-2 h-3.5 w-3.5 rounded-full border-2 z-20 transition-all"
                  />

                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">{item.dates}</span>
                      <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                        {item.school}
                      </h3>
                      <p className="text-xl text-neutral-400 font-medium italic">{item.degree}</p>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-mono text-neutral-600 uppercase mb-1">Result</span>
                      <span className="text-xl font-bold text-neutral-200 border-b border-emerald-500/50 pb-1">{item.gpa}</span>
                    </div>
                  </div>

                  {/* Coursework Grid */}
                  <div className="mt-10 flex flex-wrap gap-3">
                    {item.courses.map((course) => (
                      <span 
                        key={course}
                        className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-400 transition-all"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HORIZON LINE */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default Education;