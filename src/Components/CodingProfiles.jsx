import { motion } from 'framer-motion';
import { ArrowUpRight, Activity } from 'lucide-react';
import { motionSafe } from '../utils/motion';
import { useState } from 'react';

const CodingProfiles = () => {
  const canAnimate = motionSafe();
  const [profileStats] = useState({
    leetcode: { solved: '424', rating: '1471' },
    github: { repos: '45', commits: '1.7k+' },
    geeksforgeeks: { rank: '143', score: '298' }
  });

  const profiles = [
    {
      name: 'LeetCode',
      tagline: 'Algorithmic Proficiency',
      url: 'https://leetcode.com/u/Avinash_1912/',
      accent: 'group-hover:text-amber-500',
      glow: 'bg-amber-500/5',
      stats: [
        { label: 'Solved', value: profileStats.leetcode.solved },
        { label: 'Rating', value: profileStats.leetcode.rating },
      ]
    },
    {
      name: 'GitHub',
      tagline: 'Code Architecture',
      url: 'https://github.com/Avinash2912',
      accent: 'group-hover:text-white',
      glow: 'bg-white/5',
      stats: [
        { label: 'Repos', value: profileStats.github.repos },
        { label: 'Commits', value: profileStats.github.commits },
      ]
    },
    {
      name: 'GeeksforGeeks',
      tagline: 'Data Structures Focus',
      url: 'https://www.geeksforgeeks.org/user/avinashjha832/',
      accent: 'group-hover:text-emerald-500',
      glow: 'bg-emerald-500/5',
      stats: [
        { label: 'Rank', value: profileStats.geeksforgeeks.rank },
        { label: 'Score', value: profileStats.geeksforgeeks.score },
      ]
    }
  ];

  return (
    <section id="coding-profiles" className="relative py-48 bg-black text-white overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#333,transparent_70%)] opacity-20 pointer-events-none" />
      <div className="absolute top-10 right-10 w-[40%] h-[50%] opacity-[0.18] pointer-events-none overflow-hidden">
        <pre className="text-xs font-mono text-amber-300/90 whitespace-pre-wrap break-words select-none h-full p-8">
{`// Java
import java.util.List;

class DevProfile {
  String focus = "problem-solving";
  List<String> stack = List.of("Java", "Python", "JavaScript", "C++");
}

System.out.println("Consistency beats intensity");
`}
        </pre>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Apple-style Header */}
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <Activity size={14} className="text-emerald-500" />
            <span className="text-emerald-500 font-mono text-[11px] uppercase tracking-[0.4em] font-bold">
              Performance Metrics
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-bold tracking-tighter leading-none"
          >
            Coding <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600">
              Footprint.
            </span>
          </motion.h2>
        </header>

        {/* The List Dashboard */}
        <div className="flex flex-col border-t border-white/10">
          {profiles.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ x: 8, transition: { duration: 0.3 } }}
              className="group relative flex flex-col md:flex-row md:items-center justify-between py-16 border-b border-white/10 transition-all duration-700 hover:px-8"
            >
              {/* Hover Background Glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 ${profile.glow}`} />

              {/* Left Side: Brand Identity */}
              <div className="flex flex-col gap-1 mb-8 md:mb-0">
                <div className="flex items-center gap-4">
                   <span className="text-[10px] font-mono text-neutral-600 font-bold tracking-widest">0{index + 1}</span>
                   <h3 className={`text-5xl md:text-6xl font-bold tracking-tighter transition-all duration-500 ${profile.accent}`}>
                    {profile.name}
                  </h3>
                  <ArrowUpRight size={32} className="text-neutral-700 group-hover:text-white transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="text-neutral-500 font-medium text-sm ml-10 group-hover:text-neutral-300 transition-colors uppercase tracking-widest">
                  {profile.tagline}
                </p>
              </div>

              {/* Right Side: High-End Metrics */}
              <div className="flex gap-16 md:gap-32 ml-10 md:ml-0">
                {profile.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col items-start">
                    <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.3em] mb-4 font-black">
                      {stat.label}
                    </span>
                    <span className="text-4xl md:text-5xl font-bold text-neutral-200 group-hover:text-white transition-colors tracking-tighter">
                      {stat.value}
                    </span>
                    {/* Minimal Progress Bar Underline */}
                    <div className="h-0.5 w-full bg-neutral-900 mt-2 relative overflow-hidden">
                       <motion.div 
                        initial={{ x: '-100%' }}
                        whileInView={{ x: '0%' }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className={`absolute inset-0 bg-current opacity-40 ${profile.accent}`}
                       />
                    </div>
                  </div>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Global Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-12 flex flex-col items-center gap-8"
        >
          <div className="w-px h-24 bg-gradient-to-b from-emerald-500 to-transparent" />
          <p className="text-[10px] font-mono text-neutral-500 tracking-[0.6em] uppercase text-center max-w-lg leading-loose">
            Engineering logic through thousands of commits and hundreds of complex algorithmic challenges.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;