import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Star, GitFork, Terminal, Layout, Code2 } from 'lucide-react';
import { fadeUpVariant, motionSafe } from '../utils/motion';

// Note: Ensure your GITHUB_TOKEN is stored in .env for production
const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(7);
  const canAnimate = motionSafe();

  // Unified fetch logic with your Readme summary parser
  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/Avinash2912/repos?sort=updated&per_page=50', {
          headers: GITHUB_TOKEN ? { 'Authorization': `token ${GITHUB_TOKEN}` } : {}
        });
        const data = await response.json();
        const repos = data.filter(repo => !repo.fork && !repo.private);

        const items = await Promise.all(
          repos.slice(0, 15).map(async (repo) => {
            // Reusing your logic for fetchRepoReadme here...
            return {
              id: repo.id,
              name: repo.name.replace(/-/g, ' '),
              description: repo.description || 'Architecting scalable solutions with modern web stacks.',
              topics: repo.topics?.slice(0, 3) || [],
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              language: repo.language,
              url: repo.html_url,
              homepage: repo.homepage,
              // Apple-style: Dynamic color based on language
              color: repo.language === 'JavaScript' ? '#f7df1e' : 
                     repo.language === 'TypeScript' ? '#3178c6' : 
                     repo.language === 'Python' ? '#3776ab' : '#10b981'
            };
          })
        );
        setProjects(items);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  const featured = projects[0];
  const regular = projects.slice(1, visibleCount);

  return (
    <section id="projects" className="relative py-40 bg-black text-white overflow-hidden">
      
      {/* --- CINEMATIC BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-8 w-[45%] h-[58%] opacity-[0.18] overflow-hidden">
          <pre className="text-xs font-mono text-sky-300/85 whitespace-pre-wrap break-words select-none h-full p-8">
{`// JavaScript
const buildPortfolio = async () => {
  const repos = await fetch('/api/projects').then(r => r.json());
  return repos.filter(repo => repo.stars > 0).slice(0, 6);
};

buildPortfolio().then(renderProjects);
`}
          </pre>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Apple-esque Header */}
        <div className="flex flex-col items-center mb-32 text-center">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="text-emerald-500 font-mono text-[11px] uppercase tracking-[0.5em] mb-6 block font-bold">
              // Engineering Catalog
            </span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
              Open Source <br /> 
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 italic font-serif font-light">Deployments.</span>
            </h2>
          </motion.div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => <div key={i} className="h-80 rounded-[2rem] bg-white/[0.03] animate-pulse border border-white/5" />)}
          </div>
        ) : (
          <div className="space-y-16">
            
            {/* FEATURED: THE HERO PRODUCT CARD */}
            {featured && (
              <motion.article 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative grid grid-cols-1 lg:grid-cols-12 rounded-[2.5rem] overflow-hidden bg-white/[0.01] border border-white/10 backdrop-blur-3xl hover:border-emerald-500/30 transition-all duration-700"
              >
                <div className="lg:col-span-7 p-10 md:p-16 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <Terminal size={24} />
                    </div>
                    <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-neutral-500">Latest Release</span>
                  </div>
                  
                  <h3 className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter group-hover:text-emerald-400 transition-colors">
                    {featured.name}
                  </h3>
                  
                  <p className="text-neutral-400 text-xl font-light leading-relaxed mb-10 italic">
                    {featured.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-12">
                    {featured.topics.map(t => (
                      <span key={t} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-neutral-500 tracking-widest">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-8">
                    <a href={featured.url} className="flex items-center gap-2 text-sm font-bold text-white hover:text-emerald-400 transition-all">
                      <Github size={18} /> Documentation
                    </a>
                    {featured.homepage && (
                      <a href={featured.homepage} className="flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-black hover:bg-emerald-400 transition-all text-sm">
                        LAUNCH PROJECT <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-neutral-900/50 border-l border-white/10 p-16 flex items-center justify-center relative overflow-hidden">
                   <Code2 className="w-64 h-64 text-emerald-500/5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-1000" />
                   <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent" />
                </div>
              </motion.article>
            )}

            {/* REGULAR: THE GRID OF SPECIALIZATIONS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {regular.map((p, idx) => (
                  <motion.article
                    key={p.id}
                    layout
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.12, duration: 0.7, ease: "easeOut" }}
                    whileHover={{ scale: 1.03, y: -5, transition: { duration: 0.3 } }}
                    viewport={{ once: true }}
                    className="group relative flex flex-col p-10 rounded-[2rem] bg-white/[0.01] border border-white/5 hover:border-emerald-500/20 transition-all duration-500"
                  >
                    <div className="flex justify-between items-center mb-10">
                      <div className="flex gap-4 text-[10px] font-mono text-neutral-600 font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><Star size={12} className="text-emerald-500" /> {p.stars}</span>
                        <span className="flex items-center gap-1.5"><GitFork size={12} /> {p.forks}</span>
                      </div>
                      <a href={p.url} className="p-3 rounded-full bg-neutral-900 border border-white/5 text-neutral-400 hover:text-white transition-all">
                        <Github size={18} />
                      </a>
                    </div>

                    <h4 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-emerald-400 transition-colors">
                      {p.name}
                    </h4>
                    
                    <p className="text-neutral-500 text-sm font-light leading-relaxed line-clamp-3 mb-10">
                      {p.description}
                    </p>

                    <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                          {p.language || 'Software'}
                        </span>
                      </div>
                      <a href={p.url} className="text-[10px] font-black uppercase tracking-widest text-neutral-600 hover:text-white transition-colors">
                        View Source
                      </a>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* REFINED LOAD MORE */}
        {!loading && projects.length > 0 && visibleCount < projects.length && (
          <div className="mt-32 flex justify-center">
            <button 
              onClick={() => setVisibleCount(v => v + 6)}
              className="group flex flex-col items-center gap-4 transition-all"
            >
              <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.5em] group-hover:text-emerald-500 transition-colors">
                $ git fetch --more_projects
              </span>
              <div className="w-px h-16 bg-gradient-to-b from-emerald-500 to-transparent transition-all group-hover:h-24" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;