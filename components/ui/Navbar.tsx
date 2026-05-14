'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
 
const LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Contact',  href: '#contact'  },
];
 
export function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [activeSection, setActive]    = useState('');
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
 
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'glass border-b border-white/5 shadow-2xl' : ''}`}
    >
      <nav className='container-max flex items-center justify-between h-16 px-4'>
        {/* Logo */}
        <a href='#' className='font-mono font-bold text-lg group'>
          <span className='gradient-text'>AG</span>
          <span className='text-white/40 ml-1 text-sm font-normal'>/ dev</span>
        </a>
 
        {/* Desktop links */}
        <ul className='hidden md:flex items-center gap-8'>
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href}
                className='text-sm font-medium text-white/60 hover:text-white
                           transition-colors relative group'>
                {label}
                <span className='absolute -bottom-0.5 left-0 w-0 h-px bg-brand-500
                                 group-hover:w-full transition-all duration-300' />
              </a>
            </li>
          ))}
        </ul>
 
        {/* CTA */}
        <a href='#contact'
          className='hidden md:inline-flex items-center gap-2 px-5 py-2
                     bg-brand-600 hover:bg-brand-700 text-white text-sm
                     font-semibold rounded-full transition-colors'>
          Hire me
        </a>
 
        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
          className='md:hidden p-2 text-white/60 hover:text-white'>
          {mobileOpen ? '✕' : '☰'}
        </button>
      </nav>
 
      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className='glass border-t border-white/5 md:hidden overflow-hidden'>
            <ul className='flex flex-col gap-1 p-4'>
              {LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} onClick={() => setMobileOpen(false)}
                    className='block py-3 px-4 text-white/60 hover:text-white
                               hover:bg-white/5 rounded-xl transition-colors'>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
