'use client';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const Scene3D = dynamic(
  () => import('@/components/three/Scene3D').then(m => ({ default: m.Scene3D })),
  { ssr: false }
);

const stagger = {
  animate: { transition: { staggerChildren: 0.12 } },
};
const item = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section className='relative min-h-screen flex items-center overflow-hidden bg-gray-950'>
      {/* 3D background */}
      <div className='absolute inset-0 z-0 opacity-60'>
        <Scene3D />
      </div>

      {/* Gradient overlays */}
      <div className='absolute inset-0 z-10
        bg-linear-to-b from-dark-950/20 via-transparent to-dark-950' />
      <div className='absolute bottom-0 left-0 right-0 h-40 z-10
        bg-linear-to-t from-dark-950 to-transparent' />

      {/* Content */}
      <div className='relative z-20 container-max px-4 sm:px-6 lg:px-8 pt-20'>
        <motion.div variants={stagger} initial='initial' animate='animate'>
          <motion.p variants={item}
            className='font-mono text-brand-400 text-sm font-semibold
                       tracking-[0.3em] uppercase mb-6'>
            Available for hire · Remote or onsite
          </motion.p>

          <motion.h1 variants={item}
            className='text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-8'>
            <span className='block text-white'>Alina</span>
            <span className='block gradient-text'>Gordiy</span>
          </motion.h1>

          <motion.p variants={item}
            className='text-xl md:text-2xl text-white/50 font-light mb-3'>
            Frontend & Full-Stack Developer
          </motion.p>
          <motion.p variants={item}
            className='text-base text-white/35 max-w-lg leading-relaxed mb-12'>
            Building pixel-perfect interfaces and scalable backends.
            React · Next.js · Typescript · SwiftUI · Node.js · Python
          </motion.p>

          <motion.div variants={item} className='flex flex-wrap gap-4'>
            <a href='#projects'
              className='inline-flex items-center gap-2 px-7 py-3.5
                         bg-brand-600 hover:bg-brand-700 text-white
                         font-semibold rounded-full transition-all
                         hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]'>
              View Projects
              <span className='text-lg'>→</span>
            </a>
            <a href='#contact'
              className='inline-flex items-center gap-2 px-7 py-3.5
                         glow-border text-white font-semibold rounded-full
                         hover:bg-white/5 transition-all'>
              Get in Touch
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={item}
            className='flex flex-wrap gap-8 mt-16'>
            {[
              { n: '2+',   label: 'Years Experience' },
              { n: '6',    label: 'Live Projects'    },
              { n: '100%', label: 'Remote Ready'     },
            ].map(({ n, label }) => (
              <div key={label}>
                <p className='text-3xl font-bold gradient-text'>{n}</p>
                <p className='text-sm text-white/40 mt-1'>{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className='absolute bottom-10 left-1/2 -translate-x-1/2 z-20
                   flex flex-col items-center gap-2'>
        <div className='w-px h-10 bg-linear-to-b from-brand-500 to-transparent' />
      </motion.div>
    </section>
  );
}
