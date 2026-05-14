'use client';
import { motion } from 'framer-motion';
import { projects } from '@/lib/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
 
export function Projects() {
  const featured    = projects.filter(p => p.featured);
  const nonFeatured = projects.filter(p => !p.featured);
 
  return (
    <section id='projects' className='section-padding bg-dark-950'>
      <div className='container-max'>
        {/* Header */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className='mb-16'>
          <p className='font-mono text-brand-400 text-sm tracking-[0.3em] uppercase mb-4'>
            Work
          </p>
          <h2 className='text-5xl md:text-6xl font-bold text-white mb-4'>
            Selected<br/>
            <span className='gradient-text'>Projects</span>
          </h2>
          <p className='text-white/50 max-w-xl text-lg'>
            Deployed, live, and built from scratch.
            Every project is in production with real users.
          </p>
        </motion.div>
 
        {/* Featured — large 2-col */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6'>
          {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
 
        {/* Rest — 4 col grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6'>
          {nonFeatured.map((p, i) => <ProjectCard key={p.id} project={p} index={i+2} />)}
        </div>
      </div>
    </section>
  );
}
