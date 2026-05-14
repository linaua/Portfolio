'use client';
import { motion } from 'framer-motion';
 
const TIMELINE = [
  { year: '2026', role: 'Frontend Developer', place: 'Souris Mini · Québec',
    desc: 'Led redesign of e-commerce UI. Reduced load times by 20%.' },
  { year: '2024', role: 'iOS Developer',       place: 'Braincaz · Québec',
    desc: 'Built SwiftUI financial dashboard with real-time data sync.' },
  { year: '2023', role: 'Junior Developer',    place: 'SoloWay Technologies',
    desc: 'React & Next.js features. Pixel-perfect UI from Figma.' },
];
 
export function About() {
  return (
    <section id='about' className='section-padding bg-dark-900'>
      <div className='container-max'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          {/* Left */}
          <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:0.7 }}>
            <p className='font-mono text-brand-400 text-sm tracking-[0.3em] uppercase mb-4'>
              About
            </p>
            <h2 className='text-5xl font-bold text-white mb-6'>
              Crafting digital<br/>
              <span className='gradient-text'>experiences</span>
            </h2>
            <p className='text-white/50 text-lg leading-relaxed mb-6'>
              Frontend & Full-Stack Developer based in Québec, Canada.
              I specialise in bridging the gap between beautiful design
              and high-performance engineering.
            </p>
            <p className='text-white/40 leading-relaxed mb-10'>
              With 2+ years building products for real users, I work across
              React, Next.js, SwiftUI, Node.js, and Python. Available for
              remote full-time or contract work.
            </p>
            <a href='#contact'
              className='inline-flex items-center gap-2 px-7 py-3.5
                         bg-brand-600 hover:bg-brand-700 text-white
                         font-semibold rounded-full transition-all
                         hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]'>
              Let's work together →
            </a>
          </motion.div>
 
          {/* Right — timeline */}
          <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:0.7, delay:0.1 }}>
            <div className='space-y-6'>
              {TIMELINE.map(({ year, role, place, desc }, i) => (
                <motion.div key={year + role}
                  initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }} transition={{ delay: i * 0.12 }}
                  className='glass glow-border rounded-2xl p-6'>
                  <div className='flex items-start gap-4'>
                    <span className='font-mono text-xs text-brand-400 font-bold
                                     bg-brand-500/10 px-2 py-1 rounded-lg
                                     shrink-0 mt-0.5'>{year}</span>
                    <div>
                      <p className='font-bold text-white'>{role}</p>
                      <p className='text-sm text-brand-300 mb-2'>{place}</p>
                      <p className='text-sm text-white/40'>{desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
