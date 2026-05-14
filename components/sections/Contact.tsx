'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
 
export function Contact() {
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [loading, setLoading] = useState(false);
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success('Message sent! I\'ll reply soon 🎉');
        setForm({ name:'', email:'', message:'' });
      } else {
        toast.error('Something went wrong. Try email directly.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    }
    setLoading(false);
  };
 
  return (
    <section id='contact' className='section-padding bg-dark-900'>
      <div className='container-max max-w-4xl'>
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className='text-center mb-16'>
          <p className='font-mono text-brand-400 text-sm tracking-[0.3em] uppercase mb-4'>
            Contact
          </p>
          <h2 className='text-5xl font-bold text-white mb-4'>
            Let's build<br/><span className='gradient-text'>something great</span>
          </h2>
          <p className='text-white/50 text-lg'>
            Open to full-time, contract, and freelance opportunities.
          </p>
        </motion.div>
 
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
          {/* Info */}
          <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} className='space-y-6'>
            {[
              { icon:'📍', label:'Location',  val:'Québec, Canada · Remote'           },
              { icon:'📧', label:'Email',     val:'alinagordiy.g5@icloud.com'          },
              { icon:'💼', label:'LinkedIn',  val:'linkedin.com/in/alina-gordiy'       },
              { icon:'🐙', label:'GitHub',    val:'github.com/linaua'             },
            ].map(({ icon, label, val }) => (
              <div key={label}
                className='glass glow-border rounded-2xl p-5 flex items-center gap-4'>
                <span className='text-2xl'>{icon}</span>
                <div>
                  <p className='text-xs text-white/40 font-mono uppercase'>{label}</p>
                  <p className='text-white font-medium'>{val}</p>
                </div>
              </div>
            ))}
          </motion.div>
 
          {/* Form */}
          <motion.form onSubmit={handleSubmit}
            initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} className='space-y-4'>
            {[
              { name:'name',    label:'Name',    type:'text',  placeholder:'Your name'    },
              { name:'email',   label:'Email',   type:'email', placeholder:'your@email.com' },
            ].map(({ name, label, type, placeholder }) => (
              <div key={name}>
                <label className='block text-sm font-medium text-white/60 mb-1.5'>
                  {label}
                </label>
                <input type={type} value={(form as any)[name]}
                  onChange={e => setForm({ ...form, [name]: e.target.value })}
                  placeholder={placeholder} required
                  className='w-full bg-dark-800 border border-white/10 rounded-xl
                             px-4 py-3 text-white text-sm placeholder:text-white/25
                             focus:outline-none focus:border-brand-500
                             focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)]
                             transition-all' />
              </div>
            ))}
            <div>
              <label className='block text-sm font-medium text-white/60 mb-1.5'>
                Message
              </label>
              <textarea value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder='Tell me about your project...' required rows={5}
                className='w-full bg-dark-800 border border-white/10 rounded-xl
                           px-4 py-3 text-white text-sm placeholder:text-white/25
                           focus:outline-none focus:border-brand-500 resize-none
                           focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)]
                           transition-all' />
            </div>
            <button type='submit' disabled={loading}
              className='w-full py-4 bg-brand-600 hover:bg-brand-700 text-white
                         font-semibold rounded-xl transition-all disabled:opacity-50
                         hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]'>
              {loading ? 'Sending...' : 'Send Message →'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
