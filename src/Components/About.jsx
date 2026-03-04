import { motion } from 'framer-motion';
import { motionSafe } from '../utils/motion';

const stats = [
  { value: '0.5 mo', label: 'Internship', color: 'from-emerald-400 to-emerald-600' },
  { value: '0.5 mo', label: 'Full-Time', color: 'from-blue-400 to-blue-600' },
  { value: '1.0 yr', label: 'Experience', color: 'from-orange-400 to-orange-600' },
  { value: 'Active', label: 'Builder', color: 'from-purple-400 to-purple-600' }
];

const About = () => {
  const canAnimate = motionSafe();

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section id="about" className="relative py-40 bg-black overflow-hidden flex flex-col items-center">
      
      {/* --- CINEMATIC LIGHTING --- */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1400px] h-[800px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" 
        />
        <div className="absolute top-12 right-6 w-[42%] h-[60%] opacity-[0.18] pointer-events-none overflow-hidden">
          <pre className="text-xs font-mono text-emerald-300/85 whitespace-pre-wrap break-words select-none h-full p-8">
{`# Python
def ship_value(features: list[str]) -> str:
    impact = [f"optimize_{feature}" for feature in features]
    return f"delivered::{len(impact)}"

stack = ["api", "ai", "frontend"]
print(ship_value(stack))
`}
          </pre>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* SECTION HEADER: BOLD & MINIMAL */}
        <div className="text-center mb-32">
          <motion.p 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-emerald-500 font-mono text-[11px] uppercase tracking-[0.5em] mb-8 font-bold"
          >
            Engineering Identity
          </motion.p>
          
          <motion.h2 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter leading-[0.9]"
          >
            Turning logic <br /> 
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-100 to-neutral-500 italic font-serif font-light">into impact.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          
          {/* CONTENT: THE PHILOSOPHY */}
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            <h3 className="text-4xl font-medium text-neutral-200 tracking-tight leading-tight">
              A journey defined by <br /> 
              <span className="text-neutral-500">continuous iteration.</span>
            </h3>
            
            <div className="space-y-8 text-neutral-400 text-xl md:text-2xl font-light leading-relaxed max-w-xl">
              <p>
                My entry into the industry is marked by a focus on 
                <span className="text-white font-normal"> clean architecture</span> and 
                real-world application. I treat every line of code as a building block for 
                reliable user experiences.
              </p>
              <p>
                From modern full-stack systems to 
                <span className="text-emerald-400 font-normal"> AI-driven automation</span>, 
                I bridge the gap between technical complexity and shippable products.
              </p>
            </div>

            {/* APPLE-STYLE SPECS LIST */}
            <div className="flex flex-wrap gap-x-12 gap-y-6 pt-8 border-t border-white/10">
              {['Clean Code', 'System Design', 'Scalability'].map((spec) => (
                <div key={spec} className="flex flex-col gap-1">
                   <span className="text-[10px] uppercase tracking-widest text-neutral-600 font-black">Spec</span>
                   <span className="text-sm text-neutral-200 font-medium">{spec}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* DATA: THE METRICS GRID */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((item, idx) => (
              <motion.div 
                key={item.label}
                initial={{ opacity: 0, scale: 0.5, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15, type: "spring", stiffness: 100, damping: 15 }}
                whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.05)", transition: { duration: 0.3 } }}
                className="group relative p-10 rounded-[3rem] bg-white/[0.01] border border-white/5 backdrop-blur-3xl transition-all"
              >
                <div className={`text-5xl md:text-6xl font-bold mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-br ${item.color}`}>
                  {item.value}
                </div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-neutral-600 font-black group-hover:text-neutral-400 transition-colors">
                  {item.label}
                </div>
                
                {/* Subtle Reflected Light */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* HORIZON LINE */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default About;