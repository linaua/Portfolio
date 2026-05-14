'use client';
import { motion } from 'framer-motion';
import type { Project } from '@/lib/projects';
 
interface Props { project: Project; index: number; }
 
export function ProjectCard({ project, index }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22,1,0.36,1] }}
      whileHover={{ y: -6 }}
      className='group relative glass glow-border rounded-2xl overflow-hidden
                 flex flex-col cursor-pointer h-full'
    >
      {/* Gradient top bar */}
      <div className='h-1 w-full'
        style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color2})` }} />
 
      {/* Content */}
      <div className='p-6 flex flex-col flex-1'>
        {/* Icon + order */}
        <div className='flex items-start justify-between mb-5'>
          <div className='text-4xl'>{project.emoji}</div>
          <span className='font-mono text-xs text-white/20 font-bold'>
            {String(project.order).padStart(2, '0')}
          </span>
        </div>
 
        {/* Title */}
        <h3 className='text-xl font-bold text-white mb-1 group-hover:text-brand-300
                       transition-colors'>{project.title}</h3>
        <p className='text-sm font-medium mb-3'
          style={{ color: project.color }}>{project.tagline}</p>
        <p className='text-sm text-white/50 leading-relaxed flex-1 mb-5'>
          {project.description}
        </p>
 
        {/* Tech chips */}
        <div className='flex flex-wrap gap-2 mb-6'>
          {project.tech.map((t) => (
            <span key={t}
              className='text-xs px-2.5 py-1 rounded-full font-mono font-medium
                         bg-white/5 text-white/50 border border-white/10
                         group-hover:border-white/20 transition-colors'>
              {t}
            </span>
          ))}
        </div>
 
        {/* Links */}
        <div className='flex gap-3'>
          <a href={project.liveUrl} target='_blank' rel='noopener noreferrer'
            onClick={(e) => e.stopPropagation()}
            className='flex-1 flex items-center justify-center gap-2 py-2.5
                       text-sm font-semibold text-white rounded-xl transition-all
                       hover:opacity-80'
            style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color2})` }}>
            🔗 Live Demo
          </a>
          <a href={project.githubUrl} target='_blank' rel='noopener noreferrer'
            onClick={(e) => e.stopPropagation()}
            className='flex items-center gap-2 px-4 py-2.5 text-sm font-semibold
                       text-white/60 hover:text-white border border-white/10
                       hover:border-white/30 rounded-xl transition-all'>
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
