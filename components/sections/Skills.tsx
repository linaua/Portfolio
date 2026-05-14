'use client';
import { motion } from 'framer-motion';
 
const SKILLS = [
  { category: 'Frontend',       color: '#6366f1',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'] },
  { category: 'Mobile / Desktop', color: '#8b5cf6',
    items: ['SwiftUI', 'Swift', 'AppKit', 'Xcode', 'Combine', 'Core Data'] },
  { category: 'Backend',         color: '#10b981',
    items: ['Node.js', 'FastAPI', 'Django', 'REST APIs', 'PostgreSQL', 'Redis'] },
  { category: 'DevOps & Tools',  color: '#f59e0b',
    items: ['Docker', 'GitHub Actions', 'Vercel', 'Railway', 'Git', 'Supabase'] },
];
 
export function Skills() {
  return (
    <section id='skills' className='section-padding bg-dark-950'>
      <div className='container-max'>
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className='mb-16'>
          <p className='font-mono text-brand-400 text-sm tracking-[0.3em] uppercase mb-4'>
            Expertise
          </p>
          <h2 className='text-5xl font-bold text-white'>
            Skills &<br/><span className='gradient-text'>Technologies</span>
          </h2>
        </motion.div>
 
        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6'>
          {SKILLS.map(({ category, color, items }, ci) => (
            <motion.div key={category}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: ci * 0.1 }}
              className='glass glow-border rounded-2xl p-6'>
              <div className='h-1 rounded-full mb-5'
                style={{ background: color }} />
              <h3 className='font-bold text-white mb-4'>{category}</h3>
              <div className='flex flex-wrap gap-2'>
                {items.map((skill, si) => (
                  <motion.span key={skill}
                    initial={{ opacity:0, scale:0.8 }}
                    whileInView={{ opacity:1, scale:1 }}
                    viewport={{ once:true }}
                    transition={{ delay: ci * 0.1 + si * 0.04 }}
                    className='text-xs px-3 py-1.5 rounded-full font-medium
                               border transition-all cursor-default
                               hover:scale-105 hover:border-opacity-100'
                    style={{
                      color,
                      borderColor: color + '44',
                      backgroundColor: color + '11',
                    }}>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
